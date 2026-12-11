/* Unit 60: Building a Long-Term Portfolio (compact tier, plain-language standard). Portfolio block (51–60), capstone.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Asset allocation depends on time horizon and risk tolerance; diversify within and across asset categories;
     rebalance to the chosen mix (SEC, Beginners’ Guide to Asset Allocation; Investor.gov, Asset Allocation).
   - Index funds track a market index and typically have lower costs than actively managed funds (Investor.gov,
     Investor Bulletin: Index Funds); fees and expenses reduce returns over time (Investor.gov, Mutual Fund and ETF
     Fees and Expenses).
   - 2026 IRA contribution limit $7,500 across all traditional and Roth IRAs; 2026 401(k) elective deferral limit
     $24,500 (IRS, IR-2025-111; IRS, IRA contribution limits; IRS, Traditional and Roth IRAs). Catch-up amounts are
     not taught here.
   - Compound growth (Investor.gov, Compound Interest).
   Return rates such as 7% are fictional examples, not forecasts. Target mixes are examples, not advice. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'alloc', 'indexFunds', 'fundFees', 'irs2026', 'iras', 'compound');

const lessons = [
{
  title: 'Starting From Your Goals', level: 'Foundational', minutes: 5,
  objectives: ['Link each portfolio to a goal.', 'Set a time horizon and target amount.', 'Calculate a simple saving need.'],
  intro: 'A long-term portfolio is not a collection of good ideas. It is a tool for reaching specific goals. Before choosing any investment, write down what the money is for, when you’ll need it and roughly how much.',
  sections: [
    {h: 'Goals first', blocks: [
      {p: 'Each goal has three parts: a **purpose**, such as retirement or a home deposit; a **time horizon**, the years until you need the money; and a **target amount**. The SEC’s beginners’ guide stresses that time horizon and risk tolerance shape the right asset mix. A goal thirty years away can ride out many market falls, so it can hold more shares. A goal three years away cannot, so it needs steadier assets. Many people have several goals at once and keep a separate plan, or even a separate account, for each. This unit builds a complete long-term plan, pulling together everything from Units 51 to 59.'},
      {table: {head: ['Goal', 'Horizon', 'Target', 'Risk it can take'], rows: [['Emergency fund', 'Any time', '3–6 months of costs', 'Very little'], ['Home deposit', '4 years', '$30,000', 'Low to moderate'], ['Retirement', '35 years', 'Large', 'Higher']]}}
    ]},
    {h: 'A rough saving need', blocks: [
      {p: 'You don’t need perfect numbers to start. A rough target turns a vague wish into a plan you can track. For a short goal, you can divide the target by the number of months: $12,000 in four years is $250 a month before any growth. For long goals, compound growth does much of the work, which is why starting early matters so much. Later lessons use simple growth examples to show this. Write each goal on one line in your journal: what, when, how much and how much you can put in each month. Revisit these lines at least once a year, because goals change as life does.'},
      chk('You want $12,000 in four years. Ignoring growth, how much is that a month?', '$250', ['$3,000', '$1,000', '$300'], ['That is the amount needed per year, not per month.', 'That divides by 12 months only, ignoring the four years.', 'That uses 40 months instead of 48.'], 'Four years is 48 months: 12,000 ÷ 48 = $250 a month.')
    ]}
  ],
  terms: [['Time horizon', 'The years until you need the money.'], ['Target amount', 'How much a goal needs.'], ['Risk tolerance', 'How much loss you can accept, in money and in feelings.']],
  recap: ['Every portfolio serves a goal.', 'Horizon and risk tolerance shape the mix.', 'Rough numbers are enough to start.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which three parts describe a financial goal in this lesson?', 'Purpose, horizon and target', ['Ticker, price and volume', 'Broker, fees and account type', 'Sector, country and currency'], 'A goal needs what it is for, when you need it and how much.'),
    q('F', 'concept', 'Which goal can usually take the most risk?', 'Retirement in 35 years', ['A home deposit in 4 years', 'An emergency fund', 'Next month’s rent and bills'], 'A long horizon gives time to recover from market falls.'),
    c('A', 'You need $9,000 in three years. Ignoring growth, what is that a month?', 'perMonth', [9000, 36], 'usd', [3000, 750, 900], ok => `Three years is 36 months: 9,000 ÷ 36 = ${ok} a month.`),
    c('A', 'You save $400 a month for five years, ignoring growth. How much is that?', 'target', [400, 60], 'usd', [2000, 4800, 20000], ok => `Five years is 60 months: 400 × 60 = ${ok}.`),
    q('A', 'scenario', 'You need a home deposit in two years. Where should most of that money sit?', 'Steady, low-risk savings', ['A single fast-growing share fund', 'A mostly-share portfolio for growth', 'Whatever has risen most this year'], 'A short horizon can’t ride out a long share-market fall.'),
    q('A', 'scenario', 'You have a 3-year goal and a 30-year goal. What fits best?', 'Separate plans with different mixes', ['One mix that suits both goals equally', 'Put everything in the 30-year mix', 'Put everything in cash until later'], 'Different horizons need different amounts of risk.'),
    q('N', 'reasoning', 'Why choose goals before choosing investments?', 'The goal decides how much risk fits', ['Investments decide what goals are possible', 'Goals don’t affect investment choices', 'Brokers set your goals for you'], 'Horizon and purpose tell you how much volatility the money can bear.'),
    q('N', 'reasoning', 'Why review your goals at least once a year?', 'Life changes can move horizons and targets', ['Goals must change every single year', 'Markets reset all goals each January', 'Goals stay fixed, so this is mostly for taxes'], 'A new job, family or home can change when and how much you need.')
  ]
},
{
  title: 'Choosing a Target Mix', level: 'Foundational', minutes: 5,
  objectives: ['Match a mix to horizon and risk tolerance.', 'Estimate a worst-case fall.', 'Calculate the dollar amounts of a mix.'],
  intro: 'Your target mix, the split between shares, bonds and cash, is the biggest single decision in a long-term plan. It sets most of your risk and most of your expected return, so it deserves careful thought.',
  sections: [
    {h: 'Matching the mix to you', blocks: [
      {p: 'Units 52 and 53 showed that more shares usually mean more growth over long periods and bigger falls along the way. Your mix should reflect both your time horizon and how you’d react to a big drop. A useful test is to imagine a bad year where shares fall 40% and bonds stay flat. With 80% in shares, the whole portfolio would fall about 32%. With 50% in shares, it would fall about 20%. Ask which fall you could live through without selling. If the honest answer is the smaller one, choose the more cautious mix, even if it means slower growth. A mix you abandon in a crash does more harm than a cautious one you keep.'},
      {table: {head: ['Mix (shares/bonds)', 'Fall if shares drop 40%', 'Suits'], rows: [['80/20', 'About 32%', 'Long horizon, high tolerance'], ['60/40', 'About 24%', 'Long horizon, moderate tolerance'], ['40/60', 'About 16%', 'Shorter horizon or low tolerance']]}}
    ]},
    {h: 'Turning it into dollars', blocks: [
      {p: 'Once you choose a mix, convert it into dollar amounts so you know what to buy. A $20,000 portfolio at 70/30 means $14,000 in shares and $6,000 in bonds. Some people add a small cash slice for flexibility, as Unit 59 described. Others use a single target-date or balanced fund that holds a set mix for them and changes it over time. Either way, write the mix in your plan with a short reason, such as “70/30 because my horizon is 25 years and I could live with a 28% fall”. That reason will help you hold steady when markets test your nerve.'},
      chk('In a bad year shares fall 40% and bonds are flat. About how far does a 70/30 mix fall?', '28%', ['40%', '30%', '12%'], ['That is the fall in shares alone, not the whole mix.', 'That is the bond weight, not the fall.', 'That is the bond weight times 40%, not the share weight.'], 'Shares are 70% of the total: 0.70 × 40% = 28%.')
    ]}
  ],
  terms: [['Target mix', 'The planned split between shares, bonds and cash.'], ['Stress test', 'Imagining a bad year to check your reaction.'], ['Balanced fund', 'A fund that holds a set mix of shares and bonds.']],
  recap: ['The mix sets most of your risk and return.', 'Test it with an imagined bad year.', 'Write the mix and its reason in your plan.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which single choice sets most of a portfolio’s risk?', 'The target mix', ['The broker you pick', 'The day you buy', 'The number of trades'], 'The split between shares, bonds and cash drives most of the swings.'),
    q('F', 'concept', 'What does a stress test ask you to imagine?', 'A bad year and your reaction', ['The best possible year', 'A list of hot shares', 'Next month’s prices'], 'Imagining a big fall shows whether you could hold your mix.'),
    c('A', 'Shares fall 30% and bonds are flat. How far does an 80/20 mix fall?', 'product', [0.8, 30], 'num1', [30, 6, 50], ok => `Shares are 80% of the total: 0.80 × 30% = ${ok}%.`),
    c('A', 'A $30,000 portfolio uses a 60/40 mix. How much goes into shares?', 'share', [30000, 60], 'usd', [12000, 60, 20000], ok => `Take 60% of $30,000: 30,000 × 0.60 = ${ok}.`),
    q('A', 'scenario', 'You think you could handle a 20% fall, but not 30%. Shares might fall 40%. Which mix fits?', 'About 50% shares', ['About 90% shares for growth', 'About 80% shares, as most do', '100% shares with a stop order'], 'At 50% shares, a 40% fall means about 20% overall.'),
    q('A', 'scenario', 'You picked 90/10 but sold everything in the last crash. What does this suggest?', 'A more cautious mix may suit you', ['You should raise shares to 100% to recover faster', 'Mixes don’t matter in a crash', 'You should time the next crash'], 'A mix you abandon does more harm than a cautious one you keep.'),
    q('N', 'reasoning', 'Why can a cautious mix beat a bold one in practice?', 'You’re more likely to stick with it', ['Cautious mixes always earn more', 'Bonds always beat shares over twenty years', 'Bold mixes are not allowed'], 'Selling a bold mix in a crash locks in losses a cautious mix avoids.'),
    q('N', 'reasoning', 'Why write a short reason next to your mix?', 'It helps you hold steady in a fall', ['It raises the expected return', 'Brokers need it to open accounts', 'It stops prices from falling'], 'Remembering why you chose a mix makes it easier to keep.')
  ]
},
{
  title: 'Building the Core', level: 'Applied', minutes: 5,
  objectives: ['Explain a core-and-satellite structure.', 'Choose broad, low-cost funds for the core.', 'Calculate core and satellite amounts.'],
  intro: 'Many long-term investors build their portfolio around a core of broad, low-cost funds and keep any individual ideas in a small satellite. This keeps most of the money diversified while leaving room to learn.',
  sections: [
    {h: 'The core', blocks: [
      {p: 'The **core** holds most of the portfolio, often 80% to 100%, in broad funds. Investor.gov explains that index funds aim to track a market index and generally have lower costs than actively managed funds. A simple core might be one total-market share index fund and one broad bond index fund, split to match your target mix. Some people add an international share fund for wider diversification, which Unit 75 covers. The core’s job is to capture the market’s return cheaply and reliably. It doesn’t need to be exciting. In fact, a core you rarely think about is often a sign that it is working.'},
      {table: {head: ['Part', 'Typical share', 'Contents', 'Role'], rows: [['Core', '80–100%', 'Broad index funds', 'Capture market returns cheaply'], ['Satellite', '0–20%', 'Single shares or sector funds', 'Room to learn and explore'], ['Cash', 'Small', 'Savings or money market', 'Flexibility']]}}
    ]},
    {h: 'The satellite', blocks: [
      {p: 'The **satellite** is optional. It can hold individual shares or narrower funds that interest you, as long as each idea stays within a position cap, as Unit 55 described. Keeping it small means a failed idea can’t sink the plan. Some investors skip the satellite entirely and are perfectly well served by the core alone. If you do keep one, track its results separately. After a few years, compare them honestly with the core. Many people find that their satellite ideas didn’t beat the index, which is useful information about how much time and money to give them.'},
      chk('A $40,000 portfolio has a 15% satellite. How much is in the core?', '$34,000', ['$6,000', '$25,000', '$40,000'], ['That is the satellite, not the core.', 'That uses a 37.5% satellite.', 'That leaves nothing for the satellite.'], 'The core is 85% of $40,000: 40,000 × 0.85 = $34,000.')
    ]}
  ],
  terms: [['Core', 'The main, broad, low-cost part of a portfolio.'], ['Satellite', 'A small part for individual ideas.'], ['Total-market fund', 'An index fund holding most listed companies.']],
  recap: ['Most money sits in a broad, cheap core.', 'A small satellite gives room to learn.', 'Track the satellite against the core.'],
  sources: [SRC.indexFunds, SRC.guide],
  quiz: [
    q('F', 'concept', 'What usually fills the core of a long-term portfolio?', 'Broad, low-cost index funds', ['A handful of exciting single shares', 'Mostly sector funds and themes', 'Cash in a checking account'], 'Broad index funds capture market returns cheaply and reliably.'),
    q('F', 'concept', 'Why keep the satellite small?', 'A failed idea can’t sink the plan', ['Satellites always earn the most', 'Small satellites always earn the highest returns', 'Brokers limit satellite sizes'], 'A small satellite limits the damage from any one idea going wrong.'),
    c('A', 'A $60,000 portfolio has a 10% satellite. How much is in the satellite?', 'share', [60000, 10], 'usd', [54000, 600, 10000], ok => `Take 10% of $60,000: 60,000 × 0.10 = ${ok}.`),
    c('A', 'A $25,000 core is split 70/30 between share and bond funds. How much is in bonds?', 'share', [25000, 30], 'usd', [17500, 3000, 2500], ok => `Take 30% of $25,000: 25,000 × 0.30 = ${ok}.`),
    q('A', 'scenario', 'After five years, your satellite trailed the core by 3 points a year. What fits?', 'Consider shrinking it or using the core', ['Make the satellite much bigger', 'Make it bigger, since five years is too short', 'Move the core into satellite ideas'], 'Honest tracking shows whether the satellite is worth the time and risk.'),
    q('A', 'scenario', 'You want a simple plan with no single shares at all. Is that a problem?', 'No; a core-only plan works well', ['Yes; you must hold single shares', 'Yes; index funds need a satellite', 'No; but you must trade it weekly'], 'Many investors are well served by broad funds alone.'),
    q('N', 'reasoning', 'Why can a boring core be a good sign?', 'It is quietly capturing market returns', ['Boring funds always beat exciting ones', 'It means the market has stopped moving', 'It means you can stop saving'], 'A core that needs little attention is doing its job.'),
    q('N', 'reasoning', 'Why track the satellite separately from the core?', 'To see if your ideas really add value', ['Satellites are taxed separately', 'The core can’t be measured', 'Brokers require separate tracking'], 'Comparing results shows whether picking is worth the effort.')
  ]
},
{
  title: 'Keeping Costs Low', level: 'Applied', minutes: 5,
  objectives: ['Explain how fees compound.', 'Compare funds by expense ratio.', 'Calculate a yearly fee.'],
  intro: 'Fees look tiny as percentages, but they are taken every year from your whole balance. Over decades, the difference between a cheap fund and an expensive one can add up to a large sum of money.',
  sections: [
    {h: 'How fees compound', blocks: [
      {p: 'Investor.gov’s bulletin on fund fees shows that even small differences in costs can make a big difference over time. A fund’s **expense ratio** is the yearly cost as a percentage of your balance. On $50,000, a 1% expense ratio costs $500 a year; a 0.1% ratio costs $50. Because the fee comes out of your balance, it also reduces the growth on that money in every later year. Over thirty years the gap can reach many thousands of dollars. Costs are one of the few things in investing you can control, which makes them worth checking carefully.'},
      {table: {head: ['Balance', 'Expense ratio', 'Yearly cost'], rows: [['$50,000', '1.00%', '$500'], ['$50,000', '0.50%', '$250'], ['$50,000', '0.10%', '$50']]}}
    ]},
    {h: 'Other costs', blocks: [
      {p: 'Expense ratios aren’t the only costs. Some funds charge **sales loads**, a fee when you buy or sell. Some accounts have yearly account fees. Trading often adds spreads and commissions, as Unit 58 showed. Advice can cost a percentage of your balance each year too. None of these is always wrong; good advice can be worth paying for. The point is to know what you pay and what you get. A simple habit is to list every cost in your plan once a year, in dollars as well as percentages. Seeing the dollar figure makes the trade-off much clearer.'},
      chk('You hold $80,000 in a fund with a 0.75% expense ratio. What is the yearly cost?', '$600', ['$60', '$750', '$6,000'], ['That uses 0.075%, a tenth of the real rate.', 'That uses $100,000 instead of $80,000.', 'That uses 7.5%, ten times the real rate.'], 'Take 0.75% of $80,000: 80,000 × 0.0075 = $600 a year.')
    ]}
  ],
  terms: [['Expense ratio', 'A fund’s yearly cost as a percentage of your balance.'], ['Sales load', 'A fee charged when buying or selling some funds.'], ['Account fee', 'A yearly charge for holding an account.']],
  recap: ['Fees come out every year and compound.', 'Compare expense ratios in dollars too.', 'List every cost in your plan once a year.'],
  sources: [SRC.fundFees, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'What does a fund’s expense ratio measure?', 'Its yearly cost as a percentage', ['Its past return compared to an index', 'How risky its holdings have been', 'The number of shares it owns'], 'The expense ratio is the yearly cost taken from your balance.'),
    q('F', 'concept', 'Why do fees matter more over long periods?', 'They reduce growth every later year', ['They only apply in the first year', 'They shrink as balances grow', 'They are refunded after ten years'], 'Money lost to fees can’t compound, so the gap widens over time.'),
    c('A', 'You hold $40,000 in a fund charging 0.20% a year. What is the yearly cost?', 'feeCost', [40000, 0.2], 'usd', [8000, 800, 20], ok => `Take 0.20% of $40,000: 40,000 × 0.002 = ${ok}.`),
    c('A', 'Fund A charges 0.90% and Fund B 0.10% on $60,000. What is the yearly difference?', 'feeCost', [60000, 0.8], 'usd', [540, 60, 4800], ok => `The gap is 0.80% of $60,000: 60,000 × 0.008 = ${ok}.`),
    c('A', '$10,000 grows 7% a year for 30 years. What is it worth?', 'fv', [10000, 0.07, 30], 'usd', [31000, 21000, 57435], ok => `Compound 7% for 30 years: 10,000 × 1.07^30 ≈ ${ok}.`),
    q('A', 'scenario', 'Two index funds track the same index; one costs 0.05%, the other 0.60%. What fits?', 'Prefer the cheaper one, other things equal', ['Prefer the dearer one; it must be better', 'Split evenly so costs average out', 'Costs don’t matter for index funds'], 'Funds tracking the same index give similar results, so cost decides.'),
    q('N', 'reasoning', 'Why list costs in dollars, not just percentages?', 'Dollars make the trade-off easier to judge', ['Percentages are not allowed on statements', 'Percentages hide fees that dollars would show', 'Brokers only report percentages'], 'A $500 yearly fee feels more real than “1%”.'),
    q('N', 'reasoning', 'Why can paying for advice still make sense?', 'Good advice can be worth its cost', ['Advice is always free in practice', 'Advisers guarantee higher returns', 'Advice removes all investment risk'], 'The question is what you pay and what you get, not cost alone.')
  ]
},
{
  title: 'Investing Regularly', level: 'Applied', minutes: 5,
  objectives: ['Explain dollar-cost averaging.', 'See how regular saving builds wealth.', 'Calculate growth from monthly investing.'],
  intro: 'For most people, a long-term portfolio is built a little at a time from each paycheck. Investing a fixed amount on a regular schedule builds the habit, removes timing decisions and lets compounding do the heavy lifting.',
  sections: [
    {h: 'Dollar-cost averaging', blocks: [
      {p: 'Investing a fixed amount at regular intervals, such as $300 every month, is called **dollar-cost averaging**. When prices are high, your $300 buys fewer units; when prices are low, it buys more. This takes away the pressure to pick the “right” moment. It doesn’t guarantee a profit or protect against loss in a falling market, as Unit 1 explained. Its main strength is behavioural: it turns investing into an automatic habit that keeps going through good and bad markets. Many workplace plans do this automatically by taking contributions from each paycheck.'},
      {table: {head: ['Month', 'Amount', 'Price per unit', 'Units bought'], rows: [['1', '$300', '$30', '10'], ['2', '$300', '$20', '15'], ['3', '$300', '$25', '12'], ['Total', '$900', '—', '37']]}}
    ]},
    {h: 'The power of time', blocks: [
      {p: 'Regular saving and compounding work together. If you invest $300 a month for 30 years and earn a fictional 7% a year, the total you put in is $108,000, but the balance could be far larger because the growth earns growth. Starting ten years later with the same monthly amount leaves much less time for compounding, so the final figure is much smaller, not just a third smaller. Raising your monthly amount when your income rises speeds things up too. The numbers are examples, not forecasts; real returns vary from year to year and can be negative for long stretches.'},
      chk('In the table, you invested $900 and bought 37 units. What was the average cost per unit?', 'About $24.32', ['$25.00', '$30.00', '$20.00'], ['That is the simple average of the three prices, not your cost.', 'That is only the first month’s price.', 'That is only the lowest price.'], 'Divide $900 by 37 units, about $24.32; more units were bought when cheap.')
    ]}
  ],
  terms: [['Dollar-cost averaging', 'Investing a fixed amount at regular intervals.'], ['Contribution', 'Money you add to an investment account.'], ['Automatic investing', 'Contributions taken on a set schedule without action.']],
  recap: ['Fixed regular amounts remove timing pressure.', 'More units are bought when prices are low.', 'Time and steady saving power compounding.'],
  sources: [SRC.compound, SRC.guide],
  quiz: [
    q('F', 'concept', 'Investing $200 every month whatever the price is called what?', 'Dollar-cost averaging', ['Rebalancing the portfolio', 'Market timing with rules', 'Averaging down on losers'], 'A fixed amount at regular intervals is dollar-cost averaging.'),
    q('F', 'concept', 'What is the main strength of investing a fixed amount monthly?', 'It builds a steady, automatic habit', ['It guarantees a profit every year', 'It prevents losses in falling markets', 'It always beats investing a lump sum'], 'Its strength is behavioural; it doesn’t guarantee gains.'),
    c('A', 'You invest $250 a month for 20 years at a fictional 7%. About what is it worth?', 'fvSeries', [3000, 7, 20], 'usd', [60000, 102000, 300000], ok => `Yearly $3,000 at 7% for 20 years grows to about ${ok}.`),
    c('A', 'You invest $400 a month for 25 years. How much do you put in yourself?', 'target', [400, 300], 'usd', [10000, 4800, 400000], ok => `25 years is 300 months: 400 × 300 = ${ok}.`),
    c('A', '$300 buys units at $20. How many units is that?', 'ratio', [300, 20], 'num1', [6000, 320, 1.5], ok => `Divide the amount by the price: 300 ÷ 20 = ${ok} units.`),
    q('A', 'scenario', 'Prices fall for six months in a row. Your plan invests $300 monthly. What fits?', 'Keep investing; you buy more units', ['Stop until prices start rising again', 'Sell all the units you already own', 'Wait for the bottom, then invest it all'], 'Regular investing keeps buying, including when prices are low.'),
    q('N', 'reasoning', 'Why does starting ten years later shrink the result so much?', 'Growth has less time to earn growth', ['Later money earns a lower rate', 'Contributions are capped for late starters', 'Markets pay less to new investors'], 'Compounding needs time; the last years add the most.'),
    q('N', 'reasoning', 'Why can’t dollar-cost averaging prevent losses?', 'If prices keep falling, holdings still lose', ['It doubles your losses in falls', 'Buying more at low prices guarantees a later gain', 'It stops working after a year'], 'Spreading purchases helps with timing, not with long falls in value.')
  ]
},
{
  title: 'Using Tax-Advantaged Accounts', level: 'Applied', minutes: 5,
  objectives: ['Name the main tax-advantaged accounts.', 'State the 2026 contribution limits.', 'Calculate how much room is left in a year.'],
  intro: 'Where you hold investments can matter almost as much as what you hold. Tax-advantaged retirement accounts let money grow without yearly tax on gains, which can make a large difference over decades.',
  sections: [
    {h: 'The main accounts', blocks: [
      {p: 'Unit 9 introduced the main US retirement accounts. A **401(k)** is a workplace plan; many employers add matching money. An **IRA** is an individual account you open yourself. Both come in **traditional** versions, where contributions may lower your taxable income now and withdrawals are taxed later, and **Roth** versions, where you pay tax now and qualified withdrawals are tax-free later. For 2026, the IRS sets the 401(k) employee contribution limit at $24,500 and the IRA limit at $7,500 across all your traditional and Roth IRAs. Rules on income limits, deductions and early withdrawals apply, so check IRS guidance before choosing.'},
      {table: {head: ['Account', '2026 limit (under 50)', 'Key feature'], rows: [['401(k)', '$24,500', 'Workplace plan; employer may match'], ['IRA (traditional or Roth)', '$7,500 total', 'Opened by you at a broker'], ['Taxable account', 'No limit', 'Flexible; gains can be taxed yearly']]}}
    ]},
    {h: 'A common order', blocks: [
      {p: 'Many people follow a simple order. First, contribute enough to a 401(k) to get any full employer match, because a match is extra money you’d otherwise give up. Next, consider an IRA. Then, if you can save more, add more to the 401(k) or use a regular taxable account. This order is a common guideline, not a rule for everyone; fees, fund choices and your tax situation matter. Inside these accounts, rebalancing usually doesn’t trigger tax, as Unit 57 noted. Unit 70 covers investment taxes in more detail.'},
      chk('You have put $4,500 into IRAs this year. How much more can you add under the 2026 limit?', '$3,000', ['$7,500', '$12,000', '$20,000'], ['That is the full limit, ignoring what you already put in.', 'That adds your contributions to the limit.', 'That uses the 401(k) limit, not the IRA limit.'], 'The 2026 IRA limit is $7,500: 7,500 − 4,500 = $3,000 left.')
    ]}
  ],
  terms: [['401(k)', 'A workplace retirement plan.'], ['IRA', 'An individual retirement account you open yourself.'], ['Employer match', 'Money an employer adds when you contribute.']],
  recap: ['401(k)s and IRAs let money grow tax-advantaged.', '2026 limits: $24,500 (401(k)) and $7,500 (IRA).', 'A full employer match is usually first.'],
  sources: [SRC.irs2026, SRC.iras],
  quiz: [
    q('F', 'concept', 'You are 30. What is the most you can put into IRAs in 2026?', '$7,500', ['$24,500', '$6,500', '$75,000'], 'The IRS set the 2026 limit at $7,500 across all traditional and Roth IRAs.'),
    q('F', 'concept', 'In a Roth account, when is tax usually paid?', 'Before the money goes in', ['When qualified withdrawals are taken', 'Every year on any gains', 'Never, on any money at all'], 'Roth contributions are taxed now; qualified withdrawals later are tax-free.'),
    c('A', 'You have put $9,500 into your 401(k) this year. How much more fits the 2026 limit?', 'diff', [24500, 9500], 'usd', [34000, 9500, 24500], ok => `The 2026 limit is $24,500: 24,500 − 9,500 = ${ok}.`),
    c('A', 'Your employer matches 50% of up to 6% of a $50,000 salary. What is the most match?', 'share', [50000, 3], 'usd', [3000, 25000, 150], ok => `The match is half of 6%, or 3% of $50,000: ${ok}.`),
    q('A', 'scenario', 'Your employer matches up to 4% but you contribute 2%. What is a common next step?', 'Raise it to 4% to get the full match', ['Stop contributing, since 2% is enough', 'Move all savings into a taxable account', 'Wait until the match is raised'], 'Contributing below the match leaves the employer’s extra money unused.'),
    q('A', 'scenario', 'You have a traditional and a Roth IRA. How much can you add in 2026 in total?', '$7,500 across both', ['$7,500 in each one', '$24,500 across both', 'There is no combined limit'], 'The IRA limit applies across all your traditional and Roth IRAs.'),
    q('N', 'reasoning', 'Why does tax-advantaged growth matter over decades?', 'Untaxed gains keep compounding', ['Taxes are refunded at retirement', 'Gains are higher in these accounts', 'It removes investment risk'], 'Avoiding yearly tax lets more of the money keep growing.'),
    q('N', 'reasoning', 'Why is the account order only a guideline?', 'Fees, funds and tax situations differ', ['The IRS sets the order for you', 'All accounts are exactly the same', 'The IRS sets one order that everyone must follow'], 'The best order depends on your plan’s costs and your tax position.')
  ]
},
{
  title: 'Writing Your Investment Policy', level: 'Applied', minutes: 5,
  objectives: ['Describe an investment policy statement.', 'List its main sections.', 'Write rules you can follow.'],
  intro: 'Professional investors write down how they will manage money before they manage it. A personal investment policy statement does the same on one page, so your future self knows what to do when markets get loud.',
  sections: [
    {h: 'What goes in it', blocks: [
      {p: 'An **investment policy statement**, or IPS, is a short document that records your plan. It usually covers: your **goals** and time horizons; your **target mix** and the reason for it; the **funds or holdings** you’ll use for each part; your **contribution plan**, such as $400 a month; your **rebalancing rule**, for example once a year or when a weight moves five points; your **risk rules**, such as position caps; and what would make you **change the plan**, such as a new goal date. Keep it to a page. If it is too long to read in a crisis, it won’t help in one.'},
      {table: {head: ['Section', 'Example'], rows: [['Goal', 'Retirement in 30 years'], ['Target mix', '70% shares / 30% bonds'], ['Holdings', 'Total-market fund; bond index fund'], ['Contributions', '$400 a month, automatic'], ['Rebalancing', 'Each January, or at ±5 points'], ['Change triggers', 'New goal date or big life change']]}}
    ]},
    {h: 'Making it usable', blocks: [
      {p: 'An IPS works best when its rules are specific. “Rebalance sometimes” is hard to follow; “rebalance every January or when shares move five points from target” is easy. Include what you will not do, such as “no borrowing to invest” or “no single share above 5%”. Date it and sign it, even if only you will read it. Keep it where you’ll see it when you log in. When markets fall sharply, reread it before making any trade. If you still want to change it, wait until a calm scheduled review. Most of the IPS’s value comes from those stressful moments when it keeps you on course.'},
      chk('Which rule is most useful in an investment policy statement?', 'Rebalance each January or at ±5 points', ['Rebalance whenever it feels right', 'Buy what is popular this month', 'Change the mix after big moves'], ['A feeling is not a rule you can test or follow.', 'Following popularity invites herd behaviour.', 'Reacting to big moves is what an IPS is meant to stop.'], 'A specific rule tells you exactly when to act and when to wait.')
    ]}
  ],
  terms: [['Investment policy statement', 'A one-page written plan for your investments.'], ['Change trigger', 'An event that justifies changing the plan.'], ['Specific rule', 'A rule that says exactly when and what to do.']],
  recap: ['An IPS records your plan on one page.', 'Specific rules are easier to follow.', 'Reread it before trading in a crisis.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What does a personal investment policy statement record?', 'A short written plan for your investments', ['A broker’s list of available funds', 'A yearly tax form from the IRS', 'A fund’s official prospectus'], 'An IPS records goals, mix, holdings and rules in one place.'),
    q('F', 'concept', 'Why keep an IPS to about one page?', 'So you will actually read it in a crisis', ['Brokers reject longer statements', 'Longer plans earn lower returns', 'Laws limit plans to one page'], 'A short plan is usable when you are stressed.'),
    c('A', 'Your IPS says $350 a month. How much is that in a year?', 'perYear', [350, 12], 'usd', [362, 3500, 35000], ok => `Multiply by 12 months: 350 × 12 = ${ok}.`),
    c('A', 'Your IPS caps any share at 5% of $70,000. What is the most in one share?', 'share', [70000, 5], 'usd', [350, 5000, 14000], ok => `Take 5% of $70,000: 70,000 × 0.05 = ${ok}.`),
    q('A', 'scenario', 'Markets fall 25% and you want to change your mix today. What does a good IPS say?', 'Reread it and wait for a calm review', ['Change the mix at once, then write it', 'Throw the IPS away and start again', 'Follow what most people are doing'], 'An IPS exists for exactly these stressful moments.'),
    q('A', 'scenario', 'Your IPS says “invest when it feels right”. What is the problem?', 'It is too vague to follow under stress', ['It is too specific to be useful', 'Nothing; feelings are a reliable guide in markets', 'Nothing; feelings are reliable'], 'Vague rules leave the real decision to emotion, which is what a plan should prevent.'),
    q('N', 'reasoning', 'Why include what you will not do in an IPS?', 'Clear limits block tempting mistakes', ['Brokers need a list of banned trades', 'It raises your returns directly', 'It replaces the target mix'], 'Rules like “no borrowing to invest” stop risky urges in advance.'),
    q('N', 'reasoning', 'Why date and sign your own IPS?', 'It makes the commitment feel real', ['It is a legal contract with your broker', 'It is needed to open an IRA', 'It stops the plan going out of date'], 'A signed, dated plan is harder to ignore than a loose idea.')
  ]
},
{
  title: 'Staying the Course', level: 'Applied', minutes: 5,
  objectives: ['Explain why sticking to a plan matters.', 'Plan for market falls in advance.', 'Calculate the cost of missing a recovery.'],
  intro: 'The hardest part of long-term investing is usually not choosing funds. It is keeping to the plan through crashes, rallies and headlines for decades. This lesson collects the habits that help you stay the course.',
  sections: [
    {h: 'Falls will come', blocks: [
      {p: 'Over a long investing life, you should expect several large market falls. The SEC’s guide notes that investors who hold mostly shares must be ready for big swings. Expecting them makes them less frightening. Plan your response now: keep contributing, rebalance by your rule, and reread your IPS. Avoid checking your balance every day during a crash, since frequent checking can make losses feel larger. If you feel you must act, do something small that fits the plan, such as moving your next contribution to the underweight part, rather than something large and irreversible like selling everything.'},
      {table: {head: ['During a crash', 'Helpful', 'Harmful'], rows: [['Contributions', 'Keep them going', 'Stop them'], ['Portfolio', 'Rebalance by the rule', 'Sell everything'], ['Information', 'Reread your IPS', 'Watch prices hourly']]}}
    ]},
    {h: 'Missing the rebound', blocks: [
      {p: 'Selling in a fall is risky partly because recoveries often start suddenly, while news still looks bad. Someone who sells and waits for things to “feel safe” may miss the early part of the rebound, which can include some of the biggest gains. For example, if a portfolio falls from $100,000 to $70,000 and then recovers to $100,000, the investor who stayed in is back to even. The one who sold at $70,000 and bought back after a 20% rise has already missed $14,000 of the gain on their money. Staying invested through the plan removes the need to guess both when to get out and when to get back in.'},
      chk('You sell at $70,000. The market rises 20% before you buy back. How much gain did you miss?', '$14,000', ['$20,000', '$30,000', '$7,000'], ['That takes 20% of $100,000 instead of $70,000.', 'That is the full fall, not the missed rise.', 'That takes 10% of $70,000 instead of 20%.'], 'Take 20% of $70,000: 70,000 × 0.20 = $14,000 missed.')
    ]}
  ],
  terms: [['Staying the course', 'Sticking to your plan through ups and downs.'], ['Rebound', 'A rise in prices after a fall.'], ['Irreversible action', 'A step that can’t easily be undone.']],
  recap: ['Expect several big falls in a long life.', 'Plan your crash response in advance.', 'Selling risks missing the rebound.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Over decades of investing, what should you expect?', 'Several large market falls', ['No falls if you diversify well', 'Steady gains every single year', 'Exactly one crash per decade'], 'Large falls are a normal part of long-term share investing.'),
    q('F', 'concept', 'During a crash, which action usually fits a long-term plan?', 'Keep contributions going', ['Stop all contributions', 'Sell everything at once', 'Check prices every hour'], 'Regular contributions keep buying, including at lower prices.'),
    c('A', 'You sell at $50,000 and the market rises 25% before you buy back. How much gain did you miss?', 'share', [50000, 25], 'usd', [25000, 2500, 62500], ok => `Take 25% of $50,000: 50,000 × 0.25 = ${ok}.`),
    c('A', 'A portfolio falls from $80,000 to $60,000. What gain gets it back to $80,000?', 'pctChange', [60000, 80000], 'pct1', [25, 20000, 75], ok => `Divide the $20,000 needed by the $60,000 left: 20,000 ÷ 60,000 = ${ok}.`),
    q('A', 'scenario', 'In a crash you feel you must do something. What fits the plan?', 'Send the next contribution to the underweight part', ['Sell everything and wait for calm', 'Switch to the fund that fell least', 'Move all money into one share'], 'A small action within the plan eases the urge without big damage.'),
    q('A', 'scenario', 'A friend checks their balance every hour during a fall and feels worse. What helps?', 'Check less often and reread the plan', ['Check every minute to stay informed', 'Check more often so they can sell faster next time', 'Borrow money to buy the dip'], 'Frequent checking makes losses feel larger and invites rash moves.'),
    q('N', 'reasoning', 'Why is selling in a fall a double guess?', 'You must time both the exit and the return', ['Selling always loses twice the money', 'Selling twice in one year doubles your tax bill', 'Markets only rebound once'], 'To gain from selling, you must get both timing calls right.'),
    q('N', 'reasoning', 'Why do recoveries often catch sellers out?', 'They can start while news still looks bad', ['They only happen after good news', 'They are always slow and steady', 'They are announced in advance'], 'Waiting for things to feel safe can mean missing early gains.')
  ]
},
{
  title: 'The Yearly Review', level: 'Applied', minutes: 5,
  objectives: ['Run a simple yearly portfolio review.', 'Measure progress against goals.', 'Calculate a yearly return with contributions.'],
  intro: 'A long-term portfolio needs little attention day to day, but it does need a proper check-up once a year. A short, scheduled review keeps the plan up to date without inviting constant tinkering.',
  sections: [
    {h: 'The checklist', blocks: [
      {p: 'Pick a fixed date each year, such as your birthday or the first weekend of January. Then work through a short list. **Goals:** have any goals, dates or targets changed? **Mix:** how far has each part drifted from target, and does your rule say to rebalance? **Costs:** what did you pay in fees, in dollars? **Contributions:** can you raise your monthly amount, especially after a pay rise? **Accounts:** have you used your tax-advantaged room? **Risk rules:** did any holding break a cap? **Lessons:** what did you learn this year, and should any rule change? Write the answers in your journal with the date.'},
      {table: {head: ['Check', 'Question', 'Possible action'], rows: [['Goals', 'Anything changed?', 'Update the IPS'], ['Mix', 'Outside the band?', 'Rebalance'], ['Costs', 'What did I pay?', 'Switch to cheaper funds'], ['Saving', 'Can I add more?', 'Raise contributions']]}}
    ]},
    {h: 'Measuring progress', blocks: [
      {p: 'To see real progress, separate what you added from what the market added. If your balance went from $20,000 to $26,000 and you contributed $4,000 during the year, only $2,000 came from growth. That is roughly a 10% return on your starting balance, though the exact figure depends on when the money went in. Compare it with a simple benchmark, such as a fund with the same mix, as Unit 78 will explain. Then compare your balance with your goal’s path: are you roughly on track, ahead or behind? If you are behind, the fix is usually to save more or allow more time, not to take wild risks.'},
      chk('Your balance went from $20,000 to $26,000 and you added $4,000. How much came from growth?', '$2,000', ['$6,000', '$4,000', '$26,000'], ['That counts your own contributions as growth.', 'That is the amount you added, not the growth.', 'That is the ending balance, not the growth.'], 'Growth is the change minus contributions: 6,000 − 4,000 = $2,000.')
    ]}
  ],
  terms: [['Yearly review', 'A scheduled check-up of the whole plan.'], ['Benchmark', 'A standard to compare your results against.'], ['On track', 'Progress in line with what a goal needs.']],
  recap: ['Review the whole plan on a fixed date.', 'Separate contributions from growth.', 'If behind, save more or allow more time.'],
  sources: [SRC.guide, SRC.compound],
  quiz: [
    q('F', 'concept', 'How often does this lesson suggest a full portfolio review?', 'Once a year on a set date', ['Every day after the market closes', 'Only after a big crash', 'Whenever the news is worrying'], 'A scheduled yearly check keeps the plan current without tinkering.'),
    q('F', 'concept', 'Why separate contributions from growth?', 'To see what the market really added', ['Contributions are taxed separately', 'Brokers require it every year', 'Growth can’t be measured otherwise'], 'Counting your own deposits as growth makes results look better than they are.'),
    c('A', 'Your balance went from $15,000 to $19,500 and you added $3,000. How much was growth?', 'diff', [4500, 3000], 'usd', [4500, 3000, 19500], ok => `The change is $4,500; minus $3,000 added = ${ok} of growth.`),
    c('A', 'Growth of $1,200 on a $15,000 start is roughly what return?', 'pctOf', [1200, 15000], 'pct1', [12, 1.2, 80], ok => `Divide growth by the start: 1,200 ÷ 15,000 = ${ok}.`),
    c('A', 'You raise $300 a month by 10% after a pay rise. What is the new monthly amount?', 'product', [300, 1.1], 'usd', [310, 330.5, 600], ok => `A 10% rise multiplies by 1.10: 300 × 1.10 = ${ok}.`),
    q('A', 'scenario', 'Your review shows you are behind your retirement path. What usually fits?', 'Save more or allow more time', ['Switch to a much riskier mix', 'Borrow to invest a lump sum', 'Pick a few hot shares to catch up'], 'Wild risks can put you further behind; steady fixes work better.'),
    q('N', 'reasoning', 'Why pick a fixed review date rather than reviewing after big moves?', 'It avoids reviews driven by emotion', ['Markets are calmer on review dates', 'Reviews after big moves always lead to better results', 'Brokers only allow fixed dates'], 'Reviewing after big moves tends to mean reacting to fear or excitement.'),
    q('N', 'reasoning', 'Why compare your result with a benchmark?', 'It shows if your choices added value', ['It guarantees you beat the market', 'Benchmarks set your future returns', 'It replaces your goals'], 'A same-mix benchmark separates your decisions from the market’s moves.')
  ]
},
{
  title: 'Your Long-Term Practice Plan', level: 'Applied', minutes: 5,
  objectives: ['Write a complete practice IPS.', 'Run it in TradeQuest for a month.', 'Review the results honestly.'],
  intro: 'This final lesson of the portfolio block brings Units 51 to 60 together. You’ll write a one-page plan for your practice account, run it for a month and review it as if it were real money.',
  sections: [
    {h: 'Write the plan', blocks: [
      {p: 'In your journal, write a practice IPS with these lines. **Goal:** for example, “learn to keep a steady mix for one month”. **Target mix:** such as 70% fictional shares spread across at least five sectors and 30% cash. **Caps:** no share above 10%. **Rebalancing:** weekly check, act at ±5 points. **Risk rules:** a loss limit per idea and a portfolio check at a 15% fall from the peak, as in Unit 59. **Behaviour rules:** a one-day wait on unplanned ideas, as in Unit 58. These numbers are examples for practice. Choose ones you can follow, and keep the plan to one page.'},
      {table: {head: ['Plan line', 'Practice example', 'Unit'], rows: [['Target mix', '70% shares / 30% cash', '52'], ['Caps', '≤10% per share', '55'], ['Rebalancing', 'Weekly check, ±5 points', '57'], ['Behaviour', 'One-day wait', '58'], ['Risk check', 'Review after 15% fall', '59']]}}
    ]},
    {h: 'Run and review', blocks: [
      {p: 'Set up the practice portfolio to match the plan using market orders. Each week, open the Portfolio page, note the share and cash values, and check the caps and the band. Record every trade with its reason. After a month, review it as you would a real yearly review: Did you follow every rule? Which rules were hard? Did the portfolio stay near its target? What would you change? Remember that practice prices are simulated, and real accounts add fees, spreads and taxes. The habits, though, are real, and they are what carry over when you invest your own money.'},
      chk('Your practice shares are $84,000 and cash $16,000. Is a 70/30 target with ±5 points breached?', 'Yes; shares are 84%', ['No; shares are 70%', 'No; shares are 74%', 'Yes; shares are 16%'], ['The share weight moved; it isn’t still at target.', 'That misreads the share weight; it is higher.', 'That is the cash weight, not the share weight.'], 'Shares are 84,000 ÷ 100,000 = 84%, above the 75% upper limit.')
    ]}
  ],
  terms: [['Practice IPS', 'A one-page plan for your practice account.'], ['Behaviour rule', 'A rule that guards against a bias.'], ['Portfolio block', 'Units 51 to 60 on building portfolios.']],
  recap: ['Write a one-page practice IPS.', 'Run it weekly with market orders.', 'Review rules, not just results.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which page shows your practice share and cash values?', 'The Portfolio page', ['The lesson map', 'The glossary page', 'The settings menu'], 'The Portfolio page lists your holdings and cash.'),
    q('F', 'concept', 'Which order type do TradeQuest practice trades use?', 'Market orders', ['Stop orders', 'Stop-limit orders', 'Limit orders only'], 'Practice trades are market orders, filled at the current simulated price.'),
    c('A', 'Practice shares are $63,000 and cash $27,000. What is the share weight?', 'pctOf', [63000, 90000], 'pct1', [63, 30, 233.3], ok => `Divide shares by the total of $90,000: 63,000 ÷ 90,000 = ${ok}.`),
    c('A', 'A $100,000 practice account has a 10% cap. What is the most in one share?', 'share', [100000, 10], 'usd', [1000, 90000, 100], ok => `Take 10% of $100,000: 100,000 × 0.10 = ${ok}.`),
    q('A', 'scenario', 'Shares hit 77% against a 70% target with a ±5 band. What does the plan say?', 'Sell shares back toward 70%', ['Wait; it is still inside the band', 'Buy more shares since they’re rising', 'Change the target to 77%'], '77% is above the 75% upper limit, so the rule says rebalance.'),
    q('A', 'scenario', 'You broke the one-day wait rule twice in the month. What fits the review?', 'Note why and make the rule easier to keep', ['Drop all behaviour rules', 'Ignore it, since practice rules don’t really count', 'Add many more rules at once'], 'Honest reviews adjust rules so you can actually follow them.'),
    q('N', 'reasoning', 'Why review rules followed, not just the profit?', 'Habits carry over; short-term profit is noisy', ['Profit doesn’t matter at all', 'Rules guarantee future profits', 'Practice profits are fixed'], 'A month of simulated results says little; rule-keeping is the real skill.'),
    q('N', 'reasoning', 'Why will real money feel different from this practice?', 'Real fees, taxes and emotions add pressure', ['Real prices are always fixed', 'Practice has higher costs', 'Real accounts can’t rebalance'], 'The simulation leaves out costs and real stakes, so expect more pressure.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which goal suits the most risk?', 'Retirement in 35 years', ['An emergency fund', 'A car purchase next year', 'A home deposit in 3 years'], 'A long horizon gives time to recover from falls.'),
  xc(1, 'A', 'You need $18,000 in five years. Ignoring growth, what is that a month?', 'perMonth', [18000, 60], 'usd', [3600, 1500, 360], ok => `Five years is 60 months: 18,000 ÷ 60 = ${ok} a month.`),
  xc(2, 'A', 'Shares fall 40% and bonds are flat. How far does a 60/40 mix fall?', 'product', [0.6, 40], 'num1', [40, 16, 60], ok => `Shares are 60% of the total: 0.60 × 40% = ${ok}%.`),
  x(2, 'N', 'reasoning', 'Why might a cautious mix you keep beat a bold one you abandon?', 'Selling in a crash locks in losses', ['Cautious mixes always earn more', 'Bold mixes can’t recover', 'A bold mix always recovers within a year'], 'Abandoning a bold mix at the low turns a decline into a permanent loss.'),
  x(3, 'F', 'concept', 'Which holdings best suit the main, core part of a long-term plan?', 'Broad, low-cost index funds', ['Recent winning single shares', 'Sector funds chosen each month', 'A single high-dividend share'], 'The core captures market returns cheaply.'),
  xc(3, 'A', 'A $50,000 portfolio has a 20% satellite. How much is in the core?', 'share', [50000, 80], 'usd', [10000, 4000, 50000], ok => `The core is 80% of $50,000: 50,000 × 0.80 = ${ok}.`),
  xc(4, 'A', 'You hold $120,000 in a fund charging 0.50%. What is the yearly cost?', 'feeCost', [120000, 0.5], 'usd', [6000, 60, 1200], ok => `Take 0.50% of $120,000: 120,000 × 0.005 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why are costs worth checking carefully?', 'They are one of the few things you control', ['They are always the biggest risk', 'They rise when markets fall', 'They decide which shares rise'], 'You can’t control returns, but you can choose cheaper funds.'),
  x(5, 'F', 'concept', 'What does dollar-cost averaging do when prices fall?', 'Buys more units for the same amount', ['Buys fewer units for the same amount', 'Stops buying until prices rise', 'Sells units to limit losses'], 'A fixed amount buys more units at lower prices.'),
  xc(5, 'A', 'You invest $500 a month for 10 years. How much do you put in yourself?', 'target', [500, 120], 'usd', [5000, 6000, 600000], ok => `10 years is 120 months: 500 × 120 = ${ok}.`),
  x(6, 'F', 'concept', 'What is the 2026 401(k) employee contribution limit for someone under 50?', '$24,500', ['$7,500', '$19,500', '$245,000'], 'The IRS set the 2026 401(k) limit at $24,500.'),
  xc(6, 'A', 'You have put $2,000 into a Roth IRA and $1,500 into a traditional IRA. How much IRA room is left for 2026?', 'diff', [7500, 3500], 'usd', [5500, 6000, 3500], ok => `The $7,500 limit covers both: 7,500 − 3,500 = ${ok}.`),
  x(7, 'A', 'scenario', 'Your IPS says “rebalance when it feels right”. What should change?', 'Make it a specific date or band', ['Nothing; feelings work well', 'Remove rebalancing entirely', 'Rebalance every day instead'], 'Specific rules can be followed under stress; feelings can’t.'),
  x(7, 'N', 'reasoning', 'When does an IPS add the most value?', 'In stressful markets', ['In quiet, calm months', 'Only when opening an account', 'Only at tax time'], 'Its rules keep you on course when emotions run high.'),
  xc(8, 'A', 'You sell at $40,000 and the market rises 15% before you buy back. How much gain did you miss?', 'share', [40000, 15], 'usd', [15000, 600, 46000], ok => `Take 15% of $40,000: 40,000 × 0.15 = ${ok}.`),
  x(8, 'A', 'scenario', 'Markets fall 30% and you want to act. What fits a long-term plan?', 'Rebalance by your rule and keep contributing', ['Sell everything until news improves', 'Stop contributions until prices rise', 'Switch to a single defensive share'], 'Planned actions help; big irreversible moves usually hurt.'),
  xc(9, 'A', 'Your balance went from $30,000 to $36,000 and you added $5,000. How much was growth?', 'diff', [6000, 5000], 'usd', [6000, 5000, 11000], ok => `The change is $6,000; minus $5,000 added = ${ok} of growth.`),
  x(9, 'N', 'reasoning', 'If you are behind your goal, why avoid wild risks?', 'They can put you further behind', ['Risky bets are the fastest way to catch up', 'They are banned for late savers', 'They lower your fees'], 'Steady fixes, like saving more, are more reliable.'),
  x(10, 'F', 'concept', 'Which units make up the portfolio block this lesson ties together?', 'Units 51 to 60', ['Units 1 to 10', 'Units 41 to 50', 'Units 61 to 70'], 'The portfolio block covers Units 51 to 60.'),
  xc(10, 'A', 'Practice shares are $72,000 and cash $48,000. What is the share weight?', 'pctOf', [72000, 120000], 'pct1', [72, 40, 150], ok => `Divide shares by the total of $120,000: 72,000 ÷ 120,000 = ${ok}.`)
];

module.exports = {unit: 59, tier: 'compact', status: 'complete', title: 'Building a Long-Term Portfolio', lessons, exam, sources: SRC};
