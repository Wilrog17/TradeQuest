/* Unit 6: Inflation and the Economy (compact tier).
   Time-sensitive facts (checked 2026-12-10; re-check before each release):
   - The FOMC's longer-run inflation goal is 2 percent, measured by the PCE price index (Fed FAQ).
   - BLS publishes the CPI monthly. This unit states no current CPI reading or current I bond rate.
   - I bonds: composite rate = fixed rate plus an inflation rate reset every six months; fixed rates announced May 1 and
     November 1; $10,000 a year in electronic I bonds per Social Security number (TreasuryDirect).
   All prices, people and returns in examples are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cpi', 'fed2pct', 'fedInflation', 'fedGoals', 'fedPolicy', 'tips', 'ibonds', 'compound', 'rateRisk');

const lessons = [
{
  title: 'What Inflation Is', level: 'Foundational', minutes: 8,
  objectives: ['Define inflation as a general rise in prices over time.', 'Tell inflation apart from a price rise in one product.', 'Explain why inflation lowers what a dollar buys.'],
  intro: 'Prices rarely stand still. A sandwich, a bus pass and rent all tend to cost more each year. Inflation is the name for that broad, steady climb, and it quietly shapes every savings and investing decision you will make.',
  sections: [
    {h: 'A general rise in prices', blocks: [
      {p: '**Inflation** is a general increase in the prices of goods and services across the economy over time. The Federal Reserve describes it as the increase in prices that makes a dollar buy less than it used to. The key word is general: one item getting more expensive is not inflation on its own.'},
      {p: 'If coffee beans jump in price because of a poor harvest while most other prices hold steady, that is a **relative price change**. Inflation is when prices across most categories (food, housing, transport, services) drift upward together. Economists usually describe it as a yearly percentage, the **inflation rate**.'},
      chk('Which situation best fits the definition of inflation?', 'Prices of most goods and services rise over the year', ['Concert tickets for one tour sell out and resell for more', 'One phone maker raises the price of its new model', 'A store puts last season’s jackets on clearance'], ['A sold-out tour is a single market, not prices across the economy.', 'One product’s price change is a relative price change, not inflation.', 'A clearance sale is a falling price for one item, the opposite direction.'], 'Inflation is broad: the overall level of prices rises, not just one product.')
    ]},
    {h: 'Why it matters to you', blocks: [
      {p: 'When prices rise, each dollar buys less. That is a fall in **purchasing power**. Money kept as cash keeps its number but loses buying power each year that prices climb. This is why the course keeps comparing returns with inflation: growth that does not keep up with inflation is a loss in what your money can buy.'},
      {table: {head: ['Year', 'Price of a basket', 'What $100 buys'], rows: [['Year 1', '$100.00', '1 basket'], ['Year 2 (3% inflation)', '$103.00', 'about 0.97 baskets'], ['Year 3 (3% again)', '$106.09', 'about 0.94 baskets']]}},
      {p: 'A little inflation is considered normal in a growing economy. Problems come when it is high or unpredictable, because households and businesses find it hard to plan, save and set prices.'}
    ]}
  ],
  terms: [['Inflation', 'A general rise in the prices of goods and services over time.'], ['Inflation rate', 'The yearly percentage change in the overall price level.'], ['Purchasing power', 'How much a sum of money can buy.'], ['Relative price change', 'One item’s price moving compared with others, without the overall level changing.']],
  recap: ['Inflation is a broad, ongoing rise in prices.', 'One product getting dearer is not inflation on its own.', 'Inflation reduces the purchasing power of cash.'],
  sources: [SRC.fedInflation, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What does inflation describe?', 'A general rise in prices across the economy', ['A rise in the price of one popular product', 'An increase in the number of dollars you earn', 'A fall in the value of the stock market'], 'Inflation is the overall price level rising over time, not one product or one market.'),
    q('F', 'concept', 'When prices rise generally, what happens to the purchasing power of $50 in cash?', 'It falls', ['It rises', 'It stays exactly the same', 'It doubles'], 'The cash still says $50, but each dollar buys fewer goods, so purchasing power falls.'),
    q('F', 'concept', 'How is the inflation rate usually stated?', 'As a yearly percentage change in prices', ['As the total dollars spent in a year', 'As the price of one standard item', 'As the number of products for sale'], 'Economists describe inflation as the percentage change in the price level over a year.'),
    q('A', 'scenario', 'A frost doubles orange prices while most other prices are flat. How should this be described?', 'A relative price change', ['Hyperinflation across the economy', 'Proof that the money supply has doubled', 'Deflation in the fruit market'], 'Only one item moved because of a supply problem. Inflation needs prices to rise broadly.'),
    c('A', 'A basket of goods costs $200 and prices rise 4% in a year. What does the same basket cost a year later?', 'fv', [200, 0.04, 1], 'usd2', [204, 280, 196], ok => `200 × 1.04 = ${ok}. A 4% rise adds $8 to a $200 basket.`),
    q('A', 'scenario', 'Mira keeps $1,000 in a drawer for three years while prices rise each year. What happened to her money?', 'Same dollars, less buying power', ['More dollars and more buying power', 'Fewer dollars, same buying power', 'No change of any kind'], 'Cash in a drawer earns nothing, so rising prices shrink what the same $1,000 can buy.'),
    q('N', 'reasoning', 'Why do economists worry more about high, unpredictable inflation than low, steady inflation?', 'It makes saving, pricing and planning hard', ['Because low inflation always means falling wages', 'Because steady inflation is illegal under federal law', 'Because unpredictable inflation only affects banks'], 'When prices jump unpredictably, households and businesses cannot plan, which disrupts saving and investing decisions.'),
    q('N', 'data', 'Prices rise 3% in Year 2 and 3% again in Year 3. Why is the Year 3 basket $106.09, not $106?', 'The 3% applies to $103, not $100', ['The table has a rounding error', 'Inflation always adds an extra 9 cents', 'Year 3 inflation was actually 3.09%'], 'Price increases compound: 3% of $103 is $3.09, so the basket reaches $106.09.')
  ]
},
{
  title: 'Measuring Inflation: The CPI', level: 'Foundational', minutes: 9,
  objectives: ['Describe what the Consumer Price Index measures.', 'Calculate an inflation rate from two index values.', 'Explain the difference between headline and core inflation.'],
  intro: 'You hear “inflation was 3%” on the news, but who measures it and how? In the United States the best-known gauge is the Consumer Price Index from the Bureau of Labor Statistics. Knowing how it works helps you read those headlines correctly.',
  sections: [
    {h: 'A basket of goods and services', blocks: [
      {p: 'The **Consumer Price Index (CPI)** measures the average change over time in the prices urban consumers pay for a market basket of goods and services. The Bureau of Labor Statistics (BLS) collects prices for thousands of items, such as food, rent, clothing, fuel, medical care and transport, and publishes the CPI every month.'},
      {p: 'The CPI is an index number, not a price. It is set to 100 in a base period, and later values show how the basket’s cost has changed. If the index moves from 300 to 309, prices rose 3%. The inflation rate is the percentage change in the index.'},
      {calc: {title: 'Worked example: inflation from the CPI (fictional index values)', given: ['The CPI was 250.0 a year ago and is 260.0 today.'], steps: ['Change: 260.0 − 250.0 = 10.0 points.', 'Percent change: 10.0 ÷ 250.0 × 100 = 4.0%.'], result: 'Inflation over the year was 4.0%.'}}
    ]},
    {h: 'Headline, core and the Fed’s measure', blocks: [
      {p: '**Headline inflation** uses the full basket. **Core inflation** leaves out food and energy, whose prices swing sharply with weather and world events. Core is not “better”; it helps show the underlying trend. The Federal Reserve’s 2 percent goal uses a different index, the price index for personal consumption expenditures (PCE), from the Bureau of Economic Analysis.'},
      {p: 'An average is not your personal experience. Someone who rents and commutes by car may face higher inflation than the CPI if rent and fuel rise faster than other prices.'},
      chk('The CPI rises from 120 to 126 over a year. What was inflation?', '5%', ['6%', '126%', '4.8%'], ['6 is the change in points; divide by the starting value of 120.', '126 is the new index level, not a rate of change.', 'Dividing 6 by 126 uses the ending value instead of the starting value.'], '(126 − 120) ÷ 120 × 100 = 5%. The change is always measured from the starting value.')
    ]}
  ],
  terms: [['Consumer Price Index (CPI)', 'A BLS index of the average change in prices urban consumers pay for a basket of goods and services.'], ['Index number', 'A value set to 100 in a base period, used to measure change.'], ['Core inflation', 'Inflation excluding food and energy prices.'], ['PCE price index', 'The price measure the Federal Reserve uses for its 2 percent goal.']],
  recap: ['BLS publishes the CPI monthly from prices of a broad basket.', 'Inflation is the percentage change in the index.', 'Core inflation excludes food and energy; the Fed’s goal uses the PCE index.'],
  sources: [SRC.cpi, SRC.fed2pct],
  quiz: [
    q('F', 'concept', 'Which agency publishes the Consumer Price Index?', 'The Bureau of Labor Statistics', ['The Federal Reserve', 'The Securities and Exchange Commission', 'The Internal Revenue Service'], 'The BLS collects prices and publishes the CPI every month.'),
    q('F', 'concept', 'What does core inflation leave out?', 'Food and energy prices', ['Housing and rent', 'Medical care', 'All services'], 'Core inflation removes food and energy because they swing sharply, which helps show the trend.'),
    q('F', 'concept', 'Which price index does the Federal Reserve use for its 2 percent goal?', 'The PCE price index', ['The CPI for all urban consumers', 'A stock market index', 'The producer price index'], 'The FOMC states its 2 percent goal in terms of the PCE price index.'),
    c('A', 'A price index rises from 200 to 207 over a year. What was the inflation rate?', 'pctChange', [200, 207], 'pct1', [7, 3.4, 2.07], ok => `(207 − 200) ÷ 200 × 100 = ${ok}. Always divide the change by the starting value.`),
    c('A', 'A price index falls from 150 to 147. What was the percent change?', 'pctChange', [150, 147], 'pct1', [2, -3, 2.1], ok => `(147 − 150) ÷ 150 × 100 = ${ok}. A negative change means prices fell on average.`),
    q('A', 'scenario', 'Theo rents, drives 40 miles a day and rarely buys electronics. Rent and fuel rose faster than the CPI this year. What is likely?', 'His personal inflation was above the CPI', ['His personal inflation equals the CPI exactly', 'His prices must have fallen', 'The CPI did not count rent at all'], 'The CPI is an average basket. A person who spends more on fast-rising items faces higher inflation.'),
    q('N', 'reasoning', 'Why might an analyst watch core inflation alongside headline inflation?', 'It removes volatile prices', ['It always gives a higher, safer number', 'It is the only measure the law allows', 'It counts food twice for accuracy'], 'Food and energy can jump and reverse quickly. Removing them helps judge where underlying inflation is heading.'),
    q('N', 'data', 'Index A rose 260 to 265 and Index B rose 130 to 135. Which had higher inflation?', 'Index B, by percent change', ['Index A, because its level is higher', 'They are equal because both rose 5 points', 'Neither, because index points are not prices'], 'B rose 5 ÷ 130 ≈ 3.8%, A rose 5 ÷ 260 ≈ 1.9%. Percent change, not points, measures inflation.')
  ]
},
{
  title: 'What Causes Inflation', level: 'Applied', minutes: 9,
  objectives: ['Explain demand-pull and cost-push inflation.', 'Describe why expectations can keep inflation going.', 'Connect money and credit growth to spending and prices.'],
  intro: 'Inflation does not appear from nowhere. Prices rise when spending outruns what the economy can produce, when costs of making things climb, or when everyone expects prices to rise and acts on it. Most real episodes mix these causes.',
  sections: [
    {h: 'Too much spending, or higher costs', blocks: [
      {p: '**Demand-pull inflation** happens when total spending grows faster than the supply of goods and services. If many people have extra money and want the same limited goods, sellers can raise prices. Strong job markets, government spending and easy credit can all add to demand.'},
      {p: '**Cost-push inflation** starts on the supply side. When the costs of making things rise (energy, raw materials, shipping or wages), businesses pass some of those costs on as higher prices. A sharp rise in oil prices is a classic example because energy feeds into almost everything.'},
      chk('A global shipping disruption raises the cost of moving goods, and stores raise prices. Which type of inflation is this?', 'Cost-push', ['Demand-pull', 'Deflation', 'A relative price change only'], ['Demand-pull starts with spending growing faster than supply, not with production costs.', 'Deflation is falling prices, the opposite of what happened.', 'Shipping costs touch many goods, so the effect is broad rather than one item.'], 'Higher costs of producing and moving goods push prices up: that is cost-push inflation.')
    ]},
    {h: 'Expectations, money and credit', blocks: [
      {p: '**Inflation expectations** matter because people act on them. If workers expect 5% inflation, they ask for bigger raises; if businesses expect costs to rise, they raise prices early. This can make inflation self-sustaining. The Federal Reserve says well-anchored expectations help keep inflation stable.'},
      {p: 'Over long periods, rapid growth in money and credit tends to raise spending and prices. When borrowing is cheap and plentiful, demand grows; when it is expensive, demand cools. This link is why central banks use interest rates to influence inflation, which Lesson 7 covers.'},
      {table: {head: ['Cause', 'Where it starts', 'Example'], rows: [['Demand-pull', 'Spending grows faster than supply', 'A buying spree after big tax refunds'], ['Cost-push', 'Production costs rise', 'An oil price jump'], ['Expectations', 'People act on expected inflation', 'Raises built around 5% inflation'], ['Money and credit', 'Easy borrowing fuels spending', 'Very low loan rates']]}}
    ]}
  ],
  terms: [['Demand-pull inflation', 'Rising prices caused by spending growing faster than supply.'], ['Cost-push inflation', 'Rising prices caused by higher production costs being passed on.'], ['Inflation expectations', 'The inflation people and businesses expect, which shapes wages and prices.'], ['Anchored expectations', 'Expectations that stay steady near a target even when prices move.']],
  recap: ['Demand-pull comes from spending outrunning supply.', 'Cost-push comes from rising costs passed on to buyers.', 'Expectations and easy credit can keep inflation going.'],
  sources: [SRC.fed2pct, SRC.fedInflation],
  quiz: [
    q('F', 'concept', 'What is demand-pull inflation?', 'Prices rising because spending outruns supply', ['Prices rising because production costs climb', 'Prices falling because demand is weak', 'A single product becoming scarce'], 'Demand-pull starts with buyers: more spending chasing the same goods lets sellers raise prices.'),
    q('F', 'concept', 'Which is a classic cause of cost-push inflation?', 'A sharp rise in energy prices', ['A rise in consumer confidence', 'A drop in interest rates', 'A government tax refund'], 'Energy feeds into making and moving almost everything, so its price rise pushes many costs up.'),
    q('F', 'concept', 'Why do inflation expectations matter?', 'People set wages and prices based on them', ['They are the official inflation rate', 'They only affect stock prices', 'They have no effect on actual prices'], 'Expected inflation leads to higher wage demands and earlier price increases, which can make inflation persist.'),
    q('A', 'scenario', 'After large stimulus payments, shoppers rush to buy cars while factories cannot make more. Car prices rise. Which cause fits best?', 'Demand-pull', ['Cost-push', 'Deflation', 'Falling expectations'], 'Spending jumped while supply was fixed, so prices were pulled up by demand.'),
    q('A', 'scenario', 'A bakery’s flour and electricity bills rise 15%, so it raises bread prices. Which cause fits best?', 'Cost-push', ['Demand-pull', 'Anchored expectations', 'A drop in purchasing power of the bakery'], 'The bakery’s costs rose first and were passed on to customers.'),
    q('A', 'scenario', 'Workers expect 6% inflation next year and negotiate 6% raises, and firms raise prices to cover them. What is happening?', 'Expectations feed inflation', ['Demand is collapsing', 'Prices are being anchored at 2%', 'This is a relative price change'], 'When people act on expected inflation, wages and prices rise together, which can make inflation self-sustaining.'),
    q('N', 'reasoning', 'Why does the Federal Reserve care that inflation expectations stay anchored?', 'They help keep inflation stable', ['Anchored expectations guarantee zero inflation', 'Expectations decide the stock market’s direction', 'Anchored expectations remove all cost-push shocks'], 'If people trust inflation will stay near the goal, short-term shocks are less likely to become lasting inflation.'),
    q('N', 'reasoning', 'Why does cheap and plentiful credit tend to add to inflation?', 'More borrowing lifts spending', ['Cheap credit lowers every product’s cost', 'Banks set store prices directly', 'Credit has no link to spending'], 'Low rates encourage borrowing and spending. If supply cannot keep pace, the extra demand pushes prices up.')
  ]
},
{
  title: 'Inflation and Your Purchasing Power', level: 'Applied', minutes: 9,
  objectives: ['Estimate how inflation shrinks money over several years.', 'Compare a raise with the inflation rate.', 'Explain why long goals need inflation-adjusted targets.'],
  intro: 'Inflation looks small in a single year, but it compounds. Over a decade it can take a big bite out of savings, paychecks and future goals. This lesson turns inflation into numbers you can plan with.',
  sections: [
    {h: 'Inflation compounds', blocks: [
      {p: 'Because each year’s price rise builds on the last, inflation compounds just as interest does. At 3% a year, prices are about 34% higher after 10 years (1.03 to the 10th power is about 1.344). The same $1,000 would then buy only what about $744 buys today.'},
      {calc: {title: 'Worked example: future cost of a goal (fictional)', given: ['Ana wants a $20,000 car in 5 years. Car prices rise 3% a year.'], steps: ['Growth factor: 1.03^5 ≈ 1.1593.', 'Future price: 20,000 × 1.1593 ≈ $23,185.'], result: 'Ana should plan for about $23,185, not $20,000.'}},
      {p: 'The Rule of 72 gives a quick feel: divide 72 by the inflation rate to estimate how long prices take to double. At 3%, prices double in about 24 years. At 6%, about 12.'}
    ]},
    {h: 'Raises and real income', blocks: [
      {p: 'A raise only increases your buying power if it beats inflation. A **nominal** raise is the change in dollars. A **real** raise is what is left after inflation. A 4% raise in a year of 5% inflation is a real pay cut of about 1%.'},
      chk('Kai gets a 3% raise. Inflation that year is 3%. What happened to his real income?', 'It stayed about the same', ['It rose 3%', 'It rose 6%', 'It fell 3%'], ['3% is the nominal raise; inflation used it all up.', 'Adding the two rates confuses a cost with a gain.', 'A loss would need inflation above the raise.'], 'When a raise matches inflation, the extra dollars only keep pace with prices, so buying power is unchanged.')
    ]}
  ],
  terms: [['Nominal', 'Measured in current dollars, without adjusting for inflation.'], ['Real', 'Adjusted for inflation, showing changes in buying power.'], ['Rule of 72', 'A rule of thumb: 72 ÷ rate ≈ years to double.']],
  recap: ['Inflation compounds, so its effect grows over time.', 'Long-term goals should be set in future, inflation-adjusted dollars.', 'A raise below inflation is a real pay cut.'],
  sources: [SRC.compound, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What is a real raise?', 'A raise after inflation', ['Any raise in dollars', 'A raise paid in cash', 'A raise approved by a manager'], 'Real means adjusted for inflation: it shows whether you can buy more.'),
    q('F', 'concept', 'Why does inflation’s effect grow over several years?', 'Each rise builds on the last', ['Prices reset every January', 'Inflation is always higher in later years', 'Taxes on prices increase'], 'Like interest, inflation compounds: each year’s percentage applies to an already higher price.'),
    q('F', 'concept', 'What does the Rule of 72 estimate for inflation?', 'Years for prices to double', ['The exact inflation rate next year', 'How much tax is owed', 'The CPI base year'], 'Dividing 72 by the inflation rate gives an approximate doubling time.'),
    c('A', 'A $10,000 goal is 4 years away and prices rise 3% a year. About how much will it cost then?', 'fv', [10000, 0.03, 4], 'usd', [11200, 10300, 10927], ok => `10,000 × 1.03^4 ≈ ${ok}. Adding 3% × 4 = 12% ignores compounding.`),
    c('A', 'Using the Rule of 72, about how many years until prices double at 4% inflation?', 'rule72', [4], 'num1', [28.8, 9, 25], ok => `72 ÷ 4 = ${ok} years. It is a rule of thumb, close to the exact answer.`),
    q('A', 'scenario', 'Jo’s pay rises 2% while inflation is 5%. What happened to her buying power?', 'It fell by about 3%', ['It rose by about 2%', 'It rose by about 7%', 'It stayed the same'], 'Prices grew faster than her pay, so she can buy roughly 3% less than before.'),
    q('N', 'reasoning', 'Why should a 20-year savings goal be stated in future dollars, not today’s?', 'Prices will be higher by then', ['Future dollars are always worth more', 'Banks require it on every account', 'Today’s prices never change'], 'Over 20 years even modest inflation raises prices a lot, so a target in today’s dollars would fall short.'),
    q('N', 'data', 'At 3% inflation prices rise about 34% in 10 years; at 6% they rise about 79%. What does this show?', 'Compounding magnifies higher rates', ['The effect is the same at any rate', 'Higher inflation slows compounding', 'The figures must be wrong'], 'Compounding makes higher rates grow faster: 1.06^10 ≈ 1.79 versus 1.03^10 ≈ 1.34.')
  ]
},
{
  title: 'Real Versus Nominal Returns and Rates', level: 'Applied', minutes: 9,
  objectives: ['Calculate a real return from a nominal return and inflation.', 'Explain the real interest rate on savings.', 'Judge whether a savings product keeps up with inflation.'],
  intro: 'A 5% return sounds good until you learn prices rose 4%. What matters for your future is the real return: how much more you can buy. This lesson applies that idea to savings, loans and investments.',
  sections: [
    {h: 'From nominal to real', blocks: [
      {p: 'The **nominal return** is the percentage your money grows in dollars. The **real return** removes inflation. A quick estimate subtracts inflation from the nominal rate. The exact formula is (1 + nominal) ÷ (1 + inflation) − 1.'},
      {calc: {title: 'Worked example: real return on a deposit (fictional)', given: ['A savings account pays 4.5%. Inflation is 3.0%.'], steps: ['Estimate: 4.5 − 3.0 = 1.5%.', 'Exact: 1.045 ÷ 1.030 − 1 = 0.01456, about 1.46%.'], result: 'Buying power grows about 1.46% a year.'}},
      {p: 'The same idea applies to interest rates. A **real interest rate** is the nominal rate minus inflation. If a loan charges 6% and inflation is 4%, the borrower repays with dollars that buy less, so the real cost is closer to 2%.'}
    ]},
    {h: 'Negative real returns', blocks: [
      {p: 'When inflation is higher than the rate you earn, your real return is negative: your balance grows in dollars but buys less. Cash and low-rate accounts often have negative real returns during high inflation. That is a reason long-term money is usually invested for growth, while emergency savings stay safe even if their real return is small.'},
      chk('A CD pays 3% and inflation is 4%. What is the approximate real return?', 'About −1%', ['About 7%', 'About 1%', 'Exactly 0%'], ['Adding the rates treats inflation as a gain instead of a cost.', 'This reverses the subtraction: inflation is larger than the rate.', 'Zero would need the rate to equal inflation.'], 'Real ≈ nominal − inflation = 3 − 4 = −1%. The balance grows but buys about 1% less.')
    ]}
  ],
  terms: [['Nominal return', 'Growth in dollars before adjusting for inflation.'], ['Real return', 'Growth in buying power after inflation.'], ['Real interest rate', 'A nominal interest rate minus inflation.']],
  recap: ['Real return ≈ nominal return − inflation; exact uses division.', 'Real interest rates matter to both savers and borrowers.', 'Returns below inflation lose buying power.'],
  sources: [SRC.compound, SRC.fedInflation],
  quiz: [
    q('F', 'concept', 'What does a real return measure?', 'Growth in buying power after inflation', ['Growth in dollars only', 'The return before fees', 'The highest possible return'], 'Real return adjusts the dollar gain for inflation, showing change in what you can buy.'),
    q('F', 'concept', 'How do you quickly estimate a real interest rate?', 'Subtract inflation from the nominal rate', ['Add inflation to the nominal rate', 'Multiply the two rates', 'Divide inflation by the rate'], 'A quick estimate is nominal minus inflation; the exact method divides growth factors.'),
    c('A', 'An investment earns 7% and inflation is 2%. What is the exact real return?', 'realReturn', [7, 2], 'pct2', [5, 9, 3.5], ok => `1.07 ÷ 1.02 − 1 ≈ ${ok}. The quick estimate is 7 − 2 = 5%.`),
    c('A', 'A savings account pays 2% while inflation is 5%. What is the exact real return?', 'realReturn', [2, 5], 'pct2', [-3, 7, 3], ok => `1.02 ÷ 1.05 − 1 ≈ ${ok}. The balance grows but buys less each year.`),
    q('A', 'scenario', 'Lee borrows at a fixed 5% and inflation then rises to 6%. How has the real cost of his loan changed?', 'It became slightly negative', ['It rose to 11%', 'It stayed 5% in real terms', 'It became 6%'], 'He repays with dollars losing value faster than the 5% rate, so the real rate is about −1%.'),
    q('A', 'scenario', 'An account pays 4% in a year with 4% inflation. What happened to buying power?', 'It stayed about the same', ['It rose 4%', 'It rose 8%', 'It fell 4%'], 'When the rate equals inflation, the gain only keeps pace with prices.'),
    q('N', 'reasoning', 'Why might someone still keep an emergency fund in an account with a slightly negative real return?', 'Safety and access come first', ['Negative real returns are illegal to avoid', 'Emergency funds must earn more than stocks', 'Inflation never affects savings accounts'], 'Emergency money needs to be stable and reachable. Small real losses are a cost of that safety.'),
    q('N', 'reasoning', 'Why does the exact real return differ slightly from nominal minus inflation?', 'The gain itself loses value', ['The estimate ignores taxes', 'Banks round every rate down', 'The exact formula adds fees'], 'Dividing growth factors accounts for the fact that the earned dollars are themselves worth less.')
  ]
},
{
  title: 'Deflation, Disinflation and Hyperinflation', level: 'Applied', minutes: 8,
  objectives: ['Tell deflation from disinflation.', 'Explain why deflation can hurt an economy.', 'Describe hyperinflation and why it destroys savings.'],
  intro: 'Inflation is not the only price problem. Prices can fall, inflation can slow, or inflation can spiral out of control. Each has different effects on borrowers, savers and the economy, and the words are easy to confuse.',
  sections: [
    {h: 'Falling prices and slowing inflation', blocks: [
      {p: '**Deflation** is a general fall in prices: the inflation rate is negative. **Disinflation** is a slowdown in inflation: prices still rise, just more slowly, for example from 6% to 3%. In disinflation, prices are still higher than last year.'},
      {table: {head: ['Inflation path', 'Name', 'Are prices rising?'], rows: [['5% → 2%', 'Disinflation', 'Yes, more slowly'], ['2% → −1%', 'Deflation', 'No, falling'], ['5% → 50% a month', 'Hyperinflation', 'Yes, extremely fast']]}},
      {p: 'Deflation sounds good for shoppers, but broad deflation can hurt. If people expect prices to fall, they delay purchases, businesses sell less and cut jobs, and debts become harder to repay because incomes fall while the debt stays the same. That is one reason central banks try to avoid it.'}
    ]},
    {h: 'Hyperinflation', blocks: [
      {p: '**Hyperinflation** is extremely rapid inflation, often described as prices rising more than 50% a month. It usually follows governments creating money to pay bills when the economy is in crisis. Cash savings lose most of their value quickly, and people rush to spend money or swap it for goods or foreign currency.'},
      chk('Inflation falls from 7% to 4%. What is this called?', 'Disinflation', ['Deflation', 'Hyperinflation', 'Stagnation'], ['Deflation needs prices to fall, but prices are still rising at 4%.', 'Hyperinflation is extremely fast inflation, not a slowdown.', 'Stagnation describes weak growth, not the inflation path.'], 'Prices still rise, just more slowly. A falling but positive inflation rate is disinflation.')
    ]}
  ],
  terms: [['Deflation', 'A general fall in prices; negative inflation.'], ['Disinflation', 'A slowdown in the rate of inflation while prices still rise.'], ['Hyperinflation', 'Extremely rapid inflation that destroys the value of money.']],
  recap: ['Disinflation is slowing inflation; deflation is falling prices.', 'Broad deflation can deepen downturns and make debts harder to repay.', 'Hyperinflation wipes out cash savings.'],
  sources: [SRC.fedInflation, SRC.fed2pct],
  quiz: [
    q('F', 'concept', 'What is deflation?', 'A general fall in prices', ['A slowdown in inflation', 'A fall in one product’s price', 'A drop in the stock market'], 'Deflation means the overall price level is falling, so inflation is negative.'),
    q('F', 'concept', 'During disinflation, what are prices doing?', 'Still rising, but more slowly', ['Falling every month', 'Rising faster than before', 'Staying exactly flat'], 'Disinflation is a slower rate of increase; the price level is still going up.'),
    q('F', 'concept', 'What usually lies behind hyperinflation?', 'Rapid money creation in a crisis', ['A single poor harvest', 'Slightly higher interest rates', 'Strong stock market returns'], 'Hyperinflation typically follows governments creating money to pay bills in a crisis.'),
    q('A', 'data', 'Inflation goes from 3% to −1%. Which term fits?', 'Deflation', ['Disinflation', 'Hyperinflation', 'Core inflation'], 'A negative inflation rate means prices are falling on average: deflation.'),
    q('A', 'scenario', 'In a deflation, Sam owes a fixed $10,000 loan while his wages fall. What happens to the burden of the debt?', 'It becomes heavier', ['It becomes lighter', 'It disappears automatically', 'It is unaffected'], 'The debt stays $10,000 while income shrinks, so repaying takes a bigger share of pay.'),
    q('A', 'scenario', 'In a country with hyperinflation, what tends to happen to cash savings?', 'They lose most of their value quickly', ['They grow because of high interest', 'They become safer than goods', 'They keep their value if left untouched'], 'Prices rise so fast that money held as cash buys far less within weeks.'),
    q('N', 'reasoning', 'Why can widespread deflation slow an economy even though prices are lower?', 'Buyers wait, so jobs and incomes fall', ['Lower prices always raise wages', 'Deflation reduces debts automatically', 'Businesses earn more when prices fall'], 'Expecting cheaper prices later, buyers wait. Weak sales lead to job cuts, and fixed debts become harder to repay.'),
    q('N', 'reasoning', 'Why is “inflation fell, so prices are lower now” usually a mistake?', 'Prices still rise, just more slowly', ['Inflation and prices are unrelated', 'Prices always fall when inflation falls', 'Lower inflation means deflation'], 'Unless inflation turns negative, the price level is still higher than a year earlier.')
  ]
},
{
  title: 'How the Federal Reserve Responds to Inflation', level: 'Applied', minutes: 9,
  objectives: ['State the Fed’s dual mandate and its 2 percent goal.', 'Explain how raising interest rates can slow inflation.', 'Describe the trade-offs of tightening and easing.'],
  intro: 'When inflation runs too high or too low, the Federal Reserve acts. Its main tool is influencing short-term interest rates, which ripple out to loans, spending and prices. Understanding this helps you make sense of rate news and its effect on your money.',
  sections: [
    {h: 'The goal and the tool', blocks: [
      {p: 'Congress gave the Federal Reserve a **dual mandate**: maximum employment and stable prices. The Fed’s policy committee, the FOMC, judges that inflation of **2 percent** a year, measured by the PCE price index, is most consistent with those goals over the longer run.'},
      {p: 'The main tool is the target range for the **federal funds rate**, the rate banks charge each other for overnight loans. Changes spread to other borrowing costs, such as credit cards, car loans and, more indirectly, mortgages.'}
    ]},
    {h: 'Tightening and easing', blocks: [
      {p: 'To fight high inflation the Fed **tightens**: it raises its target rate. Borrowing costs more, so households and businesses spend and borrow less, demand cools and price increases slow. To support a weak economy it **eases**: it cuts rates to encourage borrowing and spending.'},
      {table: {head: ['Fed action', 'Borrowing costs', 'Spending', 'Aim'], rows: [['Raise rates (tighten)', 'Higher', 'Slows', 'Bring inflation down'], ['Cut rates (ease)', 'Lower', 'Speeds up', 'Support jobs and growth']]}},
      {p: 'There are trade-offs. Raising rates too far can slow hiring and growth; cutting too much can let inflation climb. Policy also works with a delay, often many months, so the Fed acts on forecasts as well as current data.'},
      chk('Inflation is well above 2% and rising. What would the Fed most likely do?', 'Raise its target for the federal funds rate', ['Cut its target rate to zero', 'Set store prices directly', 'Print a new currency'], ['Cutting rates would boost spending and add to inflation.', 'The Fed influences rates; it does not set prices for businesses.', 'Issuing a new currency is not a monetary policy tool in the U.S.'], 'Higher rates make borrowing costlier, cooling demand and slowing price increases.')
    ]}
  ],
  terms: [['Dual mandate', 'The Fed’s goals of maximum employment and stable prices.'], ['Federal funds rate', 'The overnight rate banks charge each other, targeted by the FOMC.'], ['Tightening', 'Raising rates to slow spending and inflation.'], ['Easing', 'Lowering rates to support spending and jobs.']],
  recap: ['The Fed aims for 2 percent inflation over the longer run.', 'Raising rates cools demand; cutting rates supports it.', 'Policy works with a lag and involves trade-offs.'],
  sources: [SRC.fed2pct, SRC.fedGoals, SRC.fedPolicy],
  quiz: [
    q('F', 'concept', 'What are the two parts of the Fed’s dual mandate?', 'Maximum employment and stable prices', ['Low taxes and high stock prices', 'Balanced budgets and low debt', 'Strong exports and a weak dollar'], 'Congress set the Fed’s goals as maximum employment and stable prices.'),
    q('F', 'concept', 'What inflation rate does the Fed aim for over the longer run?', '2 percent', ['0 percent', '5 percent', '10 percent'], 'The FOMC judges 2 percent inflation, measured by the PCE index, most consistent with its mandate.'),
    q('F', 'concept', 'Which rate does the FOMC set a target range for?', 'The federal funds rate', ['The rate on 30-year mortgages', 'The tax rate on investment income', 'The interest the government pays on savings bonds'], 'It is the overnight lending rate between banks, and the FOMC sets a target range for it.'),
    q('A', 'scenario', 'The Fed raises rates. What is the expected effect on new car loan rates?', 'They tend to rise', ['They tend to fall', 'They are frozen by law', 'They stop being offered'], 'Higher short-term rates raise banks’ funding costs, which tends to lift rates on many consumer loans.'),
    q('A', 'scenario', 'Unemployment is rising and inflation is below 2%. Which move fits the Fed’s goals?', 'Cutting interest rates', ['Raising interest rates sharply', 'Ending all bank lending', 'Raising taxes'], 'Easing encourages borrowing and spending, supporting jobs and lifting inflation toward the goal.'),
    q('A', 'scenario', 'Why might the Fed raise rates before inflation peaks?', 'Policy acts with a delay', ['It must act every month by law', 'Rates only work immediately', 'Inflation data are never published'], 'Because rate changes take months to affect spending, the Fed looks ahead.'),
    q('N', 'reasoning', 'What is the main risk of raising rates too far to fight inflation?', 'Slowing the economy enough to cost jobs', ['Causing hyperinflation immediately', 'Making loans cheaper', 'Raising the inflation target'], 'Tighter policy cools demand; overdoing it can push the economy into a slowdown with job losses.'),
    q('N', 'reasoning', 'Why does a 2 percent goal, rather than 0 percent, make sense to the Fed?', 'It leaves a buffer above deflation', ['Zero inflation is impossible to measure', 'The law forbids a zero target', 'Higher inflation always means more jobs'], 'The Fed notes that inflation persistently below 2 percent can drag expectations down; a modest positive rate gives a buffer.')
  ]
},
{
  title: 'Inflation and Different Investments', level: 'Applied', minutes: 9,
  objectives: ['Explain why fixed-rate bonds are hurt by rising inflation.', 'Describe why stocks can sometimes keep up over long periods.', 'Compare cash, bonds and stocks during inflation.'],
  intro: 'Inflation affects investments differently. Some pay fixed dollar amounts that lose value as prices rise; others own businesses that can raise prices. Knowing the pattern helps you understand why a mix of investments is common.',
  sections: [
    {h: 'Fixed payments lose value', blocks: [
      {p: 'A fixed-rate bond pays the same dollar interest until maturity. When inflation rises, those fixed payments buy less, and new bonds usually offer higher rates. The SEC explains that when interest rates go up, prices of existing fixed-rate bonds fall. Long-term bonds are hit harder because more of their payments are far in the future.'},
      {p: 'Cash and savings accounts keep their dollar value but can lose buying power if their rates lag inflation. Their rates may rise as the Fed raises rates, but often with a delay.'}
    ]},
    {h: 'Owning real things and businesses', blocks: [
      {p: 'Stocks represent ownership of businesses. Some companies can raise prices as their costs rise, so their revenues and profits may grow with inflation over long periods. But this is not guaranteed: high inflation can squeeze profits and push stock prices down in the short run, especially when rates rise sharply.'},
      {table: {head: ['Investment', 'Typical effect of rising inflation', 'Why'], rows: [['Cash', 'Loses buying power if rate lags', 'Dollar value fixed'], ['Fixed-rate bonds', 'Prices tend to fall', 'Fixed payments, higher new rates'], ['Stocks', 'Mixed short term; may keep pace long term', 'Some firms can raise prices'], ['Inflation-protected bonds', 'Principal adjusts with CPI', 'Built to track inflation']]}},
      chk('Inflation jumps and interest rates rise. What usually happens to the price of an existing 20-year fixed-rate bond?', 'It falls', ['It rises', 'It stays at face value', 'It doubles'], ['Existing fixed bonds move opposite to rates, so their prices do not rise when rates climb.', 'Price only returns to face value at maturity, not during the term.', 'Nothing in rising rates would double a bond’s price.'], 'Newer bonds pay more, so buyers pay less for the older fixed coupon; long bonds fall the most.')
    ]}
  ],
  terms: [['Fixed-rate bond', 'A bond that pays the same interest amount until maturity.'], ['Interest rate risk', 'The risk that rising rates lower the price of existing bonds.'], ['Pricing power', 'A business’s ability to raise prices without losing many customers.']],
  recap: ['Rising inflation and rates tend to lower fixed-rate bond prices.', 'Cash loses buying power when its rate lags inflation.', 'Stocks may keep pace over long periods, but not reliably in the short run.'],
  sources: [SRC.rateRisk, SRC.tips],
  quiz: [
    q('F', 'concept', 'Why are fixed-rate bonds hurt by rising inflation?', 'Their fixed payments buy less as prices rise', ['Their payments stop when inflation rises', 'They are banned during inflation', 'Their face value doubles'], 'Fixed dollar payments lose buying power, and higher new rates make the old bond less attractive.'),
    q('F', 'concept', 'What does pricing power mean for a business?', 'Raising prices without losing buyers', ['Ability to set the inflation rate', 'Ability to borrow at zero interest', 'Ability to avoid paying taxes'], 'Firms with pricing power can pass rising costs to customers, protecting profits.'),
    q('F', 'concept', 'Which bonds are usually hit hardest when rates rise?', 'Long-term fixed-rate bonds', ['Short-term Treasury bills', 'Inflation-protected bonds', 'Bonds maturing next week'], 'More of a long bond’s payments are far away, so higher rates reduce their present value more.'),
    q('A', 'scenario', 'Ravi holds a bond paying 3% when new similar bonds pay 5%. Why would a buyer pay less than face value for Ravi’s bond?', 'New bonds pay more', ['Ravi’s bond has defaulted', 'Face value always falls each year', 'Buyers must pay a tax on old bonds'], 'A buyer would only accept the lower coupon at a discount that makes its yield competitive.'),
    q('A', 'scenario', 'A grocery chain raises prices as food costs rise and keeps its customers. What does this suggest?', 'It has some pricing power', ['It causes all inflation', 'Its stock must fall', 'It is in deflation'], 'Passing higher costs on without losing customers is pricing power, which can protect profits.'),
    q('A', 'scenario', 'Interest on a savings account rises from 1% to 3% while inflation is 5%. What is happening to buying power?', 'It is still falling', ['It is now rising', 'It is unchanged', 'It doubled'], 'Even after the increase, 3% is below 5% inflation, so the real return is negative.'),
    q('N', 'reasoning', 'Why is it wrong to say stocks always protect against inflation?', 'Stocks can fall for years in inflation', ['Stocks are not affected by prices', 'Stocks are guaranteed by the government', 'Stocks only rise during deflation'], 'Some businesses keep up over long periods, but short-run losses during inflation are common.'),
    q('N', 'reasoning', 'Why do many long-term investors hold a mix of assets rather than only one during uncertain inflation?', 'Assets react differently', ['A mix guarantees beating inflation', 'One asset is always illegal', 'Mixes remove all interest rate risk'], 'Because cash, bonds and stocks respond differently to inflation, combining them reduces dependence on one outcome.')
  ]
},
{
  title: 'Inflation-Protected Savings: TIPS and I Bonds', level: 'Analytical', minutes: 9,
  objectives: ['Explain how TIPS adjust for inflation.', 'Describe how an I bond’s rate is built.', 'Weigh the trade-offs of inflation-protected products.'],
  intro: 'The U.S. Treasury sells two kinds of savings and investments built to keep up with inflation: Treasury Inflation-Protected Securities (TIPS) and Series I savings bonds. Both are backed by the U.S. government, but they work differently.',
  sections: [
    {h: 'TIPS', blocks: [
      {p: '**TIPS** are Treasury securities whose principal rises with inflation and falls with deflation, based on the CPI. They pay interest twice a year at a fixed rate applied to the adjusted principal, so the interest grows when inflation does. At maturity you receive the adjusted principal or the original principal, whichever is greater.'},
      {calc: {title: 'Worked example: TIPS principal adjustment (fictional)', given: ['A $1,000 TIPS pays a fixed 1% a year. The CPI rises 3% over the year.'], steps: ['Adjusted principal: 1,000 × 1.03 = $1,030.', 'Yearly interest at 1%: 1,030 × 0.01 = $10.30 (paid in two halves).'], result: 'Both the principal and the interest grew with inflation.'}},
      {p: 'TIPS can be bought and sold before maturity, and their market price moves with interest rates, so selling early can mean a gain or a loss.'}
    ]},
    {h: 'I bonds', blocks: [
      {p: '**Series I savings bonds** earn a composite rate made of a fixed rate, which lasts for the life of the bond, and an inflation rate that resets every six months. TreasuryDirect announces new rates on May 1 and November 1. One person can buy up to $10,000 in electronic I bonds per calendar year.'},
      {p: 'I bonds cannot be sold to other investors, and there are holding rules set by the Treasury, so they suit money you will not need soon. Their rate changes, so no one knows the return over many years in advance.'},
      chk('A TIPS has $1,000 principal and prices fall 2% (deflation). What happens to its principal?', 'It falls to $980, but at maturity you get at least $1,000', ['It rises to $1,020', 'It stays at $1,000 every year', 'It is lost entirely'], ['Principal rises only with inflation; deflation lowers it.', 'TIPS principal adjusts with the CPI each period, both up and down.', 'Deflation adjusts principal down slightly; it does not wipe it out.'], 'Principal tracks the CPI down as well as up, but the Treasury pays the greater of adjusted or original principal at maturity.')
    ]}
  ],
  terms: [['TIPS', 'Treasury securities whose principal adjusts with the CPI.'], ['Series I savings bond', 'A Treasury savings bond with a fixed rate plus an inflation rate reset every six months.'], ['Composite rate', 'The combined fixed and inflation rate an I bond earns.']],
  recap: ['TIPS principal and interest grow with inflation; maturity pays at least the original principal.', 'I bond rates combine a fixed rate and a six-month inflation rate.', 'Both are U.S. Treasury products with trade-offs in access and price.'],
  sources: [SRC.tips, SRC.ibonds],
  quiz: [
    q('F', 'concept', 'What happens to a TIPS principal when the CPI rises?', 'It increases', ['It decreases', 'It stays fixed', 'It is paid out immediately'], 'TIPS principal is adjusted upward with inflation as measured by the CPI.'),
    q('F', 'concept', 'What two parts make up an I bond’s composite rate?', 'A fixed rate and an inflation rate', ['A stock return and a bond return', 'A tax rate and a fee', 'The federal funds rate and a bonus'], 'The fixed rate lasts the bond’s life; the inflation rate resets every six months.'),
    q('F', 'concept', 'How much in electronic I bonds can one person buy per calendar year?', '$10,000', ['$1,000', '$100,000', 'There is no limit'], 'TreasuryDirect limits electronic I bond purchases to $10,000 per person per calendar year.'),
    c('A', 'A $5,000 TIPS sees inflation of 4% over a year. What is the adjusted principal?', 'fv', [5000, 0.04, 1], 'usd', [5040, 5400, 4800], ok => `5,000 × 1.04 = ${ok}. The principal grows with the CPI.`),
    c('A', 'A TIPS has an adjusted principal of $2,060 and a fixed rate of 1.5%. What is a full year’s interest?', 'interest', [2060, 1.5], 'usd2', [30, 3.09, 309], ok => `1.5% × 2,060 = ${ok}, paid in two halves. Interest is applied to the adjusted principal, not the original $2,000.`),
    q('A', 'scenario', 'Nia needs her savings for a home deposit in four months. Why might an I bond be a poor fit?', 'Treasury holding rules limit early access', ['I bonds pay no interest', 'I bonds lose value with inflation', 'I bonds can only be bought by banks'], 'I bonds suit money you will not need soon; Treasury rules restrict cashing them early.'),
    q('N', 'reasoning', 'Why can a TIPS still lose money if sold before maturity?', 'Its price moves with rates', ['TIPS never pay interest', 'Inflation always reduces TIPS principal', 'TIPS are not backed by the Treasury'], 'Inflation protection applies to principal, but rising real interest rates can lower the price before maturity.'),
    q('N', 'reasoning', 'Why does the TIPS rule “greater of adjusted or original principal” matter during deflation?', 'It protects the original amount at maturity', ['It guarantees a profit every year', 'It doubles interest in deflation', 'It turns TIPS into stocks'], 'Even if deflation lowers the adjusted principal, the investor gets back at least the original principal at maturity.')
  ]
},
{
  title: 'Inflation in Your Financial Plan', level: 'Analytical', minutes: 9,
  objectives: ['Combine inflation with saving, borrowing and investing decisions.', 'Estimate the real growth of a long-term investment.', 'Explain why time horizon changes how inflation is handled.'],
  intro: 'This final lesson brings the unit together. You will see how inflation affects a whole plan, from an emergency fund to retirement, and why the answer depends on when you need the money.',
  sections: [
    {h: 'Time horizon decides the tool', blocks: [
      {p: 'Money needed soon should be safe, even if it barely keeps up with inflation, because a market drop could arrive just when you need it. Money needed in many years can be invested for growth, since over long periods growth investments have historically had more chance to outpace inflation, though with bigger ups and downs.'},
      {table: {head: ['Need the money', 'Main risk', 'Common approach'], rows: [['Within a year', 'Losing value when needed', 'Savings, CDs, money market'], ['In 3–5 years', 'Both inflation and volatility', 'A mix of safer and growth assets'], ['In 20+ years', 'Inflation eroding buying power', 'Mostly growth investments, diversified']]}}
    ]},
    {h: 'Thinking in real terms', blocks: [
      {calc: {title: 'Worked example: real growth (fictional, assumed returns)', given: ['Pat invests $5,000 for 10 years and assumes 6% a year growth and 3% inflation.'], steps: ['Real return: 1.06 ÷ 1.03 − 1 ≈ 2.91% a year.', 'Real value: 5,000 × 1.0291^10 ≈ $6,662 in today’s dollars.', 'Nominal value would be 5,000 × 1.06^10 ≈ $8,954.'], result: 'The account may show about $8,954, but it buys what about $6,662 buys today. Returns are assumptions, not promises.'}},
      {p: 'Thinking in real terms keeps plans honest. A retirement target, a college fund or a house deposit all cost more in the future. Including inflation helps set the right savings amount and choose the right mix of investments.'},
      chk('Which money is best kept in a safe account even during high inflation?', 'Money needed for rent next month', ['Retirement savings for 30 years away', 'A long-term college fund for a toddler', 'Money set aside for a home in 15 years'], ['Long horizons can ride out ups and downs and need growth to beat inflation.', 'A goal 15+ years away has time for growth investments.', 'A 15-year goal has time to recover from market drops.'], 'Short-term needs must be available and stable; inflation is a smaller risk than a market drop for money needed next month.')
    ]}
  ],
  terms: [['Time horizon', 'How long until you need the money.'], ['Real value', 'A future amount expressed in today’s buying power.'], ['Volatility', 'How much an investment’s value moves up and down.']],
  recap: ['Short-term money prioritizes safety; long-term money needs growth to beat inflation.', 'Real values show what future amounts will buy.', 'Assumed returns are not guarantees.'],
  sources: [SRC.compound, SRC.fed2pct],
  quiz: [
    q('F', 'concept', 'In this lesson, what decides whether money is kept safe or invested for growth?', 'When you will need it', ['The time a bank is open', 'The age you start working', 'The length of an inflation report'], 'Time horizon is the length of time before money is needed, which shapes how it is saved or invested.'),
    q('F', 'concept', 'What does real value express?', 'A future amount in today’s buying power', ['A future amount before inflation', 'The highest possible price', 'The value of real estate only'], 'Real value adjusts a future amount for inflation so it can be compared with today’s prices.'),
    c('A', 'An investment grows 5% a year while inflation is 2%. What is the exact real return?', 'realReturn', [5, 2], 'pct2', [3, 7, 2.5], ok => `1.05 ÷ 1.02 − 1 ≈ ${ok} a year in buying power.`),
    q('A', 'scenario', 'Zoe saves for a car she will buy in eight months. Which choice fits best?', 'A safe savings account or short CD', ['Only volatile growth stocks', 'A 30-year bond', 'Cash hidden at home'], 'A short horizon calls for safety and access; a market drop could leave her short when she buys.'),
    q('A', 'scenario', 'A 25-year-old keeps all retirement savings in cash because inflation feels scary. What is the main long-term risk?', 'Inflation erodes buying power over decades', ['Cash will be seized by the bank', 'Cash grows too fast', 'There is no risk at all'], 'Over 40 years, returns near or below inflation shrink real wealth significantly.'),
    q('A', 'data', 'A plan shows $8,954 in 10 years, or $6,662 in today’s dollars. Which figure shows buying power?', '$6,662', ['$8,954', 'Both are identical', 'Neither'], 'The inflation-adjusted figure, $6,662, shows what the future amount will buy in today’s terms.'),
    q('N', 'reasoning', 'Why should projected returns in a plan be treated as assumptions?', 'The future is uncertain', ['Projections are guaranteed by law', 'Returns never change', 'Inflation is always exactly 2%'], 'No one knows future returns or inflation, so plans should be reviewed and not treated as promises.'),
    q('N', 'reasoning', 'Why can the same high inflation call for different actions for a 60-year-old and a 20-year-old?', 'Their time horizons and needs differ', ['Inflation affects only young people', 'Older people are not affected by prices', 'The rules of inflation change with age'], 'Someone needing money soon must protect against drops; someone with decades can focus on long-run growth.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which best describes inflation?', 'A broad rise in the overall price level', ['A rise in one item’s price', 'A fall in the unemployment rate', 'An increase in bank deposits'], 'Inflation is about prices across the economy, not a single product.'),
  x(1, 'A', 'scenario', 'Your $500 in savings earns nothing while prices rise 5%. What happened in real terms?', 'You can buy about 5% less', ['You can buy about 5% more', 'Nothing changed', 'Your balance fell to $475'], 'The dollar balance is unchanged, but its purchasing power fell by roughly the inflation rate.'),
  x(2, 'F', 'concept', 'What is the CPI?', 'A price index for a consumer basket', ['A list of the largest companies', 'The rate banks charge each other', 'The yearly federal budget'], 'BLS builds the CPI from prices of goods and services urban consumers buy.'),
  xc(2, 'A', 'The CPI moves from 280 to 291.2 over a year. What was the inflation rate?', 'pctChange', [280, 291.2], 'pct1', [11.2, 3.8, 2.91], ok => `(291.2 − 280) ÷ 280 × 100 = ${ok}. Divide the change by the starting value, not the ending one.`),
  x(3, 'A', 'scenario', 'A hot job market and big tax refunds lead to a buying spree that outpaces supply. Which inflation cause is this?', 'Demand-pull', ['Cost-push', 'Deflation', 'Disinflation'], 'Spending grew faster than what the economy could supply, pulling prices up.'),
  x(3, 'N', 'reasoning', 'Why can inflation continue even after the original shock fades?', 'Expected inflation feeds wages', ['Prices never fall after rising', 'The CPI double-counts shocks', 'Shocks always repeat'], 'If people expect inflation, they build it into wages and prices, keeping it going.'),
  xc(4, 'A', 'A $15,000 expense is 3 years away and prices rise 4% a year. About how much will it cost?', 'fv', [15000, 0.04, 3], 'usd', [16800, 15600, 16200], ok => `15,000 × 1.04^3 ≈ ${ok}. Adding 4% × 3 = 12% would ignore compounding.`),
  x(4, 'A', 'scenario', 'Inflation is 6% and Mo’s pay rises 6%. What happened to his real income?', 'About unchanged', ['Up 6%', 'Up 12%', 'Down 6%'], 'A raise equal to inflation keeps buying power the same.'),
  xc(5, 'A', 'A bond fund returned 3% in a year with 1% inflation. What was the exact real return?', 'realReturn', [3, 1], 'pct2', [2, 4, 3], ok => `1.03 ÷ 1.01 − 1 ≈ ${ok}, a little under the quick estimate of 3 − 1 = 2%.`),
  x(5, 'N', 'reasoning', 'When inflation unexpectedly rises above a fixed loan rate, who tends to benefit?', 'The borrower', ['The lender, who earns more', 'Neither, because rates are fixed', 'Only the government'], 'Fixed payments become easier in real terms when inflation rises, so the real cost falls for the borrower.'),
  x(6, 'F', 'concept', 'Inflation slows from 8% to 5%. What is this called?', 'Disinflation', ['Deflation', 'Hyperinflation', 'Recession'], 'Prices still rise, only more slowly, so this is disinflation.'),
  x(6, 'N', 'reasoning', 'Why are fixed debts harder to repay in a deflation?', 'The debt stays fixed as income falls', ['Interest rates are banned', 'Debts grow automatically by law', 'Banks cancel payment plans'], 'The amount owed does not shrink, but the money to repay it becomes scarcer.'),
  x(7, 'F', 'concept', 'What does the FOMC adjust to influence inflation?', 'Its federal funds rate target', ['The CPI basket', 'Income tax brackets', 'Store prices'], 'The FOMC sets a target range for the federal funds rate to influence borrowing and spending.'),
  x(7, 'A', 'scenario', 'Inflation has been running at 5% for a year. What policy move would most likely follow?', 'Rate increases to cool demand', ['Rate cuts to boost demand', 'A cap on grocery prices', 'Ending the CPI'], 'Higher rates make borrowing costlier, slowing spending and price increases.'),
  x(8, 'A', 'scenario', 'Rates rise sharply as inflation climbs. Which holding is most likely to drop in price?', 'A long-term fixed-rate bond', ['A savings account balance', 'A Treasury bill maturing next week', 'Cash in a wallet'], 'Long fixed-rate bonds lose the most value when rates rise.'),
  x(8, 'N', 'reasoning', 'Why might a company with strong pricing power handle inflation better?', 'It can pass rising costs to customers', ['It pays no wages', 'Its costs never rise', 'It sets the Fed’s rate'], 'Raising prices without losing customers helps protect profits when costs climb.'),
  x(9, 'F', 'concept', 'How often does the inflation part of an I bond’s rate reset?', 'Every six months', ['Every day', 'Every ten years', 'Never'], 'TreasuryDirect resets the inflation rate every six months, announced May 1 and November 1.'),
  x(9, 'A', 'scenario', 'A TIPS’s adjusted principal falls below its original amount during deflation. What will the investor receive at maturity?', 'The original principal', ['The lower adjusted principal', 'Nothing', 'Double the principal'], 'At maturity the Treasury pays the greater of adjusted or original principal.'),
  x(10, 'A', 'scenario', 'A family plans for college in 16 years. How should they treat inflation?', 'Plan for it and invest for growth', ['Ignore it because 16 years is far away', 'Keep everything in cash', 'Assume tuition never rises'], 'A long horizon means inflation adds up; growth investments give a better chance of keeping pace.'),
  x(0, 'N', 'reasoning', 'Inflation rises and the Fed raises rates. Which combination is most likely?', 'Savings rates rise and existing bond prices fall', ['Savings rates fall and bond prices rise', 'Nothing changes for savers or bondholders', 'Bond prices rise and loan rates fall'], 'Higher policy rates tend to lift deposit and loan rates while lowering prices of existing fixed-rate bonds.')
];

module.exports = {unit: 5, tier: 'compact', status: 'complete', title: 'Inflation and the Economy', lessons, exam, sources: SRC};
