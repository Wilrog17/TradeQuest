/* Unit 71: Macroeconomics for Investors (compact tier, plain-language standard). Economy block (71–75).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - CPI measures the average change over time in prices paid by urban consumers for a basket of goods and services
     (BLS, CPI FAQ).
   - The Fed's monetary-policy goals are maximum employment and stable prices (plus moderate long-term interest
     rates); it aims for 2% inflation over the longer run, measured by PCE prices; policy works through the federal
     funds rate and financial conditions (Federal Reserve: The Fed Explained, Monetary Policy, economic goals FAQ,
     2 percent FAQ, inflation FAQ; St. Louis Fed, The FOMC Conducts Monetary Policy).
   - Bond prices fall when rates rise (Investor.gov, Interest Rate Risk; St. Louis Fed, bond prices and rates).
   Source gap: no BEA (GDP) or BLS employment-situation source is in the library. GDP, the business cycle, the
   unemployment rate and fiscal policy are taught as standard definitions with fictional figures; no actual GDP,
   unemployment or deficit numbers, recession dates or official recession-dating rules are given. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cpi', 'fed', 'fedPolicy', 'fedGoals', 'fed2pct', 'fomc', 'rateRisk', 'treasury');

const lessons = [
{
  title: 'What Macroeconomics Studies', level: 'Foundational', minutes: 5,
  objectives: ['Define macroeconomics.', 'Name the main big-picture measures.', 'Explain why investors follow the economy.'],
  intro: 'Macroeconomics looks at the economy as a whole: total output, jobs, prices and interest rates. These big forces shape company profits and asset prices, so investors follow them, even though they can’t control or reliably predict them.',
  sections: [
    {h: 'The big picture', blocks: [
      {p: '**Microeconomics** studies single households and firms; **macroeconomics** studies the whole economy. Its main measures are **output**, usually tracked as gross domestic product (GDP); **employment**, such as the unemployment rate; **inflation**, the general rise in prices, tracked by measures like the Consumer Price Index (CPI); and **interest rates**, influenced by the Federal Reserve. Governments also affect the economy through **fiscal policy**, meaning spending and taxes. These measures are linked: strong demand can raise output and jobs but also push up prices, which may lead the Fed to raise rates, which can then slow demand again.'},
      {table: {head: ['Measure', 'What it tracks', 'Typical source'], rows: [['GDP', 'Total output of goods and services', 'Government statistics'], ['Unemployment rate', 'Share of the labour force without work', 'Government surveys'], ['CPI', 'Average change in consumer prices', 'Bureau of Labor Statistics'], ['Policy rate', 'Fed’s target for short-term rates', 'Federal Reserve']]}}
    ]},
    {h: 'Why investors care', blocks: [
      {p: 'Company profits depend on how much people and businesses spend, what costs firms face and how much borrowing costs. Bond prices move with interest rates and inflation. So the economy affects almost every investment. But the link is loose and the timing is hard. Markets react to news before it shows up in the data, and they often move on whether news beat or missed expectations, not on whether it was good or bad. For long-term investors, the main lessons are to understand the forces at work, to hold a diversified portfolio that can cope with different conditions, and to avoid big bets on forecasts.'},
      chk('An economy’s output rose from $20 trillion to $20.6 trillion in a year. What was the growth rate?', '3%', ['0.6%', '30%', '2.9%'], ['That is the change in trillions, not a percentage.', 'That moves the decimal point.', 'That divides by the new level, not the old.'], 'Divide the $0.6 trillion rise by the $20 trillion start: 0.6 ÷ 20 = 3%.')
    ]}
  ],
  terms: [['Macroeconomics', 'The study of the economy as a whole.'], ['Fiscal policy', 'Government spending and taxes.'], ['Monetary policy', 'Central bank action on interest rates and money.']],
  recap: ['Macro covers output, jobs, prices and rates.', 'These forces shape profits and asset prices.', 'Links are loose and timing is hard to predict.'],
  sources: [SRC.cpi, SRC.fed],
  quiz: [
    q('F', 'concept', 'What does macroeconomics study?', 'The economy as a whole', ['A single company’s accounts in detail', 'One household’s monthly budget', 'The price of one share each day'], 'Macroeconomics covers totals such as output, jobs and prices.'),
    q('F', 'concept', 'Which is an example of fiscal policy?', 'A change in government spending', ['A change in a company’s dividend', 'The Fed changing its policy rate', 'A bank changing its savings rate'], 'Fiscal policy is government spending and taxation.'),
    c('A', 'Output grew from $15 trillion to $15.45 trillion. What was the growth rate?', 'pctChange', [15, 15.45], 'pct1', [0.45, 45, 2.9], ok => `Divide the $0.45 trillion rise by the $15 trillion start: ${ok}.`),
    c('A', 'A price index rose from 250 to 260 in a year. What was the inflation rate?', 'pctChange', [250, 260], 'pct1', [10, 3.8, 26], ok => `Divide the 10-point rise by the 250 start: 10 ÷ 250 = ${ok}.`),
    q('A', 'scenario', 'Strong data is released but share prices fall. What could explain this?', 'Investors expected even stronger data', ['Markets never react to economic data', 'Strong data always lowers all prices', 'The data must have been reported wrongly'], 'Markets often move on surprises relative to expectations.'),
    q('A', 'scenario', 'A friend wants to sell everything because a forecaster predicts a slowdown. What fits?', 'Stick to a diversified long-term plan', ['Sell all, since forecasts are reliable', 'Buy only bonds with borrowed money', 'Move everything into a single share'], 'Forecasts are uncertain; diversification copes with many outcomes.'),
    q('N', 'reasoning', 'Why can strong demand lead to higher interest rates later?', 'It can raise inflation, prompting the Fed to act', ['Strong demand always lowers interest rates quickly', 'Banks must raise rates by law each year', 'Demand has no link to prices at all'], 'Rising prices can lead the Fed to tighten to keep inflation in check.'),
    q('N', 'reasoning', 'Why is timing the market on economic news so hard?', 'Prices often move before data confirms the news', ['Economic data is only ever published years late', 'Markets ignore the economy entirely', 'Only experts can see economic data'], 'Markets look ahead, so much news is already in prices when data arrives.')
  ]
},
{
  title: 'GDP and Economic Growth', level: 'Foundational', minutes: 5,
  objectives: ['Define GDP.', 'Distinguish nominal and real growth.', 'Calculate real growth roughly.'],
  intro: 'Gross domestic product, or GDP, is the most common measure of an economy’s size. Growth in GDP, adjusted for inflation, is the main way economists judge whether an economy is expanding or shrinking.',
  sections: [
    {h: 'Measuring output', blocks: [
      {p: '**GDP** is the total value of final goods and services produced in a country over a period. One way to think of it is total spending: household consumption, business investment, government purchases, and exports minus imports. In many large economies, household spending is the biggest part. **Nominal GDP** uses current prices, so it rises with inflation even if output doesn’t. **Real GDP** removes the effect of price changes, showing whether the economy actually produced more. Economists usually focus on real growth, often reported as a quarterly change at an annual rate.'},
      {table: {head: ['Part of spending', 'Example'], rows: [['Consumption', 'Food, rent, haircuts'], ['Investment', 'Factories, equipment, new homes'], ['Government', 'Roads, schools, defence'], ['Net exports', 'Exports minus imports']]}}
    ]},
    {h: 'Real growth', blocks: [
      {p: 'A rough way to estimate **real growth** is nominal growth minus inflation. If nominal GDP rose 5% and prices rose 3%, real growth was about 2%. Over long periods, real growth comes from more workers and more output per worker, driven by investment, education and new technology. Growth matters to investors because company revenues tend to rise with spending in the economy. But share prices and GDP don’t move in step: markets look ahead, profits can grow faster or slower than the economy, and many large companies earn much of their revenue abroad.'},
      chk('Nominal GDP grew 6.2% and inflation was 3.5%. Roughly what was real growth?', '2.7%', ['9.7%', '3.5%', '1.8%'], ['That adds inflation instead of subtracting it.', 'That is inflation, not real growth.', 'That divides one rate by the other.'], 'Subtract inflation from nominal growth: 6.2 − 3.5 = about 2.7%.')
    ]}
  ],
  terms: [['GDP', 'The total value of final goods and services produced.'], ['Nominal GDP', 'GDP at current prices.'], ['Real GDP', 'GDP adjusted for price changes.']],
  recap: ['GDP measures total output.', 'Real growth ≈ nominal growth − inflation.', 'Markets and GDP don’t move in step.'],
  sources: [SRC.cpi, SRC.fed],
  quiz: [
    q('F', 'concept', 'What does GDP measure?', 'The total value of final output', ['The total value of the stock market', 'The government’s yearly tax income', 'The average household’s savings'], 'GDP adds up final goods and services produced in a period.'),
    q('F', 'concept', 'What does real GDP remove?', 'The effect of price changes', ['The value of exports and imports', 'Government spending on services', 'Spending by households on food'], 'Real GDP shows whether output rose, not just prices.'),
    c('A', 'Nominal GDP grew 4.8% with 2.6% inflation. Roughly what was real growth?', 'diff', [4.8, 2.6], 'num1', [7.4, 2.6, 1.8], ok => `Subtract inflation from nominal growth: 4.8 − 2.6 = ${ok}%.`),
    c('A', 'Consumption is $14 trillion of a $20 trillion economy. What share is that?', 'pctOf', [14, 20], 'pct1', [14, 30, 142.9], ok => `Divide consumption by GDP: 14 ÷ 20 = ${ok}.`),
    c('A', 'Exports are $2.5 trillion and imports $3.3 trillion. What are net exports?', 'diff', [2.5, 3.3], 'num1', [5.8, 0.8, 3.3], ok => `Exports minus imports: 2.5 − 3.3 = ${ok} trillion, a deficit.`),
    q('A', 'scenario', 'Nominal GDP rose 4% while prices rose 4.5%. What happened to real output?', 'It fell slightly', ['It rose by about 8.5%', 'It rose by exactly 4%', 'It stayed fixed by law'], 'When prices rise faster than nominal GDP, real output shrinks.'),
    q('N', 'reasoning', 'Why don’t share prices move in step with GDP?', 'Markets look ahead and profits differ from output', ['Share prices are set each day by the government', 'GDP is only published once a decade', 'Companies earn nothing from spending'], 'Expectations, profit margins and foreign sales all break the link.'),
    q('N', 'reasoning', 'What drives real growth over long periods?', 'More workers and more output per worker', ['Higher prices charged for exactly the same goods', 'Larger government tax bills', 'More money printed each year'], 'Investment, education and technology raise output per worker.')
  ]
},
{
  title: 'The Business Cycle', level: 'Applied', minutes: 5,
  objectives: ['Describe the phases of the business cycle.', 'Define a recession in general terms.', 'Explain why cycles are hard to time.'],
  intro: 'Economies don’t grow smoothly. They move through periods of expansion and contraction, known as the business cycle. Each phase tends to affect jobs, profits and markets differently.',
  sections: [
    {h: 'Four phases', blocks: [
      {p: 'The **business cycle** has four broad phases. In an **expansion**, output, jobs and profits grow. At the **peak**, growth tops out, often with tight labour markets and rising prices. In a **contraction**, activity falls; a significant, broad and lasting decline is called a **recession**. At the **trough**, activity bottoms out and a new expansion begins. Cycles vary greatly in length and depth; some expansions last many years, and some recessions are brief. In the US, recession dates are set after the fact by a committee of economists, often months later, so you usually can’t be sure where you are in the cycle until well afterwards.'},
      {table: {head: ['Phase', 'Typical signs'], rows: [['Expansion', 'Rising output, jobs and profits'], ['Peak', 'Tight labour market, rising prices'], ['Contraction', 'Falling output, rising unemployment'], ['Trough', 'Activity bottoms out']]}}
    ]},
    {h: 'Cycles and markets', blocks: [
      {p: 'Share prices often fall before a recession begins and often start rising before it ends, because markets look ahead. That makes it hard to use the cycle to time investments: by the time a recession is confirmed, prices may already be recovering. Different investments tend to behave differently across the cycle. High-quality government bonds have often held up better in contractions, while shares of companies selling everyday essentials have often fallen less than those of companies selling expensive, postponable items. These are tendencies, not rules, and every cycle is different. A diversified portfolio is built to get through all phases.'},
      chk('A 78-month expansion is followed by a 10-month contraction. What share of the cycle is the contraction?', '11.4%', ['10%', '12.8%', '88.6%'], ['That treats the contraction as 10% by its length in months.', 'That divides by the expansion only.', 'That is the expansion’s share.'], 'The cycle is 78 + 10 = 88 months; 10 ÷ 88 = 11.4%.')
    ]}
  ],
  terms: [['Business cycle', 'Repeating periods of expansion and contraction.'], ['Recession', 'A significant, broad and lasting decline in activity.'], ['Trough', 'The low point before a new expansion.']],
  recap: ['Expansion, peak, contraction, trough.', 'Recessions are dated after the fact.', 'Markets often turn before the economy.'],
  sources: [SRC.fed, SRC.fedGoals],
  quiz: [
    q('F', 'concept', 'Which phase of the business cycle has rising output, jobs and profits?', 'Expansion', ['Contraction', 'Trough', 'Recession'], 'Expansions are the growth phase of the cycle.'),
    q('F', 'concept', 'What is a recession, in general terms?', 'A significant, broad and lasting decline', ['Any single month of slightly slower growth than usual', 'A fall in one company’s profits', 'A rise in the price of a share'], 'Recessions involve widespread, sustained falls in activity.'),
    c('A', 'An expansion ran 96 months, then a 12-month contraction followed. How long was the cycle?', 'sum', [96, 12], 'int', [84, 8, 1152], ok => `Add the two phases together: 96 + 12 = ${ok} months for the full cycle.`),
    c('A', 'Unemployment rose from 4% to 6.5% in a contraction. How many points did it rise?', 'diff', [6.5, 4], 'num1', [10.5, 62.5, 1.6], ok => `Subtract: 6.5 − 4 = ${ok} percentage points.`),
    q('A', 'scenario', 'A recession is officially confirmed, and you want to sell shares now. What is the risk?', 'Prices may already be recovering', ['None; confirmation is always early', 'Shares can’t fall in a recession', 'Brokers block sales in recessions'], 'Recession dates come late, and markets often turn before they’re announced.'),
    q('A', 'scenario', 'You want a portfolio that copes with any phase of the cycle. What fits?', 'Hold a diversified mix and rebalance', ['Hold only cyclical shares at all times', 'Switch fully between cash and shares', 'Hold only the best-performing sector'], 'Diversification is designed to get through all phases without forecasting.'),
    q('N', 'reasoning', 'Why do share prices often fall before a recession begins?', 'Markets look ahead to weaker profits', ['Recessions are officially announced well in advance', 'Shares always fall every few years', 'Governments lower prices on purpose'], 'Investors price in expected trouble before it shows in the data.'),
    q('N', 'reasoning', 'Why have shares of firms selling essentials often fallen less in contractions?', 'People keep buying essentials when money is tight', ['Essential firms pay no taxes', 'Their shares can’t lose value', 'Governments buy all their goods'], 'Demand for everyday necessities is steadier than for postponable items.')
  ]
},
{
  title: 'Jobs and Unemployment', level: 'Applied', minutes: 5,
  objectives: ['Calculate the unemployment rate.', 'Explain why jobs data matters.', 'Recognise limits of the headline rate.'],
  intro: 'Jobs data is among the most closely watched economic news. Employment drives incomes and spending, and it is one of the Federal Reserve’s two main goals, alongside stable prices.',
  sections: [
    {h: 'The unemployment rate', blocks: [
      {p: 'The **labour force** is people who have a job or are actively looking for one. The **unemployment rate** is the number of unemployed people divided by the labour force. People not looking for work, such as many students and retirees, are outside the labour force and not counted as unemployed. If 8 million of a 160 million labour force are unemployed, the rate is 8 ÷ 160 = 5%. Other measures fill in the picture: the number of jobs added each month, wage growth and the **participation rate**, the share of working-age people in the labour force. The Fed’s goals include **maximum employment**, along with stable prices.'},
      {table: {head: ['Measure', 'What it shows'], rows: [['Unemployment rate', 'Share of labour force without work'], ['Jobs added', 'Monthly change in employment'], ['Wage growth', 'How fast pay is rising'], ['Participation rate', 'Share of working-age people in the labour force']]}}
    ]},
    {h: 'Reading jobs news', blocks: [
      {p: 'Jobs data affects markets in more than one direction. Strong hiring supports spending and profits, which can help shares. But very strong hiring and fast wage growth can also add to inflation pressure, which may lead the Fed to keep rates higher, which can weigh on bonds and shares. So markets often react to how the numbers compare with expectations and what they imply for Fed policy. Monthly figures are also revised later, sometimes by a lot, so one month’s number is a noisy signal. Trends over several months say more than any single report.'},
      chk('A labour force is 165 million and 6.6 million are unemployed. What is the unemployment rate?', '4%', ['6.6%', '2.5%', '25%'], ['That uses the count as a percentage.', 'That divides the wrong way and moves the decimal.', 'That divides 165 by 6.6.'], 'Divide unemployed by the labour force: 6.6 ÷ 165 = 0.04, or 4%.')
    ]}
  ],
  terms: [['Labour force', 'People working or actively looking for work.'], ['Unemployment rate', 'Unemployed people divided by the labour force.'], ['Participation rate', 'Share of working-age people in the labour force.']],
  recap: ['Unemployment rate = unemployed ÷ labour force.', 'Maximum employment is a Fed goal.', 'Trends beat single, often-revised reports.'],
  sources: [SRC.fedGoals, SRC.fed],
  quiz: [
    q('F', 'concept', 'Who counts as part of the labour force?', 'People working or actively looking for work', ['Everyone living in the country, of any age at all', 'Only people with full-time jobs', 'Only people receiving a pension'], 'People not looking for work are outside the labour force.'),
    q('F', 'concept', 'Which employment goal is part of the Fed’s mandate?', 'Maximum employment', ['Zero unemployment at all times', 'A fixed number of new jobs each month', 'Higher wages for every worker yearly'], 'The Fed’s goals are maximum employment and stable prices.'),
    c('A', 'A labour force of 150 million has 5.4 million unemployed. What is the rate?', 'pctOf', [5.4, 150], 'pct1', [5.4, 27.8, 0.4], ok => `Divide unemployed by the labour force: 5.4 ÷ 150 = ${ok}.`),
    c('A', 'Of 260 million working-age people, 163 million are in the labour force. What is participation?', 'pctOf', [163, 260], 'pct1', [163, 37.3, 159.5], ok => `Divide the labour force by working-age people: 163 ÷ 260 = ${ok}.`),
    q('A', 'scenario', 'A jobs report is much stronger than expected and bond prices fall. Why might that be?', 'Investors expect the Fed to keep rates higher', ['Strong jobs always cause bonds to rise', 'Bond prices never react to jobs news', 'The report must have been an error'], 'Strong data can raise expected rates, and bond prices fall when rates rise.'),
    q('A', 'scenario', 'One month’s jobs figure is very weak, but earlier months were solid. What fits?', 'Wait for revisions and the trend', ['Assume a recession has definitely begun', 'Sell all shares before the next report', 'Ignore all jobs data from now on'], 'Monthly figures are noisy and often revised.'),
    q('N', 'reasoning', 'Why can a falling labour force lower the unemployment rate without new jobs?', 'People who stop looking leave the count', ['More people find jobs automatically as the count shrinks', 'The rate ignores unemployed people', 'Retirees are counted as employed'], 'If job seekers give up, they leave the labour force, lowering the rate.'),
    q('N', 'reasoning', 'Why can very fast wage growth worry bond investors?', 'It can add to inflation and higher rates', ['Wages have no effect on prices', 'Bonds pay more when wages rise', 'Fast wage growth lowers all rates'], 'Rising labour costs can feed into prices, keeping rates higher.')
  ]
},
{
  title: 'Inflation and Prices', level: 'Applied', minutes: 5,
  objectives: ['Explain how CPI measures inflation.', 'Calculate real returns roughly.', 'Describe inflation’s effect on investments.'],
  intro: 'Inflation is the general rise in prices over time. It reduces what money can buy, affects interest rates and changes the real value of investment returns, so it matters to every investor.',
  sections: [
    {h: 'Measuring inflation', blocks: [
      {p: 'The **Consumer Price Index (CPI)**, published by the Bureau of Labor Statistics, measures the average change over time in prices paid by urban consumers for a basket of goods and services. The inflation rate is the percentage change in the index, often over 12 months. **Core** measures leave out food and energy, which swing a lot, to show the underlying trend. The Federal Reserve aims for 2% inflation over the longer run, measured by a different index of personal consumption expenditure (PCE) prices. Your own inflation can differ from the index, depending on what you buy and where you live.'},
      {table: {head: ['Term', 'Meaning'], rows: [['CPI', 'Average change in consumer prices'], ['Core inflation', 'Excludes food and energy'], ['Fed’s longer-run goal', '2%, measured by PCE prices'], ['Real return', 'Return after inflation']]}}
    ]},
    {h: 'Inflation and investments', blocks: [
      {p: 'A **real return** is roughly the nominal return minus inflation: a 6% return with 3% inflation is about a 3% real gain in buying power. Inflation hurts fixed payments most. A bond paying a fixed $40 a year buys less each year, and rising inflation often brings higher rates, which lowers existing bond prices. Cash also loses buying power if its interest is below inflation. Shares can do better over long periods, since companies may raise prices, but sudden inflation can squeeze profits and lower share values for a time. Treasury Inflation-Protected Securities (TIPS) adjust their principal with inflation, offering direct protection.'},
      chk('A savings account pays 2.5% while inflation is 3.4%. Roughly what is the real return?', '−0.9%', ['5.9%', '0.9%', '2.5%'], ['That adds inflation instead of subtracting.', 'That has the sign the wrong way round.', 'That ignores inflation.'], 'Subtract inflation from the rate: 2.5 − 3.4 = about −0.9%, a loss of buying power.')
    ]}
  ],
  terms: [['Inflation', 'The general rise in prices over time.'], ['CPI', 'An index of average consumer price changes.'], ['Real return', 'Return after inflation.']],
  recap: ['CPI tracks average consumer price changes.', 'Real return ≈ nominal return − inflation.', 'Inflation hurts fixed payments most.'],
  sources: [SRC.cpi, SRC.fed2pct, SRC.rateRisk],
  quiz: [
    q('F', 'concept', 'Who publishes the Consumer Price Index?', 'The Bureau of Labor Statistics', ['The Federal Reserve’s board of governors', 'The New York Stock Exchange', 'The Internal Revenue Service'], 'CPI is a BLS measure of average consumer price changes.'),
    q('F', 'concept', 'Which prices do core inflation measures exclude?', 'Food and energy prices', ['Housing, rent and utility costs', 'Clothing and shoes', 'Medical care services'], 'Food and energy swing a lot, so core measures exclude them.'),
    c('A', 'CPI rose from 300 to 309 over 12 months. What was inflation?', 'pctChange', [300, 309], 'pct1', [9, 2.9, 30.9], ok => `Divide the 9-point rise by 300: 9 ÷ 300 = ${ok}.`),
    c('A', 'A fund returned 7.5% with 2.8% inflation. Roughly what is the real return?', 'diff', [7.5, 2.8], 'num1', [10.3, 2.8, 2.7], ok => `Subtract inflation from the return: 7.5 − 2.8 = ${ok}% in real terms.`),
    c('A', 'A $40 yearly bond payment loses 3% of buying power. What is it worth in today’s money?', 'share', [40, 97], 'usd2', [1.2, 43.2, 37], ok => `A 3% loss leaves 97% of $40: 40 × 0.97 = ${ok} in today’s money.`),
    q('A', 'scenario', 'Inflation jumps unexpectedly. What often happens to existing fixed-rate bond prices?', 'They tend to fall', ['They rise in line with inflation', 'They stay fixed until maturity', 'They are adjusted by the Fed'], 'Higher inflation often brings higher rates, which lower bond prices.'),
    q('N', 'reasoning', 'Why can shares cope with inflation better than fixed bonds over long periods?', 'Companies may raise prices over time', ['Shares are guaranteed against inflation', 'Bonds pay more as prices rise', 'Inflation never affects company costs'], 'Fixed payments can’t rise; company revenues can, though not always smoothly.'),
    q('N', 'reasoning', 'Why might your personal inflation differ from CPI?', 'You buy a different mix of goods', ['CPI includes only luxury items bought by the rich', 'Personal prices never change', 'CPI is set by each shop'], 'CPI uses an average basket; your spending may weight items differently.')
  ]
},
{
  title: 'Interest Rates and the Economy', level: 'Applied', minutes: 5,
  objectives: ['Explain how policy rates affect borrowing.', 'Describe how rates affect asset prices.', 'Read a yield curve in simple terms.'],
  intro: 'Interest rates are the price of borrowing. They influence spending, saving and investment across the economy, and they affect how investors value bonds, shares and property.',
  sections: [
    {h: 'From the Fed to the economy', blocks: [
      {p: 'The Federal Reserve sets a target range for the **federal funds rate**, a short-term rate banks charge each other overnight. Changes in that target ripple out to other short-term rates, such as savings and credit card rates, and influence longer-term rates such as mortgages. Higher rates make borrowing more expensive, which tends to slow spending and investment and ease inflation pressure. Lower rates do the opposite. The effects take time, often many months, so the Fed acts on forecasts. Unit 72 looks at how the Fed decides; this lesson focuses on what rates do to the economy and markets.'},
      {table: {head: ['Rates rise', 'Rates fall'], rows: [['Borrowing costs more', 'Borrowing costs less'], ['Spending tends to slow', 'Spending tends to pick up'], ['Existing bond prices fall', 'Existing bond prices rise'], ['Savers earn more', 'Savers earn less']]}}
    ]},
    {h: 'Rates and asset prices', blocks: [
      {p: 'When rates rise, existing fixed-rate bonds fall in price, because new bonds pay more. Rates also affect shares: future profits are worth less today when rates are higher, and borrowing costs rise for companies. The **yield curve** shows Treasury yields across maturities, from months to 30 years. Normally longer maturities yield more. When short-term yields rise above long-term ones, the curve is **inverted**, which has often been read as a sign that investors expect slower growth and lower rates ahead. It is a signal to note, not a precise timer. The Treasury publishes daily yield-curve rates.'},
      chk('A 2-year Treasury yields 4.6% and a 10-year yields 4.1%. What is the 10-year minus 2-year spread?', '−0.5 points', ['+0.5 points', '8.7 points', '−4.1 points'], ['That subtracts the wrong way round.', 'That adds the yields.', 'That subtracts only the 10-year yield.'], 'Subtract: 4.1 − 4.6 = −0.5 points, an inverted curve.')
    ]}
  ],
  terms: [['Federal funds rate', 'The overnight rate the Fed targets.'], ['Yield curve', 'Yields across maturities at one time.'], ['Inverted curve', 'Short-term yields above long-term yields.']],
  recap: ['Fed rate changes ripple through borrowing costs.', 'Rising rates lower existing bond prices.', 'An inverted curve is a signal, not a timer.'],
  sources: [SRC.fedPolicy, SRC.treasury, SRC.rateRisk],
  quiz: [
    q('F', 'concept', 'Which rate does the Fed’s policy target describe?', 'An overnight rate banks charge each other', ['The rate on a typical 30-year fixed mortgage', 'The yield on a 10-year Treasury', 'The rate on a credit card balance'], 'The Fed targets this short-term rate to steer wider conditions.'),
    q('F', 'concept', 'What does a Treasury yield curve plot?', 'Yields across different maturities', ['Share prices over the past year', 'Inflation across different countries', 'Profits of the largest companies'], 'The curve plots yields from short to long maturities at one time.'),
    c('A', 'A 3-month bill yields 4.9% and a 10-year note 4.3%. What is the 10-year minus 3-month spread?', 'diff', [4.3, 4.9], 'num1', [0.6, 9.2, 4.3], ok => `Subtract: 4.3 − 4.9 = ${ok} points, an inverted curve.`),
    c('A', 'A $300,000 loan’s rate rises from 6% to 7%. How much more interest in the first year, roughly?', 'share', [300000, 1], 'usd', [21000, 300, 30000], ok => `One extra point on $300,000: 300,000 × 0.01 = ${ok}.`),
    q('A', 'scenario', 'The Fed raises its target rate. What usually happens to existing fixed-rate bond prices?', 'They tend to fall', ['They tend to rise sharply', 'They are frozen until maturity', 'They change only for new bonds'], 'New bonds pay more, so older lower-rate bonds lose value.'),
    q('A', 'scenario', 'The yield curve inverts and a friend says a recession starts next month. What fits?', 'Treat it as a signal, not a timer', ['Sell everything before next month', 'Assume it means nothing at all', 'Buy only long-term bonds with loans'], 'Inversions have often preceded slowdowns, but timing has varied widely.'),
    q('N', 'reasoning', 'Why do higher rates tend to lower share prices?', 'Future profits are worth less today', ['Companies stop making any profit at all when rates rise', 'Shares pay interest at fixed rates', 'Higher rates ban share buybacks'], 'Higher rates raise the return investors demand, lowering present values.'),
    q('N', 'reasoning', 'Why does the Fed act on forecasts rather than current data?', 'Rate changes take many months to work', ['Current data is never published until years later', 'Forecasts are always accurate', 'Rates change only once a decade'], 'Policy lags mean waiting for proof would act too late.')
  ]
},
{
  title: 'Government Spending and Deficits', level: 'Applied', minutes: 5,
  objectives: ['Describe fiscal policy tools.', 'Define deficits and debt.', 'Explain links between fiscal policy and markets.'],
  intro: 'Governments shape the economy through what they spend and how they tax. These choices, called fiscal policy, affect growth, interest rates and the supply of government bonds that investors buy.',
  sections: [
    {h: 'Spending, taxes and deficits', blocks: [
      {p: '**Fiscal policy** uses government spending and taxes to influence the economy. In a downturn, governments may spend more or cut taxes to support demand; in a boom, they may do the reverse. When spending exceeds tax revenue in a year, the gap is a **deficit**; a surplus is the opposite. Deficits are funded by borrowing, mainly by selling Treasury bills, notes and bonds. The total of past borrowing still owed is the **national debt**. Some spending changes automatically with the economy, such as unemployment benefits rising and tax receipts falling in a recession; these are called **automatic stabilisers**.'},
      {table: {head: ['Term', 'Meaning'], rows: [['Deficit', 'Spending above revenue in a year'], ['Surplus', 'Revenue above spending in a year'], ['National debt', 'Total borrowing still owed'], ['Automatic stabiliser', 'Spending or taxes that shift with the economy']]}}
    ]},
    {h: 'Why investors watch', blocks: [
      {p: 'Fiscal policy affects investors in several ways. Spending and tax changes can boost or slow growth and profits in particular sectors. Large deficits mean more Treasury bonds to sell, and some economists argue this can push long-term rates higher, though many other forces also move rates. Tax changes can alter after-tax returns, as Unit 70 described. Fiscal policy and monetary policy interact too: if fiscal support adds to demand while inflation is high, the Fed may keep rates higher for longer. Debates about budgets can also create short-term market swings, which long-term investors usually do best to ride out.'},
      chk('A government spends $6.8 trillion and collects $5.1 trillion in a year. What is the deficit?', '$1.7 trillion', ['$11.9 trillion', '$5.1 trillion', '$1.3 trillion'], ['That adds spending and revenue.', 'That is the revenue.', 'That divides spending by revenue.'], 'Subtract revenue from spending: 6.8 − 5.1 = $1.7 trillion.')
    ]}
  ],
  terms: [['Deficit', 'Spending above revenue in a year.'], ['National debt', 'Total government borrowing still owed.'], ['Automatic stabiliser', 'Spending or taxes that shift with the economy on their own.']],
  recap: ['Fiscal policy is spending and taxes.', 'Deficits are funded by selling Treasuries.', 'Fiscal and monetary policy interact.'],
  sources: [SRC.treasury, SRC.fed],
  quiz: [
    q('F', 'concept', 'What is a government budget deficit?', 'Spending above revenue in a year', ['Revenue above spending in a year', 'The total of all past borrowing', 'A fall in the stock market index'], 'A deficit is a one-year gap funded by borrowing.'),
    q('F', 'concept', 'How does the US government mainly fund deficits?', 'By selling Treasury securities', ['By selling shares in companies', 'By raising the federal funds rate', 'By printing new coins each month'], 'Treasury bills, notes and bonds fund government borrowing.'),
    c('A', 'Spending is $4.2 trillion and revenue $3.6 trillion. What is the deficit?', 'diff', [4.2, 3.6], 'num1', [7.8, 3.6, 1.2], ok => `Subtract revenue from spending: 4.2 − 3.6 = ${ok} trillion.`),
    c('A', 'A $1.5 trillion deficit in a $25 trillion economy. What share of GDP is that?', 'pctOf', [1.5, 25], 'pct1', [1.5, 16.7, 37.5], ok => `Divide the deficit by GDP: 1.5 ÷ 25 = ${ok}.`),
    q('A', 'scenario', 'In a recession, unemployment benefits rise without any new law. What is this?', 'An automatic stabiliser at work', ['A change in the Fed’s interest rate target', 'A rise in the national surplus', 'A new tax on investment gains'], 'Some spending and taxes shift with the economy on their own.'),
    q('A', 'scenario', 'Budget talks cause a few days of market swings. What fits for a long-term investor?', 'Usually ride it out and keep the plan', ['Sell everything until the budget talks fully end', 'Buy only gold with borrowed money', 'Move all savings into one bond'], 'Short-term political swings rarely justify changing a long-term plan.'),
    q('N', 'reasoning', 'Why might fiscal support during high inflation keep rates higher?', 'Extra demand may prompt the Fed to stay tight', ['Fiscal support always lowers inflation', 'The Fed must match fiscal spending', 'Higher spending ends all inflation'], 'More demand can add to price pressure the Fed is trying to cool.'),
    q('N', 'reasoning', 'Why do tax receipts tend to fall in a recession?', 'Incomes and profits fall, shrinking the tax base', ['Tax rates are cut by law every single year automatically', 'The Fed collects the taxes instead', 'Recessions cancel all tax bills'], 'Lower earnings mean less tax collected at the same rates.')
  ]
},
{
  title: 'Economic Indicators and Markets', level: 'Applied', minutes: 5,
  objectives: ['Distinguish leading, coincident and lagging indicators.', 'Explain the role of expectations.', 'Use indicators without overreacting.'],
  intro: 'Every week brings new economic data. Knowing which indicators tend to move early, which move with the economy and which move late helps you put the headlines in context.',
  sections: [
    {h: 'Leading, coincident and lagging', blocks: [
      {p: 'Economists group indicators by timing. **Leading indicators** tend to change before the economy turns; examples often cited include new orders, building permits, the yield curve and share prices themselves. **Coincident indicators** move with the economy, such as output and employment. **Lagging indicators** change after a turn, such as the unemployment rate, which often keeps rising after a recession ends, and some measures of inflation. No indicator is reliable on its own; each sends false signals at times. Economists combine many and still often disagree about where the economy is heading.'},
      {table: {head: ['Type', 'Timing', 'Examples'], rows: [['Leading', 'Before turns', 'New orders, permits, yield curve'], ['Coincident', 'With the economy', 'Output, employment'], ['Lagging', 'After turns', 'Unemployment rate, some inflation measures']]}}
    ]},
    {h: 'Expectations and surprises', blocks: [
      {p: 'Before major releases, forecasters publish an expected figure, often called the **consensus**. Markets have usually priced in that expectation, so they move mainly on the **surprise**, the gap between the actual figure and the consensus. That is why “good” news sometimes brings falling prices and “bad” news rising ones. Data is also revised, so first figures can mislead. For long-term investors, the practical lesson is to follow indicators to understand conditions, not to trade on each release. Reacting to every number tends to add costs and mistakes without improving results.'},
      chk('Job gains were forecast at 180,000 and came in at 132,000. What was the surprise?', '−48,000', ['+48,000', '312,000', '−180,000'], ['That subtracts the wrong way round.', 'That adds the two figures.', 'That uses only the forecast.'], 'Actual minus consensus: 132,000 − 180,000 = −48,000, a negative surprise.')
    ]}
  ],
  terms: [['Leading indicator', 'Data that tends to change before the economy turns.'], ['Lagging indicator', 'Data that tends to change after a turn.'], ['Consensus', 'The average forecast before a release.']],
  recap: ['Indicators lead, coincide or lag.', 'Markets move on surprises versus consensus.', 'Follow data for context, not trading signals.'],
  sources: [SRC.treasury, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What is a leading indicator?', 'Data that tends to change before turns', ['Data that changes only well after turns in the economy', 'The most popular share in an index', 'A rate set by the Fed each day'], 'Leading indicators hint at turns before they show in output.'),
    q('F', 'concept', 'In economic news, what is the consensus?', 'The average forecast before a release', ['The final, fully revised figure for a past month', 'A vote by Congress on the budget', 'The Fed’s target interest rate'], 'Markets usually price in the consensus before data arrives.'),
    c('A', 'Inflation was forecast at 3.1% and came in at 3.4%. What was the surprise?', 'diff', [3.4, 3.1], 'num1', [6.5, 3.1, 1.1], ok => `Actual minus forecast: 3.4 − 3.1 = ${ok} points, higher than expected.`),
    c('A', 'A jobs figure of 210,000 was later revised to 165,000. How large was the revision?', 'diff', [165000, 210000], 'int', [375000, 210000, 45], ok => `Revised minus first: 165,000 − 210,000 = ${ok}.`),
    q('A', 'scenario', 'Unemployment is still rising, but output has started growing again. What might this show?', 'Unemployment can lag the economy', ['Output data must be completely wrong', 'Unemployment always leads output', 'The economy can’t grow with job losses'], 'The unemployment rate often keeps rising after a recession ends.'),
    q('A', 'scenario', 'You feel the urge to trade after every data release. What fits for a long-term plan?', 'Follow data for context but don’t trade on each', ['Trade every release to catch the moves', 'Stop following any economic news', 'Bet heavily on the next consensus miss'], 'Trading on each release adds costs and mistakes without clear benefit.'),
    q('N', 'reasoning', 'Why can good economic news bring falling share prices?', 'It may have missed even higher expectations', ['Good news always lowers share prices on the day', 'Markets ignore expectations entirely', 'Share prices only follow interest rates'], 'Markets move on the gap between results and what was expected.'),
    q('N', 'reasoning', 'Why do economists combine many indicators?', 'Each one sends false signals at times', ['One indicator is always enough on its own to judge', 'Indicators never disagree', 'Combining them removes all risk'], 'Several signals together are more reliable than any single one.')
  ]
},
{
  title: 'Macro and Your Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Describe cyclical and defensive sectors.', 'Explain why forecasting the economy is unreliable for investing.', 'Build a portfolio that copes with different conditions.'],
  intro: 'It is tempting to shift investments based on where you think the economy is heading. This lesson looks at how different holdings tend to respond to economic conditions, and why diversification usually beats forecasting.',
  sections: [
    {h: 'Cyclical and defensive', blocks: [
      {p: '**Cyclical** sectors, such as travel, cars, building and many industrial firms, tend to do well when the economy is strong and poorly in downturns, because their sales depend on spending people can delay. **Defensive** sectors, such as utilities, healthcare and everyday consumer goods, tend to have steadier sales. High-quality government bonds have often helped in recessions, as rates fall, while inflation-linked bonds address inflation risk. These are tendencies with many exceptions. A recession caused by high inflation, for example, can hurt both shares and bonds at the same time.'},
      {table: {head: ['Condition', 'Has often helped', 'Has often hurt'], rows: [['Strong growth', 'Cyclical shares', 'Long bonds if rates rise'], ['Recession', 'High-quality bonds', 'Cyclical shares'], ['High inflation', 'Inflation-linked bonds', 'Fixed-rate bonds'], ['Falling inflation', 'Bonds and shares', 'Cash returns']]}}
    ]},
    {h: 'Why not forecast?', blocks: [
      {p: 'To profit from macro forecasts, you must predict the economy correctly, predict it better than the market already expects, and time the move before prices adjust. Professional forecasters often miss turning points, and markets move before the data. Getting it wrong can mean missing strong rebounds, which often come when the economy still looks weak. A practical approach is to hold a diversified mix suited to your goals and time horizon, include assets that behave differently in different conditions, keep an emergency fund so you never have to sell in a downturn, and rebalance on a schedule. That works without needing to know what comes next.'},
      chk('A 60/40 share/bond mix: shares fall 20% and bonds rise 4%. What is the portfolio return?', '−10.4%', ['−16%', '−12%', '−8.8%'], ['That ignores the bonds’ gain.', 'That only counts the share loss.', 'That swaps the weights.'], '0.6 × −20% = −12%; 0.4 × 4% = +1.6%; total −12 + 1.6 = −10.4%.')
    ]}
  ],
  terms: [['Cyclical sector', 'An industry whose sales rise and fall with the economy.'], ['Defensive sector', 'An industry with steadier demand.'], ['Macro forecast', 'A prediction about the overall economy.']],
  recap: ['Cyclical and defensive sectors respond differently.', 'Profiting from forecasts needs being right and early.', 'Diversify and rebalance instead of forecasting.'],
  sources: [SRC.rateRisk, SRC.fed],
  quiz: [
    q('F', 'concept', 'Which is usually considered a cyclical sector?', 'Travel and leisure', ['Electric and water utilities', 'Everyday household goods', 'Basic healthcare services'], 'Travel spending is easy to delay when money is tight.'),
    q('F', 'concept', 'What is a defensive sector?', 'An industry with steadier demand', ['An industry that sells weapons only', 'An industry that never pays dividends', 'An industry with the fastest growth'], 'Defensive firms sell things people buy in good times and bad.'),
    c('A', 'A 70/30 share/bond portfolio sees shares fall 15% and bonds rise 5%. What is the return?', 'weighted', [[[70, -15], [30, 5]]], 'pct1', [-10.5, -15, -12], ok => `Weight each return: 0.7 × −15 + 0.3 × 5 = ${ok} for the portfolio.`),
    c('A', 'A $50,000 portfolio has $12,000 in defensive shares. What share is that?', 'pctOf', [12000, 50000], 'pct1', [12, 76, 416.7], ok => `Divide defensive holdings by the total: 12,000 ÷ 50,000 = ${ok}.`),
    q('A', 'scenario', 'You are sure a recession is coming and want to sell all shares. What is the main risk?', 'Missing a rebound if you are early or wrong', ['None; recessions are easy to forecast well in advance', 'Shares can’t rise during recessions', 'Bonds always lose in a recession'], 'Rebounds often begin while the economy still looks weak.'),
    q('A', 'scenario', 'Inflation is high and both shares and bonds are falling. What does this show?', 'Diversification has limits in some conditions', ['Bonds can never fall with shares', 'The portfolio must be sold now', 'Inflation only affects cash'], 'Inflation-driven downturns can hurt several asset types at once.'),
    q('N', 'reasoning', 'Why must a macro forecast beat market expectations to pay off?', 'Prices already reflect the expected outlook', ['Markets ignore all forecasts made by economists', 'Only the Fed can trade on forecasts', 'Expectations never affect prices'], 'Being right about what everyone expects earns nothing extra.'),
    q('N', 'reasoning', 'Why does an emergency fund help in a downturn?', 'You avoid selling investments at low prices', ['It guarantees higher returns than any investment', 'It prevents recessions happening', 'It raises your bond interest'], 'Cash on hand means falling markets don’t force sales.')
  ]
},
{
  title: 'Practice: Reading Economic News', level: 'Applied', minutes: 5,
  objectives: ['Summarise an economic release in plain terms.', 'Link it to rates and markets.', 'Avoid trading on headlines.'],
  intro: 'In this practice, you will read economic news like an informed investor: identify the measure, compare it with expectations, think through likely effects on rates and markets, and decide whether it changes your plan.',
  sections: [
    {h: 'A four-question routine', blocks: [
      {p: 'Pick a recent economic release from an official source, such as a CPI report or a Federal Reserve statement, or use the examples in this lesson. Answer four questions. **What was measured**, and is it leading, coincident or lagging? **How did it compare** with the consensus and with recent months? **What might it mean for rates**: does it make higher or lower Fed rates more likely? **Does it change my plan?** For a long-term, diversified investor, the answer to the last question is usually no. TradeQuest’s market news is simulated, so practise the routine on it too, without treating it as real data.'},
      {table: {head: ['Question', 'Example answer'], rows: [['What was measured?', 'CPI, 12-month change'], ['Versus consensus?', '3.4% vs 3.1% expected'], ['Rates?', 'Higher rates more likely'], ['Change my plan?', 'No; rebalance as scheduled']]}}
    ]},
    {h: 'Linking to your portfolio', blocks: [
      {p: 'After the routine, note which of your holdings might be most affected and why: long-term bonds by a rate surprise, cyclical shares by a growth surprise, and so on. Then check your plan: is your allocation still within its ranges? If so, do nothing. Keep a short log of releases and your thoughts, and look back after a few months. Many investors find that most releases changed little, and that their urge to act faded. That is a useful lesson: understanding the economy helps you stay calm, but it rarely calls for big portfolio moves.'},
      chk('You logged 12 releases over three months and acted on 1 under your plan. What share did you act on?', '8.3%', ['12%', '1%', '91.7%'], ['That uses the count of releases as a percentage.', 'That uses the count of actions as a percentage.', 'That is the share you didn’t act on.'], 'Divide actions by releases: 1 ÷ 12 = 8.3%.')
    ]}
  ],
  terms: [['Release', 'A scheduled publication of economic data.'], ['Surprise', 'The gap between actual data and the consensus.'], ['Release log', 'A record of data and your reactions.']],
  recap: ['Ask what, versus what, rates and plan.', 'Link news to specific holdings.', 'Most releases call for no action.'],
  sources: [SRC.cpi, SRC.fedPolicy],
  quiz: [
    q('F', 'concept', 'What is the last question in the four-question routine?', 'Does it change my plan?', ['How much can I make today?', 'Which share should I buy now?', 'Who wrote the news article?'], 'The routine ends by checking the news against your plan.'),
    q('F', 'concept', 'How should TradeQuest’s market news be treated?', 'As simulated practice, not real data', ['As official government statistics for the real economy', 'As a reliable forecast of prices', 'As advice to trade immediately'], 'TradeQuest news is simulated for practice.'),
    c('A', 'CPI came in at 2.9% against a 3.2% consensus. What was the surprise?', 'diff', [2.9, 3.2], 'num1', [6.1, 0.3, 3.2], ok => `Actual minus consensus: 2.9 − 3.2 = ${ok} points.`),
    c('A', 'You logged 20 releases and acted on 2. What share did you act on?', 'pctOf', [2, 20], 'pct1', [2, 20, 90], ok => `Divide actions by releases: 2 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'Inflation surprises higher. Which holding is most directly exposed?', 'Long-term fixed-rate bonds', ['A cash emergency fund', 'Inflation-protected bonds', 'A short-term savings account'], 'Higher expected rates hit long fixed-rate bond prices hardest.'),
    q('A', 'scenario', 'After a surprise, your allocation is still within its ranges. What fits?', 'Do nothing until the scheduled review', ['Sell the most affected holding now', 'Switch the whole portfolio to cash', 'Buy more of whatever fell most'], 'If the plan’s ranges hold, no action is needed.'),
    q('N', 'reasoning', 'Why keep a log of releases and reactions?', 'Looking back shows how little most news mattered', ['Logs must be sent to the Fed after each release', 'Logs predict future releases', 'Logs replace a portfolio plan'], 'Reviewing past urges shows most releases didn’t call for action.'),
    q('N', 'reasoning', 'How does understanding the economy help long-term investors most?', 'It helps them stay calm and stick to plans', ['It lets them time every single market turn precisely', 'It guarantees above-average returns', 'It removes the need to diversify'], 'Context reduces fear of headlines rather than prompting trades.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is a main measure in macroeconomics?', 'The unemployment rate', ['One firm’s profit margin', 'A single share’s price', 'A household’s grocery bill'], 'Macroeconomics tracks economy-wide measures such as unemployment.'),
  xc(1, 'A', 'Output grew from $22 trillion to $22.55 trillion. What was the growth rate?', 'pctChange', [22, 22.55], 'pct1', [0.55, 55, 2.4], ok => `Divide the $0.55 trillion rise by $22 trillion: ${ok}.`),
  xc(2, 'A', 'Nominal GDP grew 5.5% with 3.2% inflation. Roughly what was real growth?', 'diff', [5.5, 3.2], 'num1', [8.7, 3.2, 1.7], ok => `Subtract inflation from nominal growth: 5.5 − 3.2 = ${ok}% real growth.`),
  x(2, 'N', 'reasoning', 'Why do economists focus on real rather than nominal GDP?', 'Real GDP shows output, not price rises', ['Nominal GDP is never published by any government', 'Real GDP includes share prices', 'Nominal GDP ignores spending'], 'Real figures strip out inflation to show actual production.'),
  x(3, 'F', 'concept', 'Which phase follows a peak in the business cycle?', 'Contraction', ['Trough', 'Expansion', 'Recovery'], 'After growth tops out, activity begins to fall.'),
  x(3, 'N', 'reasoning', 'Why is it hard to use recession dates to time the market?', 'They are set after the fact, often months later', ['They are announced years in advance by the Fed', 'Markets never react to recessions', 'Recessions always last ten years'], 'By the time a recession is dated, prices may already be recovering.'),
  xc(4, 'A', 'A labour force of 170 million has 6.8 million unemployed. What is the rate?', 'pctOf', [6.8, 170], 'pct1', [6.8, 25, 0.4], ok => `Divide unemployed by the labour force: 6.8 ÷ 170 = ${ok}.`),
  x(4, 'F', 'concept', 'What are the Fed’s two main monetary-policy goals?', 'Maximum employment and stable prices', ['High share prices and low taxes for all households', 'A balanced budget and low debt', 'Strong exports and a weak dollar'], 'The Fed’s mandate centres on employment and price stability.'),
  xc(5, 'A', 'CPI rose from 280 to 291.2 over a year. What was inflation?', 'pctChange', [280, 291.2], 'pct1', [11.2, 3.8, 29.1], ok => `Divide the 11.2-point rise by 280: ${ok}.`),
  x(5, 'F', 'concept', 'Which longer-run inflation goal has the Fed set, and on which index?', '2%, measured by PCE prices', ['0%, measured by CPI', '5%, measured by wages', '10%, measured by GDP'], 'The Fed targets 2% longer-run inflation using PCE prices.'),
  xc(6, 'A', 'A 2-year Treasury yields 3.9% and a 10-year 4.4%. What is the 10-year minus 2-year spread?', 'diff', [4.4, 3.9], 'num1', [8.3, 3.9, 1.1], ok => `Subtract: 4.4 − 3.9 = ${ok} points, a normal upward slope.`),
  x(6, 'A', 'scenario', 'Rates rise sharply. What tends to happen to an existing 20-year fixed-rate bond’s price?', 'It falls', ['It rises', 'It stays fixed', 'It doubles'], 'Existing fixed-rate bonds lose value when new bonds pay more.'),
  xc(7, 'A', 'Spending is $5.9 trillion and revenue $4.7 trillion. What is the deficit?', 'diff', [5.9, 4.7], 'num1', [10.6, 4.7, 1.3], ok => `Subtract revenue from spending: 5.9 − 4.7 = ${ok} trillion.`),
  x(7, 'F', 'concept', 'What is the national debt?', 'Total government borrowing still owed', ['One year’s budget gap only, measured in dollars', 'The Fed’s target interest rate', 'Household credit card balances'], 'The debt is the accumulated total of past borrowing.'),
  x(8, 'F', 'concept', 'Which is usually treated as a lagging indicator?', 'The unemployment rate', ['Building permits', 'New orders', 'The yield curve'], 'Unemployment often keeps rising after a recession ends.'),
  xc(8, 'A', 'Job gains were forecast at 150,000 and came in at 205,000. What was the surprise?', 'diff', [205000, 150000], 'int', [355000, 150000, 1], ok => `Actual minus forecast: 205,000 − 150,000 = ${ok}.`),
  xc(9, 'A', 'A 50/50 portfolio sees shares fall 20% and bonds rise 6%. What is the return?', 'weighted', [[[50, -20], [50, 6]]], 'pct1', [-14, -20, -10], ok => `Weight each return: 0.5 × −20 + 0.5 × 6 = ${ok} for the portfolio.`),
  x(9, 'N', 'reasoning', 'Why does diversification usually beat macro forecasting?', 'It works without knowing what comes next', ['Forecasts are always wrong', 'Diversified portfolios never fall in value at all', 'Forecasting is illegal for investors'], 'A mix built for many conditions doesn’t depend on predictions.'),
  x(10, 'A', 'scenario', 'A release surprises, but your allocation is within its ranges. What fits?', 'Keep the plan and review on schedule', ['Rebuild the portfolio today', 'Move everything to cash', 'Double the riskiest holding'], 'If the plan holds, the news calls for no action.'),
  x(10, 'N', 'reasoning', 'Why ask “versus consensus?” when reading a release?', 'Markets react mostly to surprises', ['Consensus figures are always right', 'Only consensus data is official', 'Releases never differ from forecasts'], 'Expected news is largely priced in; surprises move markets.')
];

module.exports = {unit: 70, tier: 'compact', status: 'complete', title: 'Macroeconomics and Financial Markets', lessons, exam, sources: SRC};
