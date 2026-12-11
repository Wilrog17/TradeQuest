/* Unit 80: The TradeQuest Investment Capstone (compact tier, plain-language standard). Advanced block (76–80).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - 2026 limits: $24,500 employee 401(k) deferral and $7,500 IRA contribution (IRS, IR-2025-111); traditional vs Roth
     IRAs (IRS, Traditional and Roth IRAs); 401(k) plans and employer matches (Investor.gov, 401(k) Plans).
   - Emergency funds (CFPB, An essential guide to building an emergency fund).
   - Asset allocation, diversification and rebalancing (Investor.gov, Beginners' Guide; Investor.gov, Asset
     Allocation and Diversification); index funds and fees (Investor.gov bulletins); compound growth (Investor.gov).
   The capstone combines earlier units into a personal plan; all people, balances and returns are fictional, nothing
   here is personalised advice, and TradeQuest practice prices are simulated (market orders, long only, USD). */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'alloc', 'indexFunds', 'fundFees', 'risk', 'compound', 'emergencyGuide', 'k401', 'iras', 'irs2026');

const lessons = [
{
  title: 'Bringing It All Together', level: 'Foundational', minutes: 5,
  objectives: ['Review the main themes of the course.', 'Describe the capstone project.', 'Separate learning from personal advice.'],
  intro: 'You have reached the final unit. This capstone gathers eighty units of money and investing skills into one project: a written investment plan for a fictional investor, tested and run in your TradeQuest practice portfolio.',
  sections: [
    {h: 'What the course covered', blocks: [
      {p: 'TradeQuest began with everyday money: budgeting, saving, banking, credit and protecting yourself from fraud. It moved on to how markets work, shares, bonds and funds, then to risk, diversification, asset allocation and costs. Later units covered taxes and accounts, economics and central banks, market history, global investing, derivatives, alternatives, performance measurement and professional research. A few ideas ran through all of it. **Time and compounding** reward starting early. **Diversification and low costs** are among the few reliable advantages investors control. **Behaviour** often matters more than knowledge. And **no one can reliably predict markets**, so a plan should be built to cope with many possible outcomes rather than to bet on one forecast.'},
      {table: {head: ['Course theme', 'Key idea'], rows: [['Foundations', 'Budget, emergency fund, manage debt'], ['Markets', 'Shares, bonds and funds and how they trade'], ['Risk', 'Diversify; match risk to time and comfort'], ['Costs and taxes', 'Keep fees low; use suitable accounts'], ['Behaviour', 'Follow a written plan through ups and downs'], ['Research', 'Evidence over tips; test your views']]}}
    ]},
    {h: 'The capstone project', blocks: [
      {p: 'In this unit you build a complete plan for a fictional investor named Jordan, aged 28. Jordan earns $60,000 a year, has $3,000 in savings and a $2,000 credit card balance, and wants to invest for retirement and a home deposit. Each lesson adds one part: goals, foundations, allocation, investment choices, accounts and taxes, a stress test, a practice portfolio, a review routine and a final investment policy statement. The figures are fictional and the plan is a learning exercise, not personalised advice; real decisions depend on your full situation, and a qualified, fee-only adviser can help with complex choices. Practice by writing down what you already know about Jordan before reading the next lesson.'},
      chk('Jordan earns $60,000 a year and saves 15%. How much is saved each year?', '$9,000', ['$900', '$6,000', '$15,000'], ['That takes 1.5% instead of 15%.', 'That takes 10% instead of 15%.', 'That uses 15 as thousands of dollars.'], 'Take 15% of income: 60,000 × 0.15 = $9,000 saved each year toward Jordan’s goals.')
    ]}
  ],
  terms: [['Capstone', 'A final project that combines everything learned.'], ['Investment plan', 'A written set of goals, allocations and rules.'], ['Personalised advice', 'Recommendations based on one person’s full situation.']],
  recap: ['Compounding, diversification, low costs, behaviour.', 'No one can reliably predict markets.', 'The capstone builds a plan for a fictional investor.'],
  sources: [SRC.guide, SRC.compound],
  quiz: [
    q('F', 'concept', 'Which idea runs through the whole TradeQuest course?', 'Diversify, keep costs low, think long term', ['Pick the hottest share each month and hold on tight', 'Time the market using daily news', 'Avoid all risk by holding only cash'], 'These habits are among the few things investors control.'),
    q('F', 'concept', 'What is the capstone plan for Jordan meant to be?', 'A learning exercise, not personal advice', ['A guaranteed route to wealth for anyone who copies it', 'Advice tailored to every reader', 'A plan the IRS must approve'], 'Fictional plans teach method; real decisions need your full picture.'),
    c('A', 'Jordan saves $9,000 a year for 3 years, ignoring growth. How much is saved?', 'product', [9000, 3], 'usd', [12000, 3000, 9000], ok => `Multiply yearly saving by years: 9,000 × 3 = ${ok} before any growth.`),
    c('A', '$9,000 grows at 6% a year for 30 years. What is it worth at the end?', 'fv', [9000, 0.06, 30], 'usd', [25200, 16200, 54000], ok => `Compound for 30 years: 9,000 × 1.06³⁰ ≈ ${ok}.`),
    q('A', 'scenario', 'A friend asks you to copy Jordan’s plan exactly for themselves. What fits?', 'Adapt it to their own situation', ['Copy it exactly since plans are universal', 'Add more risk to make it work faster', 'Skip planning and buy one hot share'], 'Goals, income and risk comfort differ between people.'),
    q('A', 'scenario', 'Someone says they can predict next year’s market. What does the course suggest?', 'Build a plan that copes with many outcomes', ['Follow their forecast with all of your savings at once', 'Stop investing until they are proven right', 'Borrow money to act on the forecast'], 'Plans should work across outcomes, not depend on one prediction.'),
    q('N', 'reasoning', 'Why can behaviour matter more than knowledge for investors?', 'Panic or chasing can undo a good plan', ['Knowledge has no effect on results', 'Markets reward emotional decisions', 'Good behaviour guarantees high returns'], 'Selling in panics and buying in manias damages long-term results.'),
    q('N', 'reasoning', 'Why does starting early matter so much for long-term goals?', 'Compounding has more time to work', ['Early money is taxed less by law', 'Markets only rise for young investors', 'Later savings can’t be invested'], 'Growth on growth builds most over long periods.')
  ]
},
{
  title: 'Setting Investment Goals', level: 'Foundational', minutes: 5,
  objectives: ['Write specific, measurable goals.', 'Match each goal to a time horizon.', 'Estimate what a goal needs.'],
  intro: 'A plan starts with goals. Clear goals with amounts and dates decide how much to save, where to keep the money and how much risk makes sense for each one.',
  sections: [
    {h: 'Specific goals with dates', blocks: [
      {p: 'Vague goals such as “be rich” cannot guide decisions. Good goals are **specific**, **measurable** and **time-bound**: an amount, a date and a purpose. Jordan has two: a $30,000 home deposit in five years, and retirement savings for about 37 years from now. Each goal gets its own **time horizon**. Money needed within a few years should stay mostly in safer assets, such as high-yield savings, CDs or short-term bond funds, because shares can fall sharply just before the money is needed. Long-horizon money, such as retirement savings, can hold a larger share of stocks, since there is time to recover from downturns. Separating goals this way stops short-term needs from forcing long-term investments to be sold at a bad time.'},
      {table: {head: ['Jordan’s goal', 'Amount', 'Horizon', 'Suitable home'], rows: [['Emergency fund', '3–6 months of costs', 'Any time', 'Insured savings'], ['Home deposit', '$30,000', '5 years', 'Savings, CDs, short-term bonds'], ['Retirement', 'Growing nest egg', '37 years', 'Diversified stock-heavy funds']]}}
    ]},
    {h: 'What a goal needs', blocks: [
      {p: 'Once a goal has an amount and date, you can estimate the saving needed. For the home deposit, ignoring interest, $30,000 over five years is $6,000 a year, or $500 a month. Modest interest would reduce that slightly, but because the money stays in safe assets, it is sensible not to count on much growth. For retirement, compounding does more of the work: in a fictional estimate, $3,000 a year invested at 6% for 37 years grows to roughly $380,000. Rates of return are uncertain, so estimates should use cautious assumptions and be revisited often. Practice by writing one specific goal of your own with an amount, a date and the monthly saving it needs, ignoring growth.'},
      chk('Jordan needs $30,000 in 5 years, ignoring interest. How much per month is that?', '$500', ['$6,000', '$250', '$600'], ['That is the yearly amount, not monthly.', 'That spreads it over 10 years.', 'That uses 50 months instead of 60.'], 'Divide by the number of months: 30,000 ÷ 60 = $500 a month for five years.')
    ]}
  ],
  terms: [['Time horizon', 'How long until money is needed.'], ['Specific goal', 'A goal with an amount, a date and a purpose.'], ['Cautious assumption', 'A conservative estimate used for planning.']],
  recap: ['Goals need amounts, dates and purposes.', 'Short horizons call for safer homes.', 'Estimate saving needs with cautious numbers.'],
  sources: [SRC.alloc, SRC.compound],
  quiz: [
    q('F', 'concept', 'Which is a well-formed investment goal?', '$30,000 for a home deposit in 5 years', ['Become rich as soon as possible, by any means available', 'Beat everyone at investing', 'Have more money than last year'], 'Specific amounts and dates make goals usable for planning.'),
    q('F', 'concept', 'Where should money needed within two years mostly be kept?', 'Safer assets such as insured savings', ['Emerging-market shares for the highest possible growth', 'Options for faster gains', 'A single high-growth company'], 'Short horizons can’t wait out a sharp fall in shares.'),
    c('A', 'A $24,000 goal is due in 4 years. Ignoring interest, how much per month is needed?', 'ratio', [24000, 48], 'usd', [6000, 400, 600], ok => `Divide by the number of months: 24,000 ÷ 48 = ${ok}.`),
    c('A', '$3,000 a year at 6% grows to about $380,000 over 37 years. What were total deposits?', 'product', [3000, 37], 'usd', [380000, 3700, 270000], ok => `Multiply yearly deposits by years: 3,000 × 37 = ${ok}; compounding did the rest.`),
    q('A', 'scenario', 'Jordan wants to invest the home deposit in shares to reach it faster. What fits?', 'Keep it mostly in safer assets', ['Put it all in shares for five years', 'Use leverage to reach it sooner', 'Move it into a single tech share'], 'A fall just before buying could leave Jordan short.'),
    q('A', 'scenario', 'Return estimates for a 37-year goal look very uncertain. What fits?', 'Use cautious rates and revisit often', ['Use the highest rate seen in any year', 'Skip estimates since they are uncertain', 'Assume returns are guaranteed'], 'Cautious assumptions reduce the risk of falling short.'),
    q('N', 'reasoning', 'Why give each goal its own time horizon?', 'Each needs a different level of risk', ['All goals must use exactly the same funds by rule', 'Horizons only matter for retirement', 'Separate goals raise all returns'], 'Short-term money needs safety; long-term money can take more risk.'),
    q('N', 'reasoning', 'Why don’t short-term goals count on much investment growth?', 'Their money stays in safe, low-yield assets', ['Investment growth is banned for short goals by law', 'Safe assets never pay interest', 'Short goals are always small'], 'Safety comes at the cost of lower expected returns.')
  ]
},
{
  title: 'Foundations First', level: 'Applied', minutes: 5,
  objectives: ['Order the first financial steps.', 'Size an emergency fund.', 'Value an employer match.'],
  intro: 'Before investing heavily, strong foundations make the plan resilient. This lesson sets the order of Jordan’s first steps, using ideas from the money basics units.',
  sections: [
    {h: 'A sensible order', blocks: [
      {p: 'Many guides suggest a broad order. First, build a **starter emergency fund** so surprises do not go on a credit card. Second, capture any **employer 401(k) match**, which is extra pay for saving. Third, pay off **high-interest debt** such as credit cards, since a 24% card rate beats any likely investment return. Fourth, grow the emergency fund to about three to six months of essential costs. Fifth, invest more for long-term goals. Jordan has $3,000 in savings and a $2,000 card balance at 24%. A reasonable path is to keep the $3,000 as a starter fund, capture the full match, clear the card within months, then build the fund further while investing.'},
      {table: {head: ['Step', 'Jordan’s action'], rows: [['1. Starter emergency fund', 'Keep $3,000 in insured savings'], ['2. Employer match', 'Contribute enough to get the full match'], ['3. High-interest debt', 'Pay off the $2,000 card balance'], ['4. Full emergency fund', 'Grow toward 3–6 months of costs'], ['5. Invest for goals', 'Home deposit and retirement']]}}
    ]},
    {h: 'The match and the fund', blocks: [
      {p: 'An **employer match** is one of the best returns available. If Jordan’s employer matches 50% of contributions up to 6% of salary, then contributing 6% of $60,000, or $3,600, brings $1,800 from the employer: an instant 50% return before any investment growth. Missing it is like turning down part of your pay. For the emergency fund, Jordan’s essential costs are about $2,500 a month, so three to six months means $7,500 to $15,000. That target can be reached over a year or two while other steps continue. Practice by listing your own first five steps in order, with one amount or date for each, and noting which step you are on today.'},
      chk('An employer matches 50% of contributions up to 6% of a $60,000 salary. What is the most it adds?', '$1,800', ['$3,600', '$3,000', '$900'], ['That is Jordan’s contribution, not the match.', 'That takes 50% of 6,000 instead.', 'That halves the match a second time.'], 'Jordan contributes 6% = $3,600; the employer adds 50% of that: $1,800 a year.')
    ]}
  ],
  terms: [['Starter emergency fund', 'A small cash buffer built before other steps.'], ['Employer match', 'Money an employer adds when you contribute.'], ['Essential costs', 'Spending you must keep paying, such as rent and food.']],
  recap: ['Build a starter fund and get the full match.', 'Clear high-interest debt early.', 'Then grow the fund and invest.'],
  sources: [SRC.emergencyGuide, SRC.k401],
  quiz: [
    q('F', 'concept', 'Why pay off a 24% credit card before investing more?', 'The interest beats likely returns', ['Card interest is tax-deductible', 'Investing is banned for anyone carrying any card debt', 'Card balances shrink on their own'], 'Clearing 24% debt is like a guaranteed 24% return.'),
    q('F', 'concept', 'What is an employer 401(k) match?', 'Extra money added when you contribute', ['A fee charged by your employer', 'A loan from your employer that you must repay later', 'A tax on your contributions'], 'The employer adds money based on what you put in.'),
    c('A', 'Essential costs are $2,800 a month. What is a six-month emergency fund?', 'product', [2800, 6], 'usd', [8400, 2800, 4667], ok => `Multiply monthly costs by six: 2,800 × 6 = ${ok}.`),
    c('A', 'An employer matches 100% up to 4% of a $50,000 salary. What is the most it adds?', 'share', [50000, 4], 'usd', [4000, 1000, 200], ok => `4% of salary is matched in full: 50,000 × 0.04 = ${ok}.`),
    q('A', 'scenario', 'Jordan can afford only one: the full match or extra investing in a taxable account. What fits?', 'Get the full match first', ['Invest in the taxable account first', 'Skip both and hold more cash', 'Buy individual shares instead'], 'An instant match is hard for any other option to beat.'),
    q('A', 'scenario', 'A car repair costs $900. Jordan has a starter fund. What fits?', 'Pay from the fund, then rebuild it', ['Put it on the credit card at 24%', 'Sell retirement funds in a downturn', 'Skip the repair and hope'], 'The fund exists so surprises don’t become expensive debt.'),
    q('N', 'reasoning', 'Why is missing an employer match like turning down pay?', 'The match is extra compensation', ['Matches are taxed at 100%', 'Employers deduct unused matches', 'Matches only go to managers'], 'Not contributing leaves employer money unclaimed.'),
    q('N', 'reasoning', 'Why build an emergency fund before investing heavily?', 'So shocks don’t force selling or debt', ['Emergency funds earn the most', 'Investing needs a large cash deposit by law first', 'Funds stop markets from falling'], 'Cash for surprises protects long-term investments.')
  ]
},
{
  title: 'Designing the Allocation', level: 'Applied', minutes: 5,
  objectives: ['Balance risk capacity and tolerance.', 'Choose a stock-bond mix.', 'Split stocks between home and abroad.'],
  intro: 'Asset allocation, the mix of shares, bonds and cash, drives most of a portfolio’s risk and return. This lesson designs Jordan’s retirement allocation step by step.',
  sections: [
    {h: 'Capacity and tolerance', blocks: [
      {p: 'Two ideas shape an allocation. **Risk capacity** is how much risk your situation can absorb: long horizons, stable income and an emergency fund increase it. **Risk tolerance** is how much risk you can live with emotionally without selling in a panic. A good allocation respects the lower of the two. Jordan has 37 years until retirement, a steady job and a growing emergency fund, so capacity is high. But Jordan has never lived through a major market fall and admits to feeling nervous. A sensible compromise might be 80% shares and 20% bonds for retirement money, rather than 100% shares, accepting slightly lower expected returns for a portfolio Jordan is more likely to hold through a crash.'},
      {table: {head: ['Fictional retirement mix', 'Share of portfolio'], rows: [['US shares', '56%'], ['International shares', '24%'], ['Bonds', '20%'], ['Total', '100%']]}}
    ]},
    {h: 'Filling in the details', blocks: [
      {p: 'Within the share slice, Jordan chooses 70% US and 30% international, giving 0.8 × 0.7 = 56% US shares and 0.8 × 0.3 = 24% international shares overall. The bond slice uses a broad, high-quality bond fund. Many people simplify further with a single **target-date fund**, which holds a mix of shares and bonds that gradually becomes more conservative as the target year approaches. Either approach is reasonable if costs are low and the mix suits the investor. The allocation should be written down with ranges, such as shares 75–85%, so rebalancing has clear rules. Practice by working out the overall percentages for a fictional allocation of your own choosing.'},
      chk('Shares are 80% of Jordan’s plan and 30% of shares are international. What share of the total is that?', '24%', ['30%', '50%', '56%'], ['That is the share of stocks only.', 'That subtracts 30 from 80 instead.', 'That is the US share of the total.'], 'Multiply the shares: 0.80 × 0.30 = 0.24, so 24% of the whole plan is international.')
    ]}
  ],
  terms: [['Risk capacity', 'How much risk your finances can absorb.'], ['Risk tolerance', 'How much risk you can handle emotionally.'], ['Target-date fund', 'A fund whose mix grows more conservative over time.']],
  recap: ['Respect the lower of capacity and tolerance.', 'Write the mix with ranges.', 'A target-date fund is a simple alternative.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'For Jordan’s allocation, what does risk capacity describe?', 'How much risk your finances can absorb', ['How exciting you personally find risky trades to be', 'The highest return a fund has made', 'The fee a broker charges for risk'], 'Capacity depends on horizon, income and safety buffers.'),
    q('F', 'concept', 'As its target year nears, what does a target-date fund do?', 'Becomes more conservative', ['Becomes riskier every year', 'Moves entirely into one share', 'Stays the same mix forever'], 'Its mix shifts toward bonds as the target year nears.'),
    c('A', 'Shares are 70% of a plan and 40% of shares are international. What share of the total is US shares?', 'product', [70, 0.6], 'pct1', [28, 30, 60], ok => `US is 60% of shares: 70 × 0.60 = ${ok} of the plan.`),
    c('A', 'A $50,000 portfolio is 20% bonds. How many dollars are in bonds?', 'share', [50000, 20], 'usd', [40000, 1000, 2500], ok => `Take 20% of the total: 50,000 × 0.20 = ${ok}.`),
    q('A', 'scenario', 'An investor has high capacity but panics in falls. What allocation fits?', 'A mix they can hold through a crash', ['100% shares, since capacity is high and nothing else counts', 'All cash to avoid any swings', 'Options to protect every share'], 'The best plan is one you will actually stick to.'),
    q('A', 'scenario', 'Jordan wants one simple, low-cost fund for retirement. What fits?', 'A low-cost target-date fund', ['A single fast-growing company', 'A commodity futures fund', 'A non-traded REIT'], 'Target-date funds offer a diversified, self-adjusting mix.'),
    q('N', 'reasoning', 'Why should an allocation respect the lower of capacity and tolerance?', 'Either limit can break the plan', ['Higher risk always wins in time', 'Tolerance never matters', 'Capacity is the same for everyone'], 'Too much risk for your finances or nerves leads to forced or panicked selling.'),
    q('N', 'reasoning', 'Why write allocation ranges, not just targets?', 'Ranges set clear rebalancing rules', ['Ranges stop the prices of your funds from moving', 'Targets are not allowed alone', 'Ranges guarantee higher returns'], 'A range tells you when drift is large enough to act.')
  ]
},
{
  title: 'Choosing the Investments', level: 'Applied', minutes: 5,
  objectives: ['Pick funds to fill each slice.', 'Compare costs in dollars.', 'Keep the line-up simple.'],
  intro: 'With an allocation set, the next step is choosing specific investments to fill each slice. For most plans, a small number of broad, low-cost funds does the job well.',
  sections: [
    {h: 'A simple line-up', blocks: [
      {p: 'Jordan’s allocation can be filled with three broad index funds: a total US share fund, a total international share fund and a total bond fund, or with one target-date fund. Selection criteria come from earlier units: **broad diversification**, **low expense ratios**, a **clear index**, a good **tracking record** and **availability** in the right accounts, since 401(k) plans offer a limited menu. Avoid adding funds that overlap heavily, and be cautious with narrow, high-cost or complex products. Single shares, sector funds or alternatives can be small satellites if Jordan wants them, but the core does the heavy lifting. Fewer funds also make rebalancing and reviews far easier.'},
      {table: {head: ['Slice', 'Fictional fund', 'Expense ratio'], rows: [['US shares', 'Total US share index fund', '0.04%'], ['International shares', 'Total international index fund', '0.08%'], ['Bonds', 'Total bond index fund', '0.05%'], ['Alternative', 'Single target-date fund', '0.12%']]}}
    ]},
    {h: 'Costs in dollars', blocks: [
      {p: 'Percent fees look tiny, so convert them to dollars on your own balance. On $20,000, a 0.05% fund costs $10 a year, while a 1% fund costs $200, and that gap compounds over decades. In a fictional comparison over 30 years, $20,000 growing at 6% becomes about $114,900, but at 5.05% after a 1% fee it becomes only about $87,700: the fee cost about $27,000. Check every layer, including any advice or platform fees, and remember that higher cost does not mean better results. Practice by converting the expense ratios in the table above into yearly dollars on a fictional $20,000 split across the three funds according to Jordan’s allocation.'},
      chk('$20,000 sits in a fund charging 1% versus one charging 0.05%. What is the yearly fee gap?', '$190', ['$200', '$10', '$210'], ['That is the 1% fee alone.', 'That is the 0.05% fee alone.', 'That adds the two fees together.'], 'Fees are 20,000 × 0.01 = $200 and 20,000 × 0.0005 = $10, so the gap is $190 a year.')
    ]}
  ],
  terms: [['Core fund', 'A broad, low-cost fund forming most of a portfolio.'], ['Overlap', 'The same holdings in more than one fund.'], ['Plan menu', 'The list of funds a 401(k) plan offers.']],
  recap: ['Three broad funds or one target-date fund.', 'Choose on breadth, cost and clarity.', 'Convert fees into dollars.'],
  sources: [SRC.indexFunds, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'For most plans, what should fill the core of the portfolio?', 'A few broad, low-cost funds', ['Many narrow sector funds', 'A handful of hot individual shares', 'Complex alternative products'], 'Broad, cheap funds give wide diversification simply.'),
    q('F', 'concept', 'Why does a 401(k) plan limit fund choices?', 'It offers a set menu of funds', ['The IRS chooses one fund for everyone', 'Plans can only hold cash', 'Employers must pick shares for you'], 'You choose from the funds your plan makes available.'),
    c('A', '$15,000 sits in a fund charging 0.6%. What is the yearly fee?', 'share', [15000, 0.6], 'usd', [9, 900, 60], ok => `Take 0.6% of the balance: 15,000 × 0.006 = ${ok}.`),
    c('A', '$20,000 grows at 5% a year for 25 years. What is it worth at the end?', 'fv', [20000, 0.05, 25], 'usd', [45000, 25000, 87700], ok => `Compound for 25 years: 20,000 × 1.05²⁵ ≈ ${ok}.`),
    q('A', 'scenario', 'Jordan holds a total US fund and an S&P 500-style fund. What is the issue?', 'They overlap heavily', ['They cover entirely different firms', 'One holds only bonds', 'They can’t be held together by law'], 'Both hold mostly the same large US companies.'),
    q('A', 'scenario', 'A 401(k) menu lacks a cheap international fund. What fits?', 'Hold international in another account', ['Skip international shares forever in every account', 'Buy a costly fund anyway at 2%', 'Leave the 401(k) and lose the match'], 'Plan the allocation across all accounts together.'),
    q('N', 'reasoning', 'Why does higher fund cost not mean better results?', 'Costs come out of returns for certain', ['Expensive funds always beat cheap ones', 'Fees are refunded in good years', 'Costs are unrelated to returns'], 'Fees are certain; any extra skill is not.'),
    q('N', 'reasoning', 'Why do fewer funds make a plan easier to run?', 'Reviews and rebalancing are simpler', ['Fewer funds always earn more than larger line-ups', 'Regulators limit funds to three', 'More funds raise every fee to zero'], 'A simple line-up is easier to check and adjust.')
  ]
},
{
  title: 'Accounts and Taxes', level: 'Applied', minutes: 5,
  objectives: ['Choose accounts for each goal.', 'Apply the 2026 contribution limits.', 'Place funds sensibly across accounts.'],
  intro: 'The right accounts can add a lot to long-term results through tax savings. This lesson decides where Jordan’s money goes, using the 2026 limits from the IRS.',
  sections: [
    {h: 'Matching accounts to goals', blocks: [
      {p: 'For retirement, tax-advantaged accounts usually come first. For 2026, the IRS limit for employee contributions to a 401(k) is **$24,500**, and the limit for IRA contributions is **$7,500**, with higher catch-up amounts for older savers. A **traditional** account gives a tax break now and taxes withdrawals later; a **Roth** account uses after-tax money but qualified withdrawals are tax-free. Early in a career, when income and tax rates are often lower, many people favour Roth contributions, though the right choice depends on income and expectations. The home deposit belongs in a taxable savings account or CDs, because it is needed in five years and retirement accounts carry restrictions on early withdrawals.'},
      {table: {head: ['Jordan’s goal', 'Account', 'Why'], rows: [['Retirement', '401(k) (with match), then Roth IRA', 'Tax advantages, employer match'], ['Home deposit', 'Taxable savings or CDs', 'Needed in 5 years, must stay safe'], ['Emergency fund', 'Insured savings account', 'Instant access']]}}
    ]},
    {h: 'Fitting the numbers', blocks: [
      {p: 'Jordan plans to save $9,000 a year: $3,600 into the 401(k) to get the match, $3,000 into a Roth IRA and the rest toward the home deposit and emergency fund. Both retirement amounts are well within the 2026 limits. Where funds sit matters too: tax-efficient broad share index funds suit taxable accounts, while bond funds, whose interest is taxed as ordinary income, are often placed in tax-advantaged accounts. Limits and rules change, so check current IRS guidance each year and consider a tax professional for complex situations. Practice by checking whether a fictional saver’s planned contributions fit within the 2026 limits, and how much room is left in each account.'},
      chk('Jordan puts $3,000 into a Roth IRA in 2026. How much IRA room is left under the $7,500 limit?', '$4,500', ['$7,500', '$10,500', '$21,500'], ['That ignores what Jordan put in.', 'That adds instead of subtracting.', 'That uses the 401(k) limit instead.'], 'Subtract contributions from the limit: 7,500 − 3,000 = $4,500 of IRA room left for 2026.')
    ]}
  ],
  terms: [['Traditional account', 'Tax break now; withdrawals taxed later.'], ['Roth account', 'After-tax money in; qualified withdrawals tax-free.'], ['Asset location', 'Placing funds in the accounts that suit them best.']],
  recap: ['2026 limits: $24,500 401(k), $7,500 IRA.', 'Retirement money in tax-advantaged accounts.', 'Short-term goals in safe, accessible accounts.'],
  sources: [SRC.irs2026, SRC.iras],
  quiz: [
    q('F', 'concept', 'What is the 2026 IRS limit on employee 401(k) contributions?', '$24,500', ['$7,500', '$15,000', '$50,000'], 'IRS announced $24,500 for 2026 employee deferrals.'),
    q('F', 'concept', 'How are qualified Roth withdrawals taxed?', 'They are tax-free', ['Taxed at double the normal rate', 'Taxed as ordinary income', 'Taxed only in the first year'], 'Roth contributions are after-tax, so qualified withdrawals are tax-free.'),
    c('A', 'A saver puts $14,000 into a 401(k) in 2026. How much room is left under $24,500?', 'diff', [24500, 14000], 'usd', [14000, 38500, 24500], ok => `Subtract contributions from the limit: 24,500 − 14,000 = ${ok}.`),
    c('A', 'A saver puts $250 a month into a Roth IRA all year. What is the yearly total?', 'product', [250, 12], 'usd', [250, 2500, 7500], ok => `Multiply monthly saving by 12: 250 × 12 = ${ok}, within the limit.`),
    q('A', 'scenario', 'Jordan wants to keep the home deposit in a retirement account. What is the concern?', 'Early withdrawal rules and limits', ['Retirement accounts pay no interest', 'Deposits are illegal in any savings', 'The IRS bans buying homes'], 'Retirement accounts restrict early access, and the money is needed soon.'),
    q('A', 'scenario', 'Jordan expects higher income and tax rates later in their career. What often fits?', 'Favour Roth contributions now', ['Avoid retirement accounts entirely', 'Use only traditional accounts', 'Hold all savings in cash'], 'Paying tax at today’s lower rate can help if rates rise later.'),
    q('N', 'reasoning', 'Why are bond funds often placed in tax-advantaged accounts?', 'Their interest is taxed as ordinary income', ['Bonds can’t legally be held in taxable accounts at all', 'Bond funds never pay any income', 'Tax-advantaged accounts ban shares'], 'Sheltering heavily taxed income can lower total tax.'),
    q('N', 'reasoning', 'Why check IRS limits every year?', 'Limits and rules often change', ['Limits are fixed forever', 'The IRS sets limits by age only', 'Checking raises the limit'], 'Limits are adjusted, so plans should use current figures.')
  ]
},
{
  title: 'Stress-Testing the Plan', level: 'Applied', minutes: 6,
  objectives: ['Test a plan against a market crash.', 'Convert percentage falls into dollars.', 'Plan responses in advance.'],
  intro: 'A plan is only as good as its behaviour in bad times. Stress-testing asks what happens to Jordan’s money, and Jordan’s nerves, in a severe downturn, job loss or rate shock.',
  sections: [
    {h: 'Running the scenarios', blocks: [
      {p: 'Market history shows that share markets have fallen by a third or more several times, and bond prices fall when interest rates rise sharply. A **stress test** applies such falls to your plan. In a fictional crash, shares drop 40% and bonds fall 5%. Jordan’s $20,000 retirement portfolio, 80% shares and 20% bonds, would lose 0.8 × 40 + 0.2 × 5 = 33%, or about $6,600. The home deposit, kept in savings, would be unaffected, and the emergency fund would cover expenses if Jordan also lost their job. Seeing the dollar figure in advance helps Jordan decide whether the allocation is truly bearable, or whether a slightly lower share weighting would make it easier to stay the course.'},
      {table: {head: ['Fictional scenario', 'Effect on Jordan', 'Planned response'], rows: [['Shares −40%, bonds −5%', 'Retirement −33% (≈ −$6,600)', 'Hold; rebalance into shares'], ['Job loss for 4 months', 'Use emergency fund', 'Pause extra investing'], ['Rates jump 2 points', 'Bond fund falls a few percent', 'Hold; higher yields ahead'], ['Inflation spike', 'Savings lose buying power', 'Review CDs and goal amounts']]}}
    ]},
    {h: 'Deciding responses in advance', blocks: [
      {p: 'The most valuable part of a stress test is deciding, calmly and in advance, what you will do. Jordan’s rules: keep contributing; rebalance back to target when shares fall below their range; do not sell long-term holdings to raise cash, because the emergency fund covers that; and avoid checking the portfolio daily during a crisis. Writing these rules into the plan makes them easier to follow when headlines are frightening. If the dollar loss feels unbearable even on paper, that is a sign the allocation is too aggressive. Practice by applying a 40% share fall and 5% bond fall to your own fictional portfolio, then writing three rules for how you would respond.'},
      chk('A $20,000 portfolio is 80% shares and 20% bonds. Shares fall 40% and bonds 5%. What is the loss?', '$6,600', ['$8,000', '$4,000', '$9,000'], ['That treats the whole portfolio as shares.', 'That uses a 20% fall on everything.', 'That adds the two falls to all of it.'], 'Shares lose 16,000 × 0.40 = $6,400 and bonds 4,000 × 0.05 = $200: $6,600 in total.')
    ]}
  ],
  terms: [['Stress test', 'Applying a bad scenario to see its effect.'], ['Pre-commitment', 'Deciding your response before a crisis.'], ['Sequence of events', 'Several shocks arriving together.']],
  recap: ['Apply severe but realistic falls.', 'Turn percentages into dollars.', 'Write responses before you need them.'],
  sources: [SRC.risk, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'What does a stress test of a plan do?', 'Applies a bad scenario to see its effect', ['Predicts exactly when the next crash will come and how big', 'Guarantees the plan won’t lose money', 'Removes all risk from the portfolio'], 'It shows the impact of severe events before they happen.'),
    q('F', 'concept', 'In the capstone plan, what covers costs if Jordan loses their job?', 'The emergency fund', ['Selling retirement shares in a crash', 'A new credit card at 24%', 'The home deposit savings'], 'The fund protects investments from forced selling.'),
    c('A', 'A portfolio is 70% shares and 30% bonds. Shares fall 30% and bonds 10%. What is the overall fall?', 'weighted', [[[70, 30], [30, 10]]], 'pct1', [40, 30, 20], ok => `Weight each fall: 0.7 × 30 + 0.3 × 10 = ${ok}.`),
    c('A', 'A $30,000 portfolio falls 25%. How many dollars is that?', 'share', [30000, 25], 'usd', [2500, 22500, 25000], ok => `Take 25% of the value: 30,000 × 0.25 = ${ok}.`),
    q('A', 'scenario', 'During a crash, shares fall below Jordan’s allowed range. What do the rules say?', 'Rebalance back toward target', ['Sell all shares to stop the losses', 'Stop contributing until prices rise', 'Switch to cash until the news improves'], 'Rebalancing buys shares when they are cheaper, as planned.'),
    q('A', 'scenario', 'On paper, the stress-test loss feels unbearable to Jordan. What fits?', 'Lower the share weighting a little', ['Ignore the feeling and add leverage', 'Stop investing altogether', 'Pick a riskier fund to recover faster'], 'A plan you can’t hold through a crash needs adjusting now.'),
    q('N', 'reasoning', 'Why decide crisis responses before a crisis?', 'Fear makes good decisions harder later', ['Crises never actually happen', 'Responses are set by law', 'Decisions are easier during panics'], 'Pre-commitment avoids acting on fear and headlines.'),
    q('N', 'reasoning', 'Why turn a stress-test percentage into dollars?', 'Dollar losses show what you’d feel', ['Dollars hide the true loss', 'Percentages are not allowed', 'Dollar losses are always smaller'], 'Seeing the real amount tests whether you could truly hold on.')
  ]
},
{
  title: 'Running Your Practice Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Set up a practice portfolio from a plan.', 'Keep a decision journal.', 'Know the limits of simulated results.'],
  intro: 'Your TradeQuest practice portfolio is where you can rehearse the plan without risking real money. This lesson turns Jordan’s plan into practice trades and a simple journal.',
  sections: [
    {h: 'From plan to practice', blocks: [
      {p: 'TradeQuest practice uses fictional companies and simulated prices, with market orders only, long positions only and prices in US dollars. You cannot buy real index funds there, but you can rehearse the habits behind a plan. Start by writing targets, for example a spread across several practice companies in different sectors, with no single holding above a set share of the portfolio. Place trades with market orders, record why you made each one, and set review dates. Watch how simulated price swings feel, how often you are tempted to trade, and whether you follow your own rules. These lessons in behaviour transfer far better than any particular result in a simulation.'},
      {table: {head: ['Practice rule (example)', 'Purpose'], rows: [['No holding above 15%', 'Limit concentration'], ['At least 5 sectors', 'Spread risk'], ['Journal every trade', 'Learn from decisions'], ['Review monthly, not daily', 'Avoid over-trading'], ['Compare with a simple benchmark', 'Judge results fairly']]}}
    ]},
    {h: 'A decision journal', blocks: [
      {p: 'A **decision journal** records, for each trade, the date, what you did, why, what you expected and how confident you felt. Reviewing it later reveals patterns that memory hides, such as buying after rises or selling after small falls. It also separates good decisions from good outcomes: a sensible decision can lose money by chance, and a poor one can win. In a fictional example, a practice portfolio of $10,000 limits any one holding to 15%, or $1,500. Remember that simulated results say nothing about future real-world returns. Practice by setting up your capstone practice portfolio, writing your rules at the top of the journal, and recording your first three decisions with reasons.'},
      chk('A $10,000 practice portfolio caps any holding at 15%. What is the most in one company?', '$1,500', ['$150', '$15,000', '$8,500'], ['That takes 1.5% instead of 15%.', 'That uses 15 as thousands.', 'That is the rest of the portfolio.'], 'Take 15% of the portfolio: 10,000 × 0.15 = $1,500 at most in one holding.')
    ]}
  ],
  terms: [['Practice portfolio', 'A simulated portfolio for learning without real money.'], ['Decision journal', 'A record of each decision, reason and expectation.'], ['Concentration limit', 'A cap on how much one holding can be.']],
  recap: ['Rehearse habits, not forecasts.', 'Write rules and journal every trade.', 'Simulated results don’t predict real returns.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which order type does TradeQuest practice trading use?', 'Market orders only', ['Limit and stop orders only', 'Options and futures orders', 'Orders priced in euros'], 'Practice trades are market orders, long only, in US dollars.'),
    q('F', 'concept', 'What does a decision journal record?', 'What you did, why and what you expected', ['Only the trades that made money, so you feel confident', 'Other people’s share tips', 'Daily market headlines'], 'Recording reasons lets you judge decisions, not just outcomes.'),
    c('A', 'A $12,000 practice portfolio caps holdings at 12%. What is the most in one company?', 'share', [12000, 12], 'usd', [144, 12000, 10560], ok => `Take 12% of the portfolio: 12,000 × 0.12 = ${ok}.`),
    c('A', 'You made 20 practice trades; 14 followed your written rules. What share is that?', 'pctOf', [14, 20], 'pct1', [14, 30, 142.9], ok => `Divide rule-following trades by the total: 14 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'Your journal shows you often buy right after big rises. What fits?', 'Add a rule to slow down those trades', ['Trade even faster after rises', 'Stop keeping the journal', 'Ignore the pattern as luck'], 'Journals reveal habits you can then correct with rules.'),
    q('A', 'scenario', 'A sensible practice trade lost money. How should you judge it?', 'Judge the decision, not just the outcome', ['It was a bad decision simply because it lost money', 'Delete it from the journal', 'Double the size next time'], 'Good decisions can lose by chance; learning means separating the two.'),
    q('N', 'reasoning', 'Why do behaviour lessons from practice transfer better than results?', 'Simulated prices don’t predict real ones', ['Practice results equal real returns', 'Behaviour never matters once real money is involved', 'Simulations copy tomorrow’s market'], 'Habits carry over; simulated outcomes don’t.'),
    q('N', 'reasoning', 'Why review a practice portfolio monthly rather than daily?', 'Frequent checking tempts over-trading', ['Prices only change once a month', 'Daily reviews are not permitted', 'Monthly reviews raise returns'], 'Checking less often reduces reactions to noise.')
  ]
},
{
  title: 'Reviewing and Adjusting', level: 'Applied', minutes: 5,
  objectives: ['Run a yearly plan review.', 'Rebalance with new money first.', 'Know when targets should change.'],
  intro: 'A plan is a living document. Regular reviews keep it on track, and life changes are the right reason to update it. This lesson sets Jordan’s review routine.',
  sections: [
    {h: 'The yearly review', blocks: [
      {p: 'Once a year, Jordan checks five things. **Progress**: are savings on track for each goal? **Allocation**: is each slice within its range? **Costs**: are fees still low, and has the 401(k) menu changed? **Accounts**: are contributions within the current IRS limits, and is the match fully captured? **Life**: have income, family, health or goals changed? When rebalancing, Jordan first directs new contributions toward the underweight slice, which avoids selling and, in taxable accounts, avoids triggering taxes. Selling to rebalance is used only when drift is large. The review ends with a short written note of what changed and the date of the next review.'},
      {table: {head: ['Review item', 'Question'], rows: [['Progress', 'On track for each goal?'], ['Allocation', 'Within the ranges?'], ['Costs', 'Still low?'], ['Accounts', 'Within limits; match captured?'], ['Life changes', 'Anything new to plan for?']]}}
    ]},
    {h: 'When targets should change', blocks: [
      {p: 'Targets should change because **your life** changes, not because markets did. A new job, a raise, marriage, children, a health issue or a nearer goal date are good reasons to revisit the plan. A market rally or crash is not, by itself. As retirement approaches, many plans shift gradually toward bonds, which is what target-date funds do automatically. In a fictional review, Jordan’s shares have drifted to 86% against an 80% target and a range of 75–85%, so the next few months of contributions go to bonds until the mix is back inside the range. Practice by writing a review note for Jordan after a year with a pay rise and a strong share market.'},
      chk('Target 80% shares, range 75–85%. Shares are now 86%. How many points above the range is that?', '1 point', ['6 points', '11 points', '86 points'], ['That measures from the target, not the range.', 'That measures from the bottom of the range.', 'That uses the current weight alone.'], 'Subtract the top of the range: 86 − 85 = 1 point outside, so rebalancing is due.')
    ]}
  ],
  terms: [['Plan review', 'A scheduled check of progress, allocation and costs.'], ['Rebalancing with cash flows', 'Using new money to fix drift without selling.'], ['Life event', 'A change such as a new job or family member.']],
  recap: ['Review progress, allocation, costs, accounts, life.', 'Rebalance with new money first.', 'Change targets for life events, not markets.'],
  sources: [SRC.guide, SRC.k401],
  quiz: [
    q('F', 'concept', 'What is a good reason to change your target allocation?', 'A major life change', ['A strong month for shares', 'A frightening headline', 'A friend’s new strategy'], 'Plans adapt to your life, not to market noise.'),
    q('F', 'concept', 'What is the first way to rebalance in Jordan’s plan?', 'Direct new money to the underweight slice', ['Sell everything and start again from scratch in cash', 'Stop all contributions for a year', 'Move all money into cash'], 'Using new contributions avoids selling and possible taxes.'),
    c('A', 'Bonds are 15% of a $40,000 portfolio with a 20% target. How many dollars short is that?', 'share', [40000, 5], 'usd', [6000, 8000, 200], ok => `The gap is 5 points: 40,000 × 0.05 = ${ok} to add to bonds.`),
    c('A', 'Jordan contributes $500 a month. How many months to add $2,000 to bonds?', 'ratio', [2000, 500], 'num1', [40, 0.25, 2.5], ok => `Divide the amount needed by monthly saving: 2,000 ÷ 500 = ${ok} months.`),
    q('A', 'scenario', 'Jordan gets a raise. What should the review consider?', 'Raising contributions toward goals', ['Spending all of it on upgrades', 'Lowering the emergency fund', 'Cancelling the 401(k) match'], 'A raise is a chance to save more without hurting today’s budget.'),
    q('A', 'scenario', 'Shares had a great year and are just inside their range. What fits?', 'No action needed beyond noting it', ['Sell all shares to lock in gains before they fade', 'Raise the share target to match', 'Buy more shares to chase the rise'], 'Within the range, the plan says to leave it alone.'),
    q('N', 'reasoning', 'Why rebalance with new money before selling?', 'It avoids selling costs and taxes', ['Selling is banned in retirement plans', 'New money earns higher returns', 'It stops prices from moving'], 'Directing contributions fixes drift with fewer side effects.'),
    q('N', 'reasoning', 'Why do many plans shift toward bonds near retirement?', 'There is less time to recover from falls', ['Bonds always beat shares later in life, without fail', 'Shares are banned after age 60', 'Retirees can’t own any shares'], 'A shorter horizon lowers the risk a portfolio can absorb.')
  ]
},
{
  title: 'Your Investment Policy Statement', level: 'Applied', minutes: 6,
  objectives: ['Write a one-page investment policy statement.', 'Include goals, allocation, rules and reviews.', 'Plan your next learning steps.'],
  intro: 'The final lesson turns everything into a single page: an investment policy statement. It is the document you return to whenever markets, headlines or emotions tempt you to change course.',
  sections: [
    {h: 'The one-page policy', blocks: [
      {p: 'An **investment policy statement (IPS)** is a short written plan. Jordan’s includes: **goals** with amounts and dates; **foundations**, the emergency fund target and debt rules; **allocation** with targets and ranges; **investments**, the specific low-cost funds for each slice; **accounts**, where each goal’s money lives and planned contributions within current limits; **risk rules**, from the stress test, such as “keep contributing in downturns”; **review** dates and rebalancing rules; and **when to seek help**, such as for complex taxes or major life events. Signing and dating it, and rereading it before any big decision, turns good intentions into a habit. Professional investors use the same tool for the same reason.'},
      {table: {head: ['IPS section', 'Jordan (fictional)'], rows: [['Goals', 'Home $30,000 in 5 yrs; retirement in 37 yrs'], ['Foundations', '3–6 months fund; no card debt'], ['Allocation', '80/20 shares/bonds; ranges 75–85%'], ['Investments', 'Three broad index funds'], ['Accounts', '401(k) to match, Roth IRA, savings for home'], ['Risk rules', 'Keep contributing; rebalance in falls'], ['Review', 'Every January and after life events']]}}
    ]},
    {h: 'After TradeQuest', blocks: [
      {p: 'Finishing the course is a beginning. Keep learning from reliable sources such as Investor.gov, FINRA, the CFPB and IRS guidance, which earlier units cited. Be sceptical of anyone promising guaranteed returns or secret strategies. If you work with a professional, ask how they are paid and whether they act as a **fiduciary**, legally required to put your interests first. Revisit your own plan at least once a year. And remember the course’s simplest lesson: spend less than you earn, keep a safety cushion, invest regularly in diversified low-cost funds, and stay the course. Practice by writing your own one-page policy statement, adapted from Jordan’s, and setting a date to review it next year.'},
      chk('Jordan’s IPS has 8 sections and Jordan has drafted 6. What share is drafted?', '75%', ['60%', '25%', '133%'], ['That is a guess, not 6 ÷ 8.', 'That is the share still to write.', 'That divides 8 by 6 instead.'], 'Divide drafted sections by the total: 6 ÷ 8 = 75% of the policy statement is done.')
    ]}
  ],
  terms: [['Investment policy statement', 'A one-page written plan for investing.'], ['Fiduciary', 'An adviser legally required to put your interests first.'], ['Lifelong learning', 'Continuing to build knowledge after the course.']],
  recap: ['Write a one-page IPS and sign it.', 'Reread it before big decisions.', 'Keep learning from reliable sources.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'In the capstone, what is an investment policy statement?', 'A short written plan for investing', ['A tax form filed with the IRS', 'A broker’s list of hot shares to buy this year', 'A contract to buy a fund'], 'An IPS records goals, allocation, rules and reviews.'),
    q('F', 'concept', 'What does it mean for an adviser to act as a fiduciary?', 'They must put your interests first', ['They guarantee your returns', 'They work for the government', 'They charge no fees at all'], 'Fiduciaries have a legal duty to act in your best interest.'),
    c('A', 'Jordan saves $750 a month all year. What is the yearly total?', 'product', [750, 12], 'usd', [7500, 750, 12000], ok => `Multiply monthly saving by 12: 750 × 12 = ${ok}.`),
    c('A', '$750 a month is $9,000 a year. What share of a $60,000 salary is that?', 'pctOf', [9000, 60000], 'pct1', [9, 6.7, 1.5], ok => `Divide yearly saving by salary: 9,000 ÷ 60,000 = ${ok}.`),
    q('A', 'scenario', 'A frightening headline tempts Jordan to sell everything. What does the IPS suggest?', 'Reread the plan and follow its rules', ['Sell first and read the plan later', 'Rewrite the plan to match the headline', 'Ask social media what to do'], 'The IPS exists for exactly these moments.'),
    q('A', 'scenario', 'An adviser offers help but won’t explain how they are paid. What fits?', 'Ask directly and check if they are a fiduciary', ['Accept since payment details never matter for advice at all', 'Pay whatever they ask upfront', 'Move all money to them at once'], 'How an adviser is paid can affect their recommendations.'),
    q('N', 'reasoning', 'Why sign and date an investment policy statement?', 'It makes the plan a firm commitment', ['Signatures raise investment returns', 'The IRS requires a signed copy', 'Unsigned plans are illegal'], 'A signed plan is easier to stick with under pressure.'),
    q('N', 'reasoning', 'Why is “stay the course” such an important lesson?', 'Most damage comes from abandoning plans', ['Markets never fall for long', 'Staying put guarantees profits in every single year', 'Plans never need any changes'], 'Selling in panics locks in losses and misses recoveries.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which habits does the course stress most for investors?', 'Diversify, keep costs low, stay the course', ['Trade often and follow the news closely every day', 'Pick a few hot shares each year', 'Avoid investing until markets are calm'], 'These controllable habits drive long-term results.'),
  x(1, 'N', 'reasoning', 'Why should a plan cope with many outcomes rather than one forecast?', 'No one can reliably predict markets', ['Forecasts are always accurate', 'Markets follow a fixed pattern', 'One outcome is guaranteed by law'], 'Robust plans don’t depend on being right about the future.'),
  xc(2, 'A', 'A $36,000 goal is due in 6 years. Ignoring interest, how much per month is needed?', 'ratio', [36000, 72], 'usd', [6000, 600, 300], ok => `Divide by the number of months: 36,000 ÷ 72 = ${ok}.`),
  x(2, 'F', 'concept', 'Where does money for a goal two years away mostly belong?', 'Safer assets such as insured savings', ['Stock-heavy funds for the fastest possible growth', 'Options for faster gains', 'A single high-growth share'], 'Short horizons can’t wait out a sharp fall.'),
  x(3, 'F', 'concept', 'Which step usually comes before investing more for long-term goals?', 'Paying off high-interest debt', ['Buying individual shares', 'Opening a futures account', 'Investing in a private fund'], 'Clearing costly debt is a guaranteed high return.'),
  xc(3, 'A', 'An employer matches 50% up to 6% of a $70,000 salary. What is the most it adds?', 'share', [70000, 3], 'usd', [4200, 3500, 1050], ok => `6% of salary is $4,200; half of that is matched: ${ok}.`),
  xc(4, 'A', 'Shares are 75% of a plan and 20% of shares are international. What share of the total is international?', 'product', [75, 0.2], 'pct1', [20, 55, 60], ok => `Multiply the shares: 75 × 0.20 = ${ok} of the plan.`),
  x(4, 'N', 'reasoning', 'Why is the best allocation one you will actually hold?', 'Selling in panics locks in losses', ['Holding on guarantees that you will never see losses', 'Allocations never change value', 'Riskier is always better in time'], 'A plan only works if you stick with it through falls.'),
  x(5, 'F', 'concept', 'What should mainly guide fund choices for the core?', 'Breadth, low cost and a clear index', ['Last year’s top return', 'The most complex strategy', 'The longest fund name'], 'Broad, cheap, clear funds do the heavy lifting.'),
  xc(5, 'A', '$25,000 sits in a fund charging 0.8% versus one charging 0.05%. What is the yearly fee gap?', 'diff', [200, 12.5], 'usd2', [200, 12.5, 212.5], ok => `Fees are $200 and $12.50, so the gap is 200 − 12.50 = ${ok}.`),
  x(6, 'A', 'scenario', 'A saver plans $8,000 for a 2026 IRA. What is the problem?', 'It exceeds the $7,500 limit', ['IRAs have no yearly limit on contributions at all', 'The limit is only $2,000', 'IRAs only accept bonds'], 'The 2026 IRA contribution limit is $7,500.'),
  xc(6, 'A', 'A saver puts $18,000 into a 401(k) in 2026. How much room is left under $24,500?', 'diff', [24500, 18000], 'usd', [18000, 42500, 7500], ok => `Subtract contributions from the limit: 24,500 − 18,000 = ${ok}.`),
  xc(7, 'A', 'A portfolio is 60% shares and 40% bonds. Shares fall 40% and bonds 5%. What is the overall fall?', 'weighted', [[[60, 40], [40, 5]]], 'pct1', [45, 40, 22.5], ok => `Weight each fall: 0.6 × 40 + 0.4 × 5 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why does an emergency fund strengthen an investment plan in a crisis?', 'It avoids forced selling at low prices', ['It earns more than shares over the long run', 'It stops markets from falling', 'It replaces the need for bonds'], 'Cash for emergencies protects long-term holdings.'),
  x(8, 'F', 'concept', 'What can a TradeQuest practice portfolio best teach?', 'Habits and rule-following', ['Tomorrow’s real share prices', 'Guaranteed real-world returns', 'How to trade real options'], 'Simulated prices teach behaviour, not forecasts.'),
  xc(8, 'A', 'A $15,000 practice portfolio caps holdings at 10%. What is the most in one company?', 'share', [15000, 10], 'usd', [150, 13500, 15000], ok => `Take 10% of the portfolio: 15,000 × 0.10 = ${ok}.`),
  x(9, 'F', 'concept', 'What is a good reason to change a plan’s targets?', 'A change in your life or goals', ['A big one-day market move', 'A new hot fund in the news', 'A friend’s recent profit'], 'Targets follow your circumstances, not market noise.'),
  xc(9, 'A', 'Shares are 88% with a 75–85% range. How many points over the top of the range?', 'diff', [88, 85], 'num1', [13, 8, 88], ok => `Subtract the top of the range: 88 − 85 = ${ok} points.`),
  xc(10, 'A', 'A saver puts aside $600 a month on a $48,000 salary. What share of salary is saved?', 'pctOf', [7200, 48000], 'pct1', [1.3, 6, 12.5], ok => `Yearly saving is 600 × 12 = 7,200; 7,200 ÷ 48,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why reread your investment policy statement before big decisions?', 'It anchors choices to your plan', ['It guarantees better returns than any other method', 'Brokers require it each trade', 'It predicts market moves'], 'The IPS keeps decisions consistent with goals made calmly.')
];

module.exports = {unit: 79, tier: 'compact', status: 'complete', title: 'The TradeQuest Investment Capstone', lessons, exam, sources: SRC};
