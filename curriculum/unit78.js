/* Unit 78: Portfolio Performance and Benchmarking (compact tier, plain-language standard). Advanced block (76–80).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Index funds track a market index; fees reduce returns and compound over time (Investor.gov, Index Funds
     bulletin; Investor.gov, Mutual Fund and ETF Fees and Expenses).
   - Diversification, allocation and rebalancing; risk and return (Investor.gov, Beginners' Guide; Investor.gov,
     Risk and return; Investor.gov, Mutual Funds).
   - Compound growth (Investor.gov, Compound Interest glossary).
   Return measures (total return, annualised return, excess return, drawdown, volatility, the Sharpe ratio,
   time-weighted vs money-weighted return) are standard definitions taught with fictional numbers; no real fund or
   index returns are quoted. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('indexFunds', 'fundFees', 'guide', 'risk', 'mf', 'compound', 'smartBeta');

const lessons = [
{
  title: 'Measuring Total Return', level: 'Foundational', minutes: 5,
  objectives: ['Calculate total return including income.', 'Separate price return from income.', 'Explain why total return is the fair measure.'],
  intro: 'Before you can judge whether a portfolio is doing well, you need to measure its results correctly. This unit shows how to calculate returns, compare them with fair benchmarks and avoid common traps.',
  sections: [
    {h: 'Price return and income', blocks: [
      {p: 'An investment can earn money in two ways: its price can change, and it can pay income such as dividends or interest. **Price return** counts only the price change. **Total return** adds the income received, usually assuming it is reinvested. In a fictional example, you buy a fund for $1,000; a year later it is worth $1,040 and has paid $30 in dividends. Price return is 4%, but total return is ($40 + $30) ÷ $1,000 = 7%. Ignoring income understates the results of dividend-paying shares, bonds and REITs, and makes comparisons unfair. Fund reports and index providers usually publish total return figures, and it is the measure to use when judging any portfolio over time.'},
      {table: {head: ['Fictional fund', 'Amount'], rows: [['Start value', '$1,000'], ['End value', '$1,040'], ['Dividends received', '$30'], ['Price return', '4%'], ['Total return', '7%']]}}
    ]},
    {h: 'Returns in dollars and percentages', blocks: [
      {p: 'Dollar results tell you how much money you made; percentages let you compare investments of different sizes. A $500 gain is excellent on $2,000 but small on $50,000. Always state the period, too: 10% over one month and 10% over five years are very different achievements. When you add new money, the change in balance is not your return, because part of the rise is simply your own deposit. In a fictional example, a balance goes from $10,000 to $12,500 during a year in which you added $2,000; the investment gain is only $500, or about 5% on the starting amount. Practice by separating deposits from gains whenever you look at an account balance.'},
      chk('A fund goes from $2,000 to $2,100 and pays $60 in dividends. What is the total return?', '8%', ['5%', '3%', '16%'], ['That counts only the price change.', 'That counts only the dividends.', 'That doubles the correct return.'], 'Add price gain and income: (100 + 60) ÷ 2,000 = 160 ÷ 2,000 = 8% total return.')
    ]}
  ],
  terms: [['Price return', 'The return from price changes alone.'], ['Total return', 'Price change plus income, usually reinvested.'], ['Investment gain', 'Growth in value excluding your own deposits.']],
  recap: ['Total return includes income.', 'State the period with every return.', 'Deposits are not gains.'],
  sources: [SRC.mf, SRC.compound],
  quiz: [
    q('F', 'concept', 'What does total return include that price return leaves out?', 'Income such as dividends', ['The fees paid to open the account', 'Deposits you added during the year', 'Taxes owed on your salary'], 'Total return adds income to the price change.'),
    q('F', 'concept', 'Why should every return figure state its time period?', 'The same percent means more over less time', ['Returns are the same for every period', 'Regulators set the period for you', 'Periods only matter for bank savings'], '10% in a month is far stronger than 10% over five years.'),
    c('A', 'A fund goes from $5,000 to $5,250 and pays $150 in income. What is the total return?', 'pctOf', [400, 5000], 'pct1', [5, 3, 4.2], ok => `Add price gain and income: (250 + 150) ÷ 5,000 = ${ok}.`),
    c('A', 'A balance rose from $8,000 to $10,000, with $1,500 of deposits. What was the investment gain?', 'diff', [2000, 1500], 'usd', [2000, 1500, 3500], ok => `Subtract deposits from the rise: 2,000 − 1,500 = ${ok} actually earned.`),
    q('A', 'scenario', 'Two funds show price returns of 5% and 3%. The second pays far more income. What fits?', 'Compare total returns instead', ['Pick the first since 5% beats 3% always', 'Ignore income since it is never reinvested', 'Assume both earned exactly the same amount'], 'Income can make the lower price return the better total result.'),
    q('A', 'scenario', 'Your account balance jumped $3,000 this year. What should you check first?', 'How much of it was your own deposits', ['Which colour the chart was shown in', 'Whether a friend’s account rose more', 'Nothing, since the jump is all profit'], 'Deposits raise the balance without being investment gains.'),
    q('N', 'reasoning', 'Why does ignoring dividends understate a bond or REIT fund’s results?', 'Much of their return comes as income', ['They never change in price at all', 'Dividends are counted twice otherwise', 'Income is banned from return figures'], 'Income-heavy assets earn a large share of their return through payouts.'),
    q('N', 'reasoning', 'Why are percentages more useful than dollars for comparing funds?', 'They adjust for different amounts invested', ['Dollars are not allowed in reports', 'Percentages hide all the fees', 'Every fund holds the same dollars'], 'A percentage puts results of different sizes on the same scale.')
  ]
},
{
  title: 'Annualised Returns', level: 'Foundational', minutes: 5,
  objectives: ['Explain an annualised return.', 'Use compound growth to check a figure.', 'Avoid adding yearly returns together.'],
  intro: 'Returns over several years are usually stated as an average yearly rate. Getting that average right matters, because simple averages can make a bumpy record look better than it was.',
  sections: [
    {h: 'The steady-rate equivalent', blocks: [
      {p: 'An **annualised return**, also called a compound annual growth rate, is the steady yearly rate that would turn the starting value into the ending value over the period. If $10,000 grows to $16,105 over five years, the annualised return is 10%, because $10,000 × 1.10 × 1.10 × 1.10 × 1.10 × 1.10 = $16,105. The actual path may have been very bumpy, with good and bad years, but the annualised figure summarises the overall result. Fund reports usually show annualised returns for periods such as one, five and ten years. You can check a stated annualised rate by compounding it forward, as Unit 2’s compound growth lessons showed, and seeing whether it reproduces the ending value.'},
      {table: {head: ['Fictional year', 'Return', 'Value'], rows: [['Start', '—', '$10,000'], ['Year 1', '+20%', '$12,000'], ['Year 2', '−10%', '$10,800'], ['Year 3', '+5%', '$11,340']]}}
    ]},
    {h: 'Why simple averages mislead', blocks: [
      {p: 'Adding yearly returns and dividing by the number of years gives the **simple average**, which overstates results whenever returns swing. A fund that gains 50% one year and loses 50% the next has a simple average of 0%, yet $1,000 becomes $1,500 and then $750, a real loss of 25%. The deeper the swings, the bigger the gap between the simple average and the true compound result. That is why the annualised figure is the honest one to use. When you see a claim such as “averaged 15% a year,” ask whether it is a simple or compound average and over which years. Practice by working through a fictional three-year record both ways and comparing the answers.'},
      chk('A fund gains 50% one year and loses 50% the next. What happens to $1,000?', 'It ends at $750', ['It ends at $1,000', 'It ends at $1,500', 'It ends at $500'], ['That assumes the swings cancel out.', 'That stops after the first year only.', 'That loses 50% of the start twice.'], 'After the gain $1,000 becomes $1,500; losing half of that leaves $750, a 25% loss.')
    ]}
  ],
  terms: [['Annualised return', 'The steady yearly rate giving the same overall result.'], ['Simple average', 'Yearly returns added together and divided by the years.'], ['Compound growth', 'Growth that builds on earlier growth.']],
  recap: ['Annualised returns compound.', 'Simple averages overstate bumpy records.', 'Check claims by compounding forward.'],
  sources: [SRC.compound, SRC.mf],
  quiz: [
    q('F', 'concept', 'What does an annualised return describe?', 'A steady yearly rate with the same result', ['The best single year in the period', 'The return in the most recent month', 'The total of all yearly returns added'], 'It is the constant rate that matches the start and end values.'),
    q('F', 'concept', 'Which usually overstates a bumpy multi-year record?', 'The simple average of yearly returns', ['The compound annual growth rate', 'The ending value of the account', 'The dollar gain over the period'], 'Simple averages ignore the drag that swings create.'),
    c('A', '$10,000 grows at 6% a year for 5 years. What is it worth at the end?', 'fv', [10000, 0.06, 5], 'usd', [13000, 10600, 16000], ok => `Compound for five years: 10,000 × 1.06⁵ ≈ ${ok}.`),
    c('A', '$5,000 grows 20% one year and falls 20% the next. What is it worth?', 'product', [5000, 1.2, 0.8], 'usd', [5000, 6000, 4000], ok => `Compound both years: 5,000 × 1.20 × 0.80 = ${ok}, a small loss.`),
    q('A', 'scenario', 'An ad says a fund “averaged 12% a year.” What should you ask?', 'Simple or compound average, and which years?', ['Whether the fund manager likes the number', 'How many people saw the advert', 'Whether 12% is a lucky number for them'], 'Simple averages and chosen periods can flatter a record.'),
    q('A', 'scenario', 'Two funds both show a simple average of 8%. One swings far more. Which likely compounded less?', 'The one that swings more', ['The steadier one, since calm funds lag', 'Neither; equal averages mean equal results', 'Whichever fund is older than the other'], 'Bigger swings widen the gap between simple and compound returns.'),
    q('N', 'reasoning', 'Why does a 50% loss need more than a 50% gain to recover?', 'The gain starts from a smaller base', ['Losses are counted twice by funds', 'Gains are taxed before they count', 'Recovery is capped at 50% by law'], 'After halving, it takes a 100% gain to return to the start.'),
    q('N', 'reasoning', 'Why is compounding a stated rate forward a useful check?', 'It shows if the rate matches the result', ['It always raises the stated return', 'Regulators require it for every fund', 'It removes the effect of all fees'], 'If the rate doesn’t reproduce the end value, the claim is off.')
  ]
},
{
  title: 'Choosing a Benchmark', level: 'Applied', minutes: 5,
  objectives: ['Explain what a benchmark is.', 'Match a benchmark to a portfolio.', 'Build a blended benchmark.'],
  intro: 'A return only means something when compared with a fair alternative. A benchmark is that alternative: what you could have earned with a simple, comparable investment.',
  sections: [
    {h: 'A fair yardstick', blocks: [
      {p: 'A **benchmark** is a standard used to judge performance, usually a market index or a simple index fund that holds similar assets. A good benchmark matches the portfolio’s asset types, regions, company sizes and risk. A US large-company share fund might be compared with a broad large-company index; a bond fund with a bond index of similar quality and maturity; an international fund with an international index. Comparing a bond fund with a share index, or a small-company fund with a large-company index, gives misleading answers. The benchmark should also be chosen in advance, not picked afterwards because it makes results look good. Fund prospectuses name a benchmark, which is a useful starting point for your own comparisons.'},
      {table: {head: ['Portfolio', 'Fair benchmark (generic)'], rows: [['US large-company shares', 'Broad US large-company index'], ['Investment-grade bonds', 'Broad investment-grade bond index'], ['International shares', 'Broad international share index'], ['60/40 mix', '60% share index + 40% bond index']]}}
    ]},
    {h: 'Blended benchmarks', blocks: [
      {p: 'A portfolio holding several asset types needs a **blended benchmark** built from the same weights. For a fictional portfolio that is 60% shares and 40% bonds, the benchmark is 60% of a share index return plus 40% of a bond index return. If shares returned 10% and bonds 4%, the blended benchmark is 0.6 × 10 + 0.4 × 4 = 7.6%. A simple way to think about it is: what would a low-cost, set-and-forget version of my plan have earned? If your portfolio consistently trails that, your extra choices are costing you money. Practice by building a blended benchmark for your own fictional allocation and comparing it with your practice results.'},
      chk('A 70/30 portfolio: shares returned 10% and bonds 5%. What is the blended benchmark return?', '8.5%', ['7.5%', '15%', '10%'], ['That swaps the 70 and 30 weights.', 'That adds the two returns together.', 'That uses the share return alone.'], 'Weight each return: 0.7 × 10 + 0.3 × 5 = 7 + 1.5 = 8.5% for the blend.')
    ]}
  ],
  terms: [['Benchmark', 'A standard, often an index, used to judge performance.'], ['Blended benchmark', 'A mix of indexes weighted like the portfolio.'], ['Index', 'A measure of a group of investments’ prices or returns.']],
  recap: ['Pick a benchmark that matches the portfolio.', 'Choose it before seeing results.', 'Blend benchmarks for mixed portfolios.'],
  sources: [SRC.indexFunds, SRC.guide],
  quiz: [
    q('F', 'concept', 'In performance reviews, what makes a benchmark fair?', 'It holds similar assets and risk', ['It had the highest return last year', 'It is the index most often in the news', 'It holds the fewest companies possible'], 'Like-for-like assets make the comparison meaningful.'),
    q('F', 'concept', 'What is a blended benchmark?', 'Indexes mixed in the portfolio’s weights', ['A benchmark chosen after seeing returns', 'An index of only blended juice makers', 'The average of every index available'], 'Mixed portfolios need benchmarks weighted the same way.'),
    c('A', 'A 50/50 portfolio: shares returned 12% and bonds 4%. What is the blended benchmark return?', 'weighted', [[[50, 12], [50, 4]]], 'pct1', [16, 12, 6], ok => `Weight each return: 0.5 × 12 + 0.5 × 4 = ${ok}.`),
    c('A', 'An 80/20 portfolio: shares returned 9% and bonds 3%. What is the blended benchmark return?', 'weighted', [[[80, 9], [20, 3]]], 'pct1', [12, 6, 4.2], ok => `Weight each return: 0.8 × 9 + 0.2 × 3 = ${ok}.`),
    q('A', 'scenario', 'A small-company fund compares itself with a large-company index. What is the problem?', 'The benchmark doesn’t match its holdings', ['Nothing; any index works as a benchmark', 'Large-company indexes are always too easy', 'Small funds may not use any benchmark'], 'Different company sizes behave differently, so the comparison misleads.'),
    q('A', 'scenario', 'A manager switches benchmark after a bad year to one that looks easier. What fits?', 'Be wary of moving the goalposts', ['Trust it, since newer benchmarks are better', 'Assume the old index stopped existing', 'Ignore benchmarks entirely from now on'], 'Benchmarks should be set in advance, not chosen to flatter results.'),
    q('N', 'reasoning', 'Why compare your portfolio with a low-cost version of your own plan?', 'It shows what your extra choices added', ['It guarantees you will beat the market', 'It removes all fees from your results', 'It is required by every broker'], 'If you trail the simple version, your choices are costing money.'),
    q('N', 'reasoning', 'Why is a bond fund unfairly judged against a share index?', 'Bonds and shares have different risks', ['Bond funds never earn any return', 'Share indexes include bond income', 'Bonds always beat shares each year'], 'Comparing different risks makes any gap meaningless.')
  ]
},
{
  title: 'Excess Return and Consistency', level: 'Applied', minutes: 5,
  objectives: ['Calculate excess return over a benchmark.', 'Judge consistency over several periods.', 'Explain why one good year proves little.'],
  intro: 'Once you have a fair benchmark, the next step is to measure the gap. This lesson shows how to calculate excess return and how to tell skill from luck in a short record.',
  sections: [
    {h: 'Measuring the gap', blocks: [
      {p: '**Excess return** is the portfolio’s return minus the benchmark’s return over the same period. If a fictional fund returned 9% while its benchmark returned 7%, its excess return was +2 percentage points; if the fund returned 5%, it was −2 points. Always compare after fees, because fees are part of what the investor actually experiences. A fund that beats its benchmark before fees but trails after them has not added value for its investors. Over long periods, studies of fund performance have found that many actively managed funds trail their benchmarks after costs, which is one reason low-cost index funds became so popular. A positive excess return in a single year is pleasant but not proof of skill.'},
      {table: {head: ['Fictional year', 'Fund', 'Benchmark', 'Excess'], rows: [['Year 1', '12%', '10%', '+2'], ['Year 2', '3%', '5%', '−2'], ['Year 3', '8%', '9%', '−1'], ['Year 4', '15%', '11%', '+4']]}}
    ]},
    {h: 'Skill or luck', blocks: [
      {p: 'In any year, some funds will beat their benchmarks by chance alone, just as some coin-flippers will get five heads in a row. To judge skill, look at long periods, many market conditions, after-fee returns and whether the strategy stayed the same. Count how many years the fund beat its benchmark, not just the average gap, since one huge year can hide many weak ones. Ask whether the fund took more risk than the benchmark, which can explain higher returns without any skill. Practice by tallying a fictional ten-year record: count the winning years, find the average excess return, and note whether the result depends on just one or two years.'},
      chk('A fund returned 6% after fees; its benchmark returned 8%. What is the excess return?', '−2 points', ['+2 points', '+14 points', '−8 points'], ['That gets the sign the wrong way round.', 'That adds the two returns together.', 'That uses the benchmark return alone.'], 'Subtract the benchmark from the fund: 6 − 8 = −2 points, so the fund trailed.')
    ]}
  ],
  terms: [['Excess return', 'Portfolio return minus benchmark return.'], ['Percentage point', 'The plain difference between two percentages.'], ['Hit rate', 'The share of periods a fund beat its benchmark.']],
  recap: ['Excess return = portfolio − benchmark.', 'Compare after fees.', 'Long, consistent records beat single years.'],
  sources: [SRC.indexFunds, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'How is excess return calculated?', 'Portfolio return minus benchmark return', ['Benchmark return plus all fees paid', 'The best year minus the worst year', 'Portfolio return divided by deposits'], 'It is the gap between the portfolio and its benchmark.'),
    q('F', 'concept', 'What is a fund’s hit rate against its benchmark?', 'The share of periods it beat the benchmark', ['The number of shares it owns in total', 'The fee charged on each trade it makes', 'Its best single-day return on record'], 'Hit rate shows how consistently a fund has outperformed.'),
    c('A', 'A fund returned 11% and its benchmark 8.5%. What is the excess return in points?', 'diff', [11, 8.5], 'num1', [19.5, 8.5, 1.3], ok => `Subtract the benchmark from the fund: 11 − 8.5 = ${ok} points.`),
    c('A', 'A fund beat its benchmark in 3 of 10 years. What is its hit rate?', 'pctOf', [3, 10], 'pct1', [3, 70, 33.3], ok => `Divide winning years by total years: 3 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'A fund beat its benchmark by 8 points in one year and trailed in the other nine. What fits?', 'One big year can hide weak ones', ['It must be one of the best funds available', 'Nine weak years don’t matter after a big one', 'Its manager is certain to repeat the big year'], 'Consistency matters as much as the average gap.'),
    q('A', 'scenario', 'A fund beat its benchmark before fees but trailed after fees. What fits?', 'Investors did not gain from it', ['Investors gained the before-fee result', 'Fees do not affect investor returns', 'The benchmark must have been wrong'], 'Investors receive after-fee returns, so that is what counts.'),
    q('N', 'reasoning', 'Why can some funds beat benchmarks by luck alone?', 'Many funds means some will win by chance', ['Luck is not allowed in investing by law', 'Benchmarks are set to be easy to beat', 'Every fund beats its benchmark in time'], 'With many funds, chance alone produces winners each year.'),
    q('N', 'reasoning', 'Why might taking more risk explain a fund’s higher return?', 'Riskier assets can earn more in good years', ['Risk always lowers every fund’s return', 'Risk has no effect on returns at all', 'Higher risk is the same as more skill'], 'Extra risk can lift returns without any skill at picking investments.')
  ]
},
{
  title: 'Risk-Adjusted Performance', level: 'Applied', minutes: 6,
  objectives: ['Use volatility and drawdown in reviews.', 'Calculate a simple Sharpe ratio.', 'Compare returns per unit of risk.'],
  intro: 'Two portfolios with the same return can feel very different to own. Risk-adjusted measures ask how much return you received for the swings and losses you had to endure.',
  sections: [
    {h: 'Return per unit of risk', blocks: [
      {p: 'Earlier units introduced **volatility**, how much returns swing, and **drawdown**, the fall from a peak to a low. Risk-adjusted measures combine these with returns. The best-known is the **Sharpe ratio**: the portfolio’s return minus a risk-free rate, such as a Treasury bill yield, divided by its volatility. In a fictional example, Portfolio A returns 9% with 15% volatility and Portfolio B returns 7% with 8% volatility, when cash earns 3%. A’s Sharpe ratio is (9 − 3) ÷ 15 = 0.40; B’s is (7 − 3) ÷ 8 = 0.50. B delivered more return for each unit of risk, even though A’s return was higher. A higher Sharpe ratio is generally better when comparing similar portfolios over the same period.'},
      {table: {head: ['Fictional portfolio', 'Return', 'Volatility', 'Sharpe (cash 3%)'], rows: [['A', '9%', '15%', '0.40'], ['B', '7%', '8%', '0.50'], ['C', '5%', '4%', '0.50']]}}
    ]},
    {h: 'Limits of the numbers', blocks: [
      {p: 'Risk-adjusted measures are useful but imperfect. Volatility treats upward and downward swings alike, while most investors mainly fear losses. Short periods can give unstable figures, and assets that are valued rarely, such as private funds, can look less volatile than they are. Drawdown is often easier to feel: a 35% fall from the peak is something you can imagine living through, or not. When reviewing a portfolio, look at return, volatility, worst drawdown and how long recovery took, together. Ask whether you could have held on through the worst period. Practice by calculating Sharpe ratios for two fictional portfolios and then writing a sentence on which you would rather have owned and why.'},
      chk('A portfolio returns 8% with 10% volatility; cash earns 2%. What is its Sharpe ratio?', '0.6', ['0.8', '6', '0.2'], ['That forgets to subtract the cash rate.', 'That forgets to divide by volatility.', 'That uses the cash rate as the excess.'], 'Subtract cash, then divide by volatility: (8 − 2) ÷ 10 = 6 ÷ 10 = 0.6.')
    ]}
  ],
  terms: [['Sharpe ratio', 'Return above the risk-free rate divided by volatility.'], ['Risk-free rate', 'The return on very safe assets such as Treasury bills.'], ['Risk-adjusted return', 'Return judged against the risk taken.']],
  recap: ['Same return can mean very different risk.', 'Sharpe = (return − cash) ÷ volatility.', 'Look at drawdowns and recovery too.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a risk-adjusted return compare?', 'Return against the risk taken', ['Return against last year’s inflation', 'Fees against the number of holdings', 'Deposits against withdrawals'], 'It judges how much return was earned for the risk endured.'),
    q('F', 'concept', 'What rate is subtracted in a Sharpe ratio?', 'A risk-free rate such as T-bills', ['The fund’s highest monthly return', 'The inflation rate from last decade', 'The fee charged by the broker'], 'The Sharpe ratio measures return above a safe alternative.'),
    c('A', 'A portfolio returns 10% with 16% volatility; cash earns 2%. What is its Sharpe ratio?', 'ratio', [8, 16], 'num1', [0.6, 8, 1.6], ok => `Subtract cash, then divide: (10 − 2) ÷ 16 = ${ok}.`),
    c('A', 'A portfolio peaked at $50,000 and fell to $35,000. What was the drawdown?', 'pctChange', [50000, 35000], 'pct1', [-15, 30, -43], ok => `Divide the fall by the peak: −15,000 ÷ 50,000 = ${ok}.`),
    q('A', 'scenario', 'Fund X returned 10% with huge swings; Fund Y 8% with small swings. Which fits a nervous investor?', 'Fund Y, with steadier returns', ['Fund X, since higher return is all that matters', 'Neither, because swings never matter', 'Whichever fund has the longer name'], 'An investor who can hold on is more likely to get the return.'),
    q('A', 'scenario', 'A private fund shows very low volatility. What should you consider?', 'Rare valuations can hide swings', ['Private funds cannot ever lose money', 'Low volatility proves the lowest risk', 'Volatility is not measured for funds'], 'Infrequent pricing can make risk look smaller than it is.'),
    q('N', 'reasoning', 'Why can a lower-return portfolio have the better Sharpe ratio?', 'It took much less risk per unit of return', ['Lower returns always mean better ratios', 'Sharpe ratios ignore returns entirely', 'Cash rates only apply to low returns'], 'Dividing by smaller volatility can give a higher ratio.'),
    q('N', 'reasoning', 'Why do many investors care more about drawdowns than volatility?', 'Losses are what they fear most', ['Drawdowns only happen in bond funds', 'Volatility counts only losses anyway', 'Drawdowns are always very small'], 'Volatility treats gains and losses alike; drawdown focuses on pain.')
  ]
},
{
  title: 'Time-Weighted and Money-Weighted Returns', level: 'Applied', minutes: 5,
  objectives: ['Explain time-weighted returns.', 'Explain money-weighted returns.', 'See how timing of deposits changes results.'],
  intro: 'When money flows in and out of a portfolio, there are two honest ways to measure return. One judges the investments; the other judges your own experience, including your timing.',
  sections: [
    {h: 'Two kinds of return', blocks: [
      {p: 'A **time-weighted return** measures how the investments performed, removing the effect of when money was added or withdrawn. It links the returns of each period between cash flows, so a deposit just before a fall does not count against the fund. Fund companies report time-weighted returns, because they do not control when investors buy or sell. A **money-weighted return** measures the investor’s actual experience, giving more weight to periods when more money was invested. If you add a lot of money just before a strong rise, your money-weighted return beats the time-weighted one; if you add just before a fall, it trails. Both are correct answers to different questions.'},
      {table: {head: ['Measure', 'Question it answers', 'Used by'], rows: [['Time-weighted', 'How did the investments do?', 'Funds and managers'], ['Money-weighted', 'How did my money do?', 'Individual investors']]}}
    ]},
    {h: 'Timing and behaviour', blocks: [
      {p: 'The gap between the two measures often reveals behaviour. Investors who buy after strong rises and sell after falls tend to earn money-weighted returns below the funds they own, sometimes well below. In a fictional example, a fund gains 20% in year one and loses 10% in year two. An investor with $1,000 at the start and another $5,000 added after the strong year ends year two with $1,000 × 1.2 × 0.9 + $5,000 × 0.9 = $5,580 on $6,000 invested, a loss, even though the fund’s two-year time-weighted return is +8%. Steady contributions and rebalancing reduce the damage from poor timing. Practice by working a fictional two-year example with a large mid-way deposit.'},
      chk('A fund gains 20%, then loses 10%. What is its two-year time-weighted return?', '8%', ['10%', '30%', '−2%'], ['That adds the two returns together.', 'That subtracts instead of compounding.', 'That compounds the second year twice.'], 'Link the periods: 1.20 × 0.90 = 1.08, so the time-weighted return is 8%.')
    ]}
  ],
  terms: [['Time-weighted return', 'Return of the investments, ignoring cash-flow timing.'], ['Money-weighted return', 'Return of your money, including your timing.'], ['Cash flow', 'Money added to or taken from a portfolio.']],
  recap: ['Time-weighted judges the investments.', 'Money-weighted judges your experience.', 'Chasing returns widens the gap.'],
  sources: [SRC.mf, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which return do fund companies usually report?', 'Time-weighted return', ['Money-weighted return of each investor', 'The simple average of daily returns', 'The best-performing investor’s return'], 'Funds don’t control cash-flow timing, so they remove its effect.'),
    q('F', 'concept', 'What does a money-weighted return reflect that a time-weighted one ignores?', 'When you added or withdrew money', ['The fund’s choice of benchmark', 'The names of the fund’s managers', 'The tax rate on the fund’s dividends'], 'Money-weighted returns include the effect of your timing.'),
    c('A', 'A fund gains 10%, then 5%. What does $1,000 invested at the start become?', 'product', [1000, 1.1, 1.05], 'usd', [1150, 1050, 1100], ok => `Link the periods: 1,000 × 1.10 × 1.05 = ${ok}, a 15.5% time-weighted return.`),
    c('A', 'You add $4,000 just before a 15% fall. How much of that deposit is lost?', 'share', [4000, 15], 'usd', [60, 3400, 4600], ok => `Take 15% of the new deposit: 4,000 × 0.15 = ${ok} lost.`),
    q('A', 'scenario', 'Your money-weighted return trails your fund’s reported return. What could explain it?', 'Your deposits came before weaker periods', ['The fund reported the wrong figures', 'Money-weighted returns are always lower', 'Your broker charged a timing penalty'], 'Adding money before falls lowers your personal result.'),
    q('A', 'scenario', 'An investor adds most money after big rallies. What tends to happen?', 'Their own return lags the fund’s', ['Their return always beats the fund’s', 'Their return equals the fund’s exactly', 'Timing has no effect on their return'], 'Buying after rises puts more money in before slower periods.'),
    q('N', 'reasoning', 'Why do funds remove the effect of cash flows from their returns?', 'Investors, not managers, choose the timing', ['Cash flows are banned in funds', 'It makes every return look higher', 'Regulators require the money-weighted figure'], 'Judging managers should not depend on investors’ timing.'),
    q('N', 'reasoning', 'Why can steady monthly contributions reduce timing damage?', 'They spread purchases over many prices', ['They guarantee buying at the lowest price', 'They remove all market risk completely', 'They lock in the previous year’s return'], 'Regular buying avoids putting large sums in at a single bad moment.')
  ]
},
{
  title: 'Costs, Taxes and Net Returns', level: 'Applied', minutes: 5,
  objectives: ['Calculate a return after fees.', 'Explain tax drag.', 'Compare gross, net and after-tax returns.'],
  intro: 'The return that matters is what you keep. This lesson strips away fees and taxes to reach the net figure, and shows why small costs make a large difference over time.',
  sections: [
    {h: 'Gross, net and after-tax', blocks: [
      {p: 'A **gross return** is before costs; a **net return** is after fund expenses and trading costs. Fund performance tables usually show returns net of the fund’s expense ratio, but not your account fees or advice fees, which you must subtract yourself. Then there are taxes: in a taxable account, dividends, interest and realised gains may be taxed each year, which lowers what compounds. That reduction is called **tax drag**. In a fictional example, a portfolio earns 8% gross, pays 1% in combined fees and loses about 0.5% a year to tax drag, leaving 6.5%. Over 30 years, $10,000 at 8% grows to about $100,600, while at 6.5% it grows to about $66,100: a large gap from seemingly small costs.'},
      {table: {head: ['Fictional layer', 'Yearly rate'], rows: [['Gross return', '8.0%'], ['Fund and advice fees', '−1.0%'], ['Tax drag', '−0.5%'], ['Net after-tax return', '6.5%']]}}
    ]},
    {h: 'Reducing the drag', blocks: [
      {p: 'You cannot control markets, but you can control many costs. Choose low-cost funds, avoid unnecessary trading, check any advice or platform fees, and use tax-advantaged accounts where suitable, as Unit 70 explained. Holding tax-efficient funds, such as broad index funds that trade little, in taxable accounts can also help. When comparing your results with a benchmark, make sure both are measured the same way: an index has no fees, so a fund tracking it perfectly would still trail by its costs. Practice by taking a fictional gross return, subtracting each layer of cost, and compounding both the gross and net figures over 20 years to see the difference in dollars.'},
      chk('A portfolio earns 7% before fees and pays 0.8% in fees. What is the net return?', '6.2%', ['7.8%', '0.8%', '5.6%'], ['That adds the fees instead of subtracting.', 'That is the fee, not the return.', 'That subtracts the fee twice.'], 'Subtract fees from the gross return: 7 − 0.8 = 6.2% net of fees.')
    ]}
  ],
  terms: [['Gross return', 'Return before fees and taxes.'], ['Net return', 'Return after fees and costs.'], ['Tax drag', 'The yearly reduction in return caused by taxes.']],
  recap: ['The return you keep is what matters.', 'Subtract every fee layer.', 'Taxes in taxable accounts slow compounding.'],
  sources: [SRC.fundFees, SRC.compound],
  quiz: [
    q('F', 'concept', 'What is a net return?', 'Return after fees and costs', ['Return before any costs are paid', 'The best return in the period', 'Return including new deposits'], 'Net return is what remains once costs are taken out.'),
    q('F', 'concept', 'What is tax drag in a taxable account?', 'Taxes yearly reducing what compounds', ['A fee charged for filing tax forms', 'A tax refund paid at year-end', 'A rule that bans selling shares'], 'Taxes paid along the way leave less money to grow.'),
    c('A', '$10,000 grows at 7% a year for 20 years. What is it worth at the end?', 'fv', [10000, 0.07, 20], 'usd', [24000, 14000, 48697], ok => `Compound for 20 years: 10,000 × 1.07²⁰ ≈ ${ok}.`),
    c('A', '$10,000 grows at 5.5% a year for 20 years. What is it worth at the end?', 'fv', [10000, 0.055, 20], 'usd', [21000, 11000, 38697], ok => `Compound for 20 years: 10,000 × 1.055²⁰ ≈ ${ok}.`),
    q('A', 'scenario', 'An index returned 9%. A fund tracking it returned 8.9%. What explains the gap?', 'The fund’s costs', ['The fund held completely different shares', 'Index returns include extra bonuses', 'The fund made a calculation error'], 'Indexes have no fees, so even perfect trackers trail by their costs.'),
    q('A', 'scenario', 'Your fund reports returns after its expense ratio. You also pay a 1% advice fee. What fits?', 'Subtract the advice fee yourself', ['Ignore it since the fund already counted it', 'Add the advice fee to the return', 'Assume advice fees are always refunded'], 'Fund figures don’t include fees charged outside the fund.'),
    q('N', 'reasoning', 'Why does a 1.5-point cost gap grow so large over decades?', 'The gap compounds every year', ['Costs are charged only in the final year', 'Small gaps shrink as balances grow', 'Fees are refunded after twenty years'], 'Each year’s lost return also loses its future growth.'),
    q('N', 'reasoning', 'Why can a low-trading index fund be tax-efficient?', 'It realises fewer taxable gains', ['Index funds are never taxed at all', 'It pays tax on behalf of investors', 'Trading less raises its fees'], 'Fewer sales mean fewer gains passed on to taxable investors.')
  ]
},
{
  title: 'Performance Pitfalls', level: 'Applied', minutes: 5,
  objectives: ['Recognise cherry-picked periods.', 'Explain survivorship in fund lists.', 'Avoid chasing past winners.'],
  intro: 'Performance numbers are easy to present in flattering ways. This lesson lists the most common tricks and traps so you can read any performance claim with a clear head.',
  sections: [
    {h: 'Flattering presentations', blocks: [
      {p: 'A return can be made to look impressive by choosing the right start and end dates, called **cherry-picking**. Starting just after a crash and ending at a peak flatters almost any fund. Showing only the best period, the best fund in a family, or returns before fees are other common tricks. **Survivorship** also distorts fund lists: funds that did badly are often closed or merged into others, so the funds still around look better on average than the full group really did. Marketing materials must follow rules on performance presentation, but you still need to read what period, fees and comparison are being shown, and whether the benchmark is fair.'},
      {table: {head: ['Trap', 'What it looks like', 'What to ask'], rows: [['Cherry-picked dates', 'Start right after a crash', 'What about other periods?'], ['Survivorship', 'Only surviving funds shown', 'How many funds closed?'], ['Gross returns', 'Before fees', 'What is the net figure?'], ['Best-fund focus', 'One star fund highlighted', 'How did the others do?']]}}
    ]},
    {h: 'Past performance and chasing', blocks: [
      {p: 'Fund documents warn that past performance does not guarantee future results, and the evidence supports the warning: top-performing funds in one period often fall back toward average in the next. Investors who move money into last year’s winners tend to buy after the good results are already in the price, and then sell when results disappoint. A better approach is to choose funds on things that persist, such as low costs, clear strategy and broad diversification, and to judge them over long periods against fair benchmarks. Practice by taking a fictional fund advert, identifying which period and fees it shows, and listing the questions you would need answered before believing the headline number.'},
      chk('A fund family had 20 funds; 6 closed after poor results. What share of funds closed?', '30%', ['6%', '14%', '70%'], ['That uses the count as a percentage.', 'That subtracts instead of dividing.', 'That is the share that survived.'], 'Divide closed funds by the total: 6 ÷ 20 = 30% of the family closed.')
    ]}
  ],
  terms: [['Cherry-picking', 'Choosing dates or examples that flatter results.'], ['Survivorship', 'Leaving out failed funds, which flatters averages.'], ['Performance chasing', 'Buying whatever did best recently.']],
  recap: ['Check the dates, fees and comparison.', 'Closed funds vanish from lists.', 'Choose on costs and clarity, not last year.'],
  sources: [SRC.indexFunds, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'In a fund advert, what is cherry-picking?', 'Choosing dates that flatter results', ['Selecting funds with fruit-company holdings', 'Picking the cheapest share class', 'Reporting every period fairly'], 'Chosen start and end dates can make returns look better.'),
    q('F', 'concept', 'Why do fund families close or merge poor funds?', 'Weak records then vanish from lists', ['Regulators close all funds yearly', 'Poor funds always become index funds', 'Closing funds raises investor returns'], 'Removing failures makes the remaining line-up look stronger.'),
    c('A', 'A fund rose from $10 to $16 over a chosen period. What return does the advert show?', 'pctChange', [10, 16], 'pct1', [6, 160, 37.5], ok => `Divide the gain by the start: 6 ÷ 10 = ${ok}.`),
    c('A', 'Of 50 funds launched, 35 still exist. What share survived?', 'pctOf', [35, 50], 'pct1', [35, 30, 15], ok => `Divide surviving funds by those launched: 35 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'An advert shows returns starting the month after a crash. What should you ask?', 'How it did over other periods', ['Whether the crash will happen again soon', 'Which celebrity owns the fund', 'Nothing; any start date is fair'], 'Starting at a low point flatters results.'),
    q('A', 'scenario', 'Last year’s top fund is heavily advertised. What does the evidence suggest?', 'Top funds often fall back toward average', ['It will be top again next year', 'Its fees must now be the lowest', 'Advertising guarantees good returns'], 'Leadership rarely persists from one period to the next.'),
    q('N', 'reasoning', 'Why does survivorship make average fund returns look better?', 'Failed funds drop out of the data', ['Surviving funds pay a bonus to investors', 'Regulators add returns to old funds', 'Closed funds are counted twice'], 'Leaving out losers lifts the average of what remains.'),
    q('N', 'reasoning', 'Why choose funds on costs rather than last year’s return?', 'Low costs persist; hot streaks rarely do', ['Costs change randomly each month', 'Last year’s returns always repeat', 'Low-cost funds never fall in value'], 'Costs are known in advance and reliably affect returns.')
  ]
},
{
  title: 'Reviewing Your Own Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Run a structured portfolio review.', 'Compare practice results with a benchmark.', 'Decide what, if anything, to change.'],
  intro: 'Measuring performance is only useful if it leads to good decisions. This lesson turns the unit into a step-by-step review you can apply to your TradeQuest practice portfolio.',
  sections: [
    {h: 'A review routine', blocks: [
      {p: 'A useful review follows the same steps each time. First, calculate the **total return** for the period, separating deposits from gains. Second, compare it with a **blended benchmark** that matches your target allocation. Third, check **risk**: the largest drawdown and how it felt. Fourth, add up **costs**, including fees and, in real accounts, taxes. Fifth, check **drift** from your target allocation. Only then decide whether anything should change. In your TradeQuest practice portfolio, the analytics show your fictional returns and holdings; compare them with a simple fictional benchmark, remembering that practice prices are simulated and results do not predict real-world performance.'},
      {table: {head: ['Step', 'Question'], rows: [['1. Return', 'What did I earn, excluding deposits?'], ['2. Benchmark', 'How did a simple version of my plan do?'], ['3. Risk', 'What was my worst drawdown?'], ['4. Costs', 'What did I pay in total?'], ['5. Drift', 'How far am I from my targets?']]}}
    ]},
    {h: 'Deciding what to change', blocks: [
      {p: 'Most reviews should end with small actions or none. Rebalancing back to targets and trimming costs are common, sensible results. Changing strategy because of one weak period is usually not. Ask whether any underperformance came from your plan’s design, which might need a deliberate rethink, or from short-term noise, which needs patience. Write down what you found and what you decided, so the next review can check whether the decision was sound. In a fictional practice example, a portfolio returned 4% while its blended benchmark returned 6%, mainly because one large holding fell; the action might be to reduce concentration rather than to abandon investing. Practice by completing the five-step review for your practice portfolio.'},
      chk('Your practice portfolio returned 4%; its blended benchmark returned 6%. What is the gap?', '−2 points', ['+2 points', '10 points', '−6 points'], ['That flips the sign of the gap.', 'That adds the two returns.', 'That uses the benchmark alone.'], 'Subtract the benchmark from your return: 4 − 6 = −2 points, so you trailed.')
    ]}
  ],
  terms: [['Portfolio review', 'A regular, structured check of results and risks.'], ['Drift', 'Movement away from target weights.'], ['Decision log', 'A written record of review findings and actions.']],
  recap: ['Follow the same five steps each review.', 'Most reviews end with small actions.', 'Write down what you decided and why.'],
  sources: [SRC.guide, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'What is the first step in the five-step review?', 'Total return, excluding deposits', ['Choosing a new fund to buy', 'Selling the worst holding at once', 'Changing the target allocation'], 'Start by measuring what you actually earned.'),
    q('F', 'concept', 'What is a decision log in a portfolio review?', 'A written record of findings and actions', ['A list of every price change each day', 'A tax form sent to the IRS', 'A diary of market news headlines'], 'Writing decisions down lets you judge them later.'),
    c('A', 'A practice portfolio grew from $10,000 to $10,450 with no deposits. What is the return?', 'pctChange', [10000, 10450], 'pct1', [45, 0.45, 104.5], ok => `Divide the gain by the start: 450 ÷ 10,000 = ${ok}.`),
    c('A', 'Shares are 68% of a portfolio with a 60% target. How many points have they drifted?', 'diff', [68, 60], 'num1', [128, 60, 0.8], ok => `Subtract the target from the actual: 68 − 60 = ${ok} points.`),
    q('A', 'scenario', 'One weak quarter has you tempted to change your whole strategy. What fits?', 'Check if it is noise or a design flaw', ['Change everything to last quarter’s winners', 'Stop reviewing to avoid the bad news', 'Double down on the weakest holding'], 'Short-term noise needs patience; design flaws need a deliberate fix.'),
    q('A', 'scenario', 'Your review finds one holding caused most of the shortfall. What fits?', 'Consider reducing that concentration', ['Abandon investing altogether', 'Buy more of it without thinking', 'Ignore it since one holding can’t matter'], 'Concentration is a design issue that rebalancing can address.'),
    q('N', 'reasoning', 'Why should most portfolio reviews end with small actions?', 'Good plans rarely need big changes', ['Big changes are banned by brokers', 'Reviews cannot find any problems', 'Markets never change between reviews'], 'A sound plan mostly needs rebalancing and cost checks.'),
    q('N', 'reasoning', 'Why can’t practice results predict real-world returns?', 'Practice prices are simulated', ['Practice accounts pay real dividends', 'Real markets copy practice prices', 'Simulated prices are set by the SEC'], 'Simulated markets are for learning, not forecasting.')
  ]
},
{
  title: 'Writing a Performance Report', level: 'Applied', minutes: 6,
  objectives: ['Summarise results clearly and honestly.', 'Present risk and costs alongside returns.', 'Apply the whole unit in one report.'],
  intro: 'A short written report pulls together returns, benchmarks, risk and costs. Writing one for a fictional or practice portfolio is the best way to check you can use every idea in this unit.',
  sections: [
    {h: 'What a good report contains', blocks: [
      {p: 'A clear performance report fits on one page. It states the **period** covered; the portfolio’s **total return**, both for the period and annualised if longer than a year; the **benchmark** and its return; the **excess return**; key **risk** figures such as volatility or worst drawdown; total **costs**; and any **cash flows**. It then explains in plain words what drove the result, such as one asset class or holding, and lists the actions decided. Professional reports follow standards designed to stop the tricks in Lesson 8, such as presenting every period consistently and not hiding poor results. Your own report should hold itself to the same honesty: show the bad periods as clearly as the good ones.'},
      {table: {head: ['Section', 'Fictional example'], rows: [['Period', '12 months'], ['Total return', '6.0%'], ['Benchmark (60/40)', '6.8%'], ['Excess return', '−0.8 points'], ['Worst drawdown', '−9%'], ['Costs', '0.3%'], ['Actions', 'Rebalance shares back to 60%']]}}
    ]},
    {h: 'Writing it plainly', blocks: [
      {p: 'Use short sentences and numbers the reader can check. Avoid adjectives such as “strong” or “disappointing” without the figures behind them. Compare like with like: after-fee returns against an index, over the same dates. Separate what you control, such as costs, allocation and behaviour, from what you do not, such as market returns. Finish with one or two clear decisions and a date for the next review. In a fictional example, the report might read: “Over 12 months the portfolio returned 6.0% after costs versus 6.8% for the 60/40 benchmark. The gap came mainly from a 10% cash holding during a rising market. Action: invest the cash to reach target weights.” Practice by writing a report for your practice portfolio.'},
      chk('A portfolio returned 6.0%; its benchmark returned 6.8%. What is the excess return?', '−0.8 points', ['+0.8 points', '12.8 points', '−6.8 points'], ['That flips the sign of the gap.', 'That adds the two returns together.', 'That uses the benchmark return alone.'], 'Subtract the benchmark from the portfolio: 6.0 − 6.8 = −0.8 points, a small shortfall.')
    ]}
  ],
  terms: [['Performance report', 'A summary of returns, benchmark, risk and costs.'], ['Attribution', 'Explaining which parts drove the result.'], ['Reporting period', 'The dates a report covers.']],
  recap: ['State the period, returns and benchmark.', 'Show risk and costs, good and bad.', 'End with clear decisions and a review date.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What should a performance report state first?', 'The period it covers', ['The best single day of returns', 'The manager’s favourite holding', 'The colour scheme for the charts'], 'Every figure depends on the dates measured.'),
    q('F', 'concept', 'What is attribution in a performance report?', 'Explaining what drove the result', ['Naming the person who wrote it', 'Listing every trade in order', 'Adding a legal disclaimer at the end'], 'Attribution links the result to specific holdings or decisions.'),
    c('A', 'A $40,000 portfolio paid $120 in fees this year. What percentage is that?', 'pctOf', [120, 40000], 'pct2', [3, 0.03, 1.2], ok => `Divide fees by the portfolio: 120 ÷ 40,000 = ${ok}.`),
    c('A', 'Shares returned 10% and bonds 2% in a 60/40 benchmark. What did the benchmark return?', 'weighted', [[[60, 10], [40, 2]]], 'pct1', [12, 6, 5.2], ok => `Weight each return: 0.6 × 10 + 0.4 × 2 = ${ok}.`),
    q('A', 'scenario', 'A draft report calls results “strong” but gives no figures. What should change?', 'Add the numbers behind the claim', ['Add more adjectives to the claim', 'Remove the benchmark to keep it short', 'Show only the best month instead'], 'Readers need figures to check any judgement.'),
    q('A', 'scenario', 'A report shows a year’s good months but skips a bad quarter. What is wrong?', 'It hides poor results', ['Nothing; bad quarters are optional', 'It should show only the bad quarter', 'Reports must never mention losses'], 'Honest reports show every period consistently.'),
    q('N', 'reasoning', 'Why separate what you control from what you don’t in a report?', 'It points actions where they can help', ['Markets are fully under your control', 'Costs can never be changed at all', 'It makes every result look better'], 'You can act on costs and behaviour, not on market returns.'),
    q('N', 'reasoning', 'Why end a report with a date for the next review?', 'It keeps reviews regular and planned', ['Markets only change on review dates', 'Dates guarantee better returns', 'Reports expire without a date'], 'A set date avoids reacting to every headline in between.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is the fairest single measure of a fund’s return?', 'Total return, including income', ['Price return, ignoring income', 'The best monthly return only', 'The number of shares it holds'], 'Total return captures both price change and income.'),
  x(1, 'N', 'reasoning', 'Why is a rising account balance not the same as investment return?', 'Deposits also raise the balance', ['Balances only rise from gains', 'Deposits are counted as losses', 'Returns ignore the balance'], 'Separate your own money added from what the investments earned.'),
  xc(2, 'A', '$8,000 grows at 8% a year for 10 years. What is it worth at the end?', 'fv', [8000, 0.08, 10], 'usd', [14400, 8640, 25000], ok => `Compound for ten years: 8,000 × 1.08¹⁰ ≈ ${ok}.`),
  x(2, 'F', 'concept', 'Which better reflects a bumpy multi-year record?', 'The compound annual return', ['The simple average of yearly returns', 'The best year in the period', 'The return in the latest month'], 'Compound returns capture the drag of swings.'),
  x(3, 'F', 'concept', 'When should a portfolio’s benchmark be chosen?', 'Before seeing the results', ['After seeing which index did worst', 'Only when results are disappointing', 'Each month based on news headlines'], 'Choosing in advance stops benchmarks being picked to flatter.'),
  xc(3, 'A', 'A 40/60 portfolio: shares returned 10% and bonds 5%. What is the blended benchmark return?', 'weighted', [[[40, 10], [60, 5]]], 'pct1', [8, 15, 7.5], ok => `Weight each return: 0.4 × 10 + 0.6 × 5 = ${ok}.`),
  xc(4, 'A', 'A fund returned 7.5% after fees; its benchmark returned 9%. What is the excess return in points?', 'diff', [7.5, 9], 'num1', [1.5, 16.5, 9], ok => `Subtract the benchmark from the fund: 7.5 − 9 = ${ok} points.`),
  x(4, 'N', 'reasoning', 'Why does one year of beating a benchmark prove little about skill?', 'Chance alone produces some winners', ['Benchmarks change every single day', 'Skill can only be shown in one year', 'Winning years are not recorded'], 'Long, consistent records are needed to separate skill from luck.'),
  x(5, 'F', 'concept', 'What does the Sharpe ratio divide by?', 'Volatility', ['The fund’s total fees', 'The number of holdings', 'The benchmark’s return'], 'It divides return above cash by the volatility of returns.'),
  xc(5, 'A', 'A portfolio returns 9% with 12% volatility; cash earns 3%. What is its Sharpe ratio?', 'ratio', [6, 12], 'num1', [0.8, 6, 0.3], ok => `Subtract cash, then divide: (9 − 3) ÷ 12 = ${ok}.`),
  x(6, 'A', 'scenario', 'You added a large deposit just before a market fall. Which return shows the harm?', 'Your money-weighted return', ['The fund’s time-weighted return', 'The benchmark’s return', 'The simple average return'], 'Money-weighted returns include the effect of your timing.'),
  xc(6, 'A', 'A fund gains 25%, then loses 20%. What does $1,000 become?', 'product', [1000, 1.25, 0.8], 'usd', [1050, 1250, 950], ok => `Link the periods: 1,000 × 1.25 × 0.80 = ${ok}, no net change.`),
  xc(7, 'A', 'A portfolio earns 8% before costs and pays 1.2% in fees. What is the net return?', 'diff', [8, 1.2], 'pct1', [9.2, 1.2, 7.2], ok => `Subtract fees from the gross return: 8 − 1.2 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why does even a perfect index fund trail its index slightly?', 'The index has no costs; the fund does', ['Index funds hold different shares', 'Indexes add bonus returns', 'Funds are taxed more than indexes'], 'Fund expenses come out of returns; an index has none.'),
  x(8, 'F', 'concept', 'What is survivorship in fund performance lists?', 'Failed funds dropping out of the data', ['Funds paying bonuses to survivors', 'Investors staying in funds for decades', 'Funds that track survival insurance'], 'Leaving out closed funds makes averages look better.'),
  xc(8, 'A', 'Of 40 funds launched, 28 still exist. What share closed?', 'pctOf', [12, 40], 'pct1', [70, 12, 40], ok => `Closed funds are 40 − 28 = 12; 12 ÷ 40 = ${ok}.`),
  x(9, 'F', 'concept', 'In the five-step review, what comes after measuring return?', 'Comparing with a benchmark', ['Selling every losing holding', 'Changing the target allocation', 'Buying last year’s best fund'], 'A return means little until compared with a fair yardstick.'),
  xc(9, 'A', 'Bonds are 31% of a portfolio with a 40% target. How many points below target are they?', 'diff', [40, 31], 'num1', [71, 31, 0.9], ok => `Subtract the actual from the target: 40 − 31 = ${ok} points below.`),
  xc(10, 'A', 'A $25,000 portfolio paid $75 in fees this year. What percentage is that?', 'pctOf', [75, 25000], 'pct2', [3, 0.03, 0.75], ok => `Divide fees by the portfolio: 75 ÷ 25,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why should a performance report show bad periods as clearly as good ones?', 'Hiding them misleads the reader', ['Bad periods never affect results', 'Reports are only for good news', 'Showing them lowers the returns'], 'Honest reporting lets readers judge the whole record.')
];

module.exports = {unit: 77, tier: 'compact', status: 'complete', title: 'Portfolio Performance and Benchmarking', lessons, exam, sources: SRC};
