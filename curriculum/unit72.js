/* Unit 72: Federal Reserve Policy and Monetary Economics (compact tier, plain-language standard). Economy block (71–75).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - The Federal Reserve System: Board of Governors (seven members) and 12 regional Reserve Banks; the FOMC (the seven
     governors and five Reserve Bank presidents, including the New York Fed president) sets monetary policy and holds
     eight regularly scheduled meetings a year (Federal Reserve, The Fed Explained; St. Louis Fed, The FOMC Conducts
     Monetary Policy).
   - Goals: maximum employment and stable prices (with moderate long-term interest rates); 2% longer-run inflation
     measured by PCE prices (Federal Reserve FAQs on economic goals, 2 percent and inflation).
   - Policy is set as a target range for the federal funds rate and implemented with administered rates such as
     interest on reserve balances, plus open market operations; the balance sheet and communication are also tools
     (Federal Reserve, The Fed Explained: Monetary Policy).
   - Reserve requirement ratios were reduced to zero percent in March 2020 (Federal Reserve, Reserve Requirements).
   - Bond prices fall when rates rise (Investor.gov, Interest Rate Risk).
   Rate levels, balance-sheet sizes and meeting outcomes in examples are fictional; no forecast of policy is made. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('fed', 'fedPolicy', 'fomc', 'fedGoals', 'fed2pct', 'fedInflation', 'reserves', 'rateRisk', 'treasury');

const lessons = [
{
  title: 'The Fed’s Structure and Mandate', level: 'Foundational', minutes: 5,
  objectives: ['Describe how the Federal Reserve is organised.', 'State the Fed’s monetary-policy goals.', 'Explain why the Fed is designed to be independent.'],
  intro: 'Unit 5 introduced the Federal Reserve as the US central bank. This unit goes deeper into how it sets monetary policy, which tools it uses, how its decisions reach the economy and what they mean for investors.',
  sections: [
    {h: 'Who decides', blocks: [
      {p: 'The Federal Reserve System has a **Board of Governors** in Washington, D.C., with seven members, and **12 regional Federal Reserve Banks**. Monetary policy is set by the **Federal Open Market Committee (FOMC)**: the seven governors plus five Reserve Bank presidents. The president of the New York Fed always votes; the other four seats rotate among the remaining banks, though all presidents take part in discussions. The FOMC holds eight regularly scheduled meetings a year and can meet in between if needed. After each meeting it releases a statement explaining its decision.'},
      {table: {head: ['Part', 'Role'], rows: [['Board of Governors', 'Seven members; oversight and policy votes'], ['12 Reserve Banks', 'Regional operations and research'], ['FOMC', 'Sets monetary policy'], ['Voting members', 'Seven governors and five bank presidents']]}}
    ]},
    {h: 'The mandate', blocks: [
      {p: 'Congress has given the Fed goals often called the **dual mandate**: **maximum employment** and **stable prices**, along with moderate long-term interest rates. The FOMC judges that inflation of **2% over the longer run**, measured by the price index for personal consumption expenditures (PCE), is most consistent with these goals. The Fed is designed to be **independent** in its day-to-day policy decisions, though it reports to Congress. The idea is that decisions about rates should be based on the economy over years, not on short-term political pressure, because tight policy can be unpopular even when it is needed to bring inflation down.'},
      chk('Of 12 FOMC voting seats, 7 belong to governors. How many go to Reserve Bank presidents?', '5', ['12', '7', '19'], ['That counts every voting seat.', 'That is the number of governors.', 'That adds the two figures.'], 'Subtract the governors from the voting seats: 12 − 7 = 5 presidents.')
    ]}
  ],
  terms: [['FOMC', 'The Federal Open Market Committee, which sets monetary policy.'], ['Dual mandate', 'Maximum employment and stable prices.'], ['Independence', 'Freedom from short-term political control over policy.']],
  recap: ['FOMC: seven governors and five bank presidents.', 'Goals: maximum employment and stable prices.', '2% longer-run inflation, measured by PCE.'],
  sources: [SRC.fed, SRC.fomc, SRC.fedGoals, SRC.fed2pct],
  quiz: [
    q('F', 'concept', 'How many members sit on the Federal Reserve Board of Governors?', 'Seven', ['Twelve, one from each region', 'Five, all bank presidents', 'Nineteen, including every bank'], 'The Board has seven governors based in Washington, D.C.'),
    q('F', 'concept', 'Which Reserve Bank president always votes on the FOMC?', 'The New York Fed president', ['The Chicago Fed president', 'The San Francisco Fed president', 'Whichever president is newest'], 'The New York Fed president has a permanent vote; other seats rotate.'),
    c('A', 'The FOMC holds 8 scheduled meetings a year. Over 3 years, how many is that?', 'product', [8, 3], 'int', [11, 83, 38], ok => `Multiply meetings by years: 8 × 3 = ${ok} scheduled meetings.`),
    c('A', 'Inflation is 3.4% and the Fed’s goal is 2%. How far above the goal is it?', 'diff', [3.4, 2], 'num1', [5.4, 1.7, 0.6], ok => `Subtract the goal from inflation: 3.4 − 2 = ${ok} points above.`),
    q('A', 'scenario', 'A politician demands rate cuts before an election while inflation is high. What is the Fed designed to do?', 'Decide on the economy, not on politics', ['Cut rates at once, exactly as the politician instructs', 'Hand the decision to Congress', 'Stop publishing its decisions'], 'Independence lets policy focus on longer-run goals.'),
    q('A', 'scenario', 'Unemployment is low but inflation is well above 2%. Which goal is under most pressure?', 'Stable prices', ['Maximum employment', 'Neither goal at all', 'Balanced budgets'], 'Inflation far above target strains the price-stability goal.'),
    q('N', 'reasoning', 'Why might an independent central bank help keep inflation low?', 'It can take unpopular steps when needed', ['It can print money for any purpose it likes, with no limits', 'It never has to explain its decisions', 'It controls tax rates directly'], 'Tight policy is unpopular, so independence helps it happen when needed.'),
    q('N', 'reasoning', 'Why do all Reserve Bank presidents join FOMC discussions even when not voting?', 'They bring information from their regions', ['Non-voters quietly set the final decision for the committee', 'They are paid only for attending', 'The law bans them from leaving'], 'Regional views help the committee understand the whole economy.')
  ]
},
{
  title: 'The Policy Rate', level: 'Foundational', minutes: 5,
  objectives: ['Define the federal funds rate target range.', 'Explain how the Fed keeps the rate in range.', 'Link the policy rate to other rates.'],
  intro: 'The Fed’s main policy lever is a target range for the federal funds rate. This lesson explains what that rate is, how the Fed steers it, and how it spreads to the rates people and businesses pay.',
  sections: [
    {h: 'Setting the range', blocks: [
      {p: 'The **federal funds rate** is the interest rate at which banks lend reserves to each other overnight. The FOMC sets a **target range**, usually a quarter of a percentage point wide, such as 4.25% to 4.50%. Changes are often made in steps of 0.25 points, called 25 **basis points**, where one basis point is 0.01 percentage point. To keep the market rate in range, the Fed uses **administered rates**: it pays **interest on reserve balances** that banks hold at the Fed, which sets a floor on what banks will accept elsewhere, and it offers an overnight reverse repurchase facility to a wider group of institutions. These set rates the market tends to follow.'},
      {table: {head: ['Term', 'Meaning', 'Example'], rows: [['Target range', 'Fed’s goal for the overnight rate', '4.25%–4.50%'], ['Basis point', '0.01 percentage point', '25 bp = 0.25 point'], ['Interest on reserves', 'Rate paid on banks’ Fed balances', 'Within the range'], ['Rate change', 'Move in the range', '+25 bp']]}}
    ]},
    {h: 'Spreading through the economy', blocks: [
      {p: 'Changes in the policy rate pass quickly to other short-term rates: Treasury bills, money market funds, savings accounts and variable-rate loans such as many credit cards. Longer-term rates, like 10-year Treasury yields and 30-year mortgages, also respond, but they depend more on what investors expect the Fed to do over many years, plus inflation expectations and other factors. That is why long rates can move even when the Fed hasn’t acted, and sometimes move the opposite way to a Fed change. For savers and borrowers, the policy rate is the starting point; for investors, expectations of its future path often matter most.'},
      chk('The target range is 4.25% to 4.50%. The Fed cuts by 25 basis points. What is the new range?', '4.00% to 4.25%', ['4.50% to 4.75%', '1.75% to 2.00%', '4.23% to 4.48%'], ['That raises the range instead of cutting it.', 'That cuts by 2.5 points, not 0.25.', 'That cuts by 2 basis points, not 25.'], '25 basis points is 0.25 point; lower both ends: 4.00% to 4.25%.')
    ]}
  ],
  terms: [['Federal funds rate', 'The overnight rate for lending reserves between banks.'], ['Basis point', 'One hundredth of a percentage point.'], ['Interest on reserve balances', 'The rate the Fed pays on banks’ reserves.']],
  recap: ['The FOMC sets a target range for overnight rates.', 'Administered rates keep the market rate in range.', 'Long rates depend on expectations of the future path.'],
  sources: [SRC.fedPolicy, SRC.fomc, SRC.treasury],
  quiz: [
    q('F', 'concept', 'How much is one basis point?', 'One hundredth of a percentage point', ['One tenth of a percentage point, so ten make one point', 'One full percentage point', 'One dollar per $100 borrowed'], 'A 25-basis-point move is a quarter of a percentage point.'),
    q('F', 'concept', 'Which tool helps put a floor under the federal funds rate?', 'Interest on reserve balances', ['The tax rate on bank profits', 'The price of Treasury bonds', 'The minimum wage for bank staff'], 'Banks won’t lend for much less than they earn holding reserves at the Fed.'),
    c('A', 'The Fed raises rates by 75 basis points in total. How many percentage points is that?', 'ratio', [75, 100], 'pct2', [75, 7.5, 0.1], ok => `Divide basis points by 100: 75 ÷ 100 = ${ok}, which is 0.75 percentage point.`),
    c('A', 'The upper end of the range moves from 5.50% to 4.75%. How many basis points of cuts?', 'product', [0.75, 100], 'int', [7.5, 75.5, 7500], ok => `The fall is 0.75 point; 0.75 × 100 = ${ok} basis points.`),
    q('A', 'scenario', 'The Fed cuts rates, but 10-year Treasury yields rise. What could explain this?', 'Investors expect higher inflation or rates later', ['Long yields always copy the Fed’s moves exactly and at once', 'The Fed sets 10-year yields directly', 'The cut was cancelled by Congress'], 'Long rates reflect expectations over many years, not just today’s move.'),
    q('A', 'scenario', 'The Fed raises its range. Which rate is likely to change soonest?', 'A variable credit card rate', ['An existing fixed-rate mortgage', 'A 30-year bond bought years ago', 'A fixed-rate car loan already signed'], 'Variable short-term rates follow the policy rate closely.'),
    q('N', 'reasoning', 'Why does interest on reserves help keep the market rate in range?', 'Banks won’t lend far below what the Fed pays', ['It forces banks to stop lending to each other altogether', 'It sets mortgage rates by law', 'It lowers all rates to zero'], 'A safe alternative return shapes what banks accept from others.'),
    q('N', 'reasoning', 'Why can investors care more about the expected rate path than today’s rate?', 'Asset prices reflect expected future rates', ['Today’s rate is kept secret from investors until year-end', 'The path is fixed by law', 'Rates never change once set'], 'Bond and share values depend on rates over their whole lives.')
  ]
},
{
  title: 'Open Market Operations and the Balance Sheet', level: 'Applied', minutes: 5,
  objectives: ['Describe open market operations.', 'Explain quantitative easing and tightening.', 'Link the balance sheet to long-term rates.'],
  intro: 'Besides the policy rate, the Fed can buy and sell securities. In normal times this supports its rate target; in crises, large-scale purchases have been used to push down longer-term rates and support markets.',
  sections: [
    {h: 'Buying and selling securities', blocks: [
      {p: '**Open market operations** are Fed purchases and sales of securities, mainly Treasuries and government-backed mortgage securities. When the Fed buys, it pays by creating reserves in banks’ accounts, adding to the money in the banking system; when securities mature without replacement or are sold, reserves shrink. The Fed’s holdings appear on its **balance sheet**. In normal times, operations help keep rates in the target range. During some crises, when the policy rate was already near zero, the Fed bought very large amounts of longer-term securities, a policy often called **quantitative easing (QE)**, to push down longer-term rates.'},
      {table: {head: ['Policy', 'What the Fed does', 'Intended effect'], rows: [['QE', 'Buys large amounts of securities', 'Lower long-term rates'], ['QT', 'Lets holdings shrink', 'Removes that support'], ['Normal operations', 'Smaller trades', 'Keep rates in range']]}}
    ]},
    {h: 'Quantitative tightening', blocks: [
      {p: 'The reverse, often called **quantitative tightening (QT)**, shrinks the balance sheet, usually by letting securities mature without reinvesting all the proceeds. QT tends to remove some of the downward pressure on long-term rates that QE created. Both policies work partly through expectations and signalling, and economists still debate how large their effects are. For investors, the key point is that the Fed influences long-term rates and market conditions not only through the policy rate but also through its holdings. News about the pace of purchases or run-off can move bond yields, mortgage rates and share prices.'},
      chk('A balance sheet of $8.0 trillion shrinks by $60 billion a month for 12 months. What is its new size?', '$7.28 trillion', ['$7.94 trillion', '$7.40 trillion', '$8.72 trillion'], ['That counts only one month.', 'That uses a 12-month fall of $600 billion.', 'That adds instead of subtracting.'], '12 × $60 billion = $720 billion; 8.0 − 0.72 = $7.28 trillion.')
    ]}
  ],
  terms: [['Open market operations', 'Fed purchases and sales of securities.'], ['Quantitative easing', 'Large-scale purchases to lower long-term rates.'], ['Quantitative tightening', 'Shrinking the Fed’s holdings.']],
  recap: ['The Fed buys and sells securities.', 'QE lowers long rates; QT removes that support.', 'Balance-sheet news can move markets.'],
  sources: [SRC.fedPolicy, SRC.fed],
  quiz: [
    q('F', 'concept', 'What are open market operations?', 'Fed purchases and sales of securities', ['Shops opening longer on market days', 'The stock exchange’s daily trading hours', 'Government sales of public land'], 'Buying and selling securities adds or removes reserves.'),
    q('F', 'concept', 'What is quantitative easing?', 'Large-scale purchases to lower long rates', ['Cutting taxes for households', 'Raising reserve requirements sharply for every bank', 'Selling gold from national reserves'], 'QE was used when the policy rate was already near zero.'),
    c('A', 'The Fed buys $80 billion of securities a month for 9 months. How much in total?', 'product', [80, 9], 'int', [89, 8.9, 7200], ok => `Multiply monthly purchases by months: 80 × 9 = ${ok} billion.`),
    c('A', 'A $7.5 trillion balance sheet falls to $6.9 trillion. What percentage fall is that?', 'pctChange', [7.5, 6.9], 'pct1', [0.6, 8.7, 92], ok => `Divide the $0.6 trillion fall by $7.5 trillion: ${ok}.`),
    q('A', 'scenario', 'The Fed announces it will slow its balance-sheet run-off. What might happen to long-term yields?', 'They may ease somewhat', ['They must jump by law', 'They stay fixed for a year', 'They fall to zero at once'], 'Slower QT removes some upward pressure on long-term rates.'),
    q('A', 'scenario', 'The policy rate is near zero and the economy is weak. Which tool has the Fed used before?', 'Large-scale asset purchases', ['Raising the policy rate sharply', 'Ending all bank lending', 'Setting share prices directly'], 'QE offered more support when rates could not go much lower.'),
    q('N', 'reasoning', 'How does a Fed purchase add reserves to the banking system?', 'The Fed pays by crediting banks’ accounts', ['Banks print the extra money themselves and send it on', 'Taxpayers pay for each purchase', 'Reserves come from selling gold'], 'Payment for securities appears as new reserves at the Fed.'),
    q('N', 'reasoning', 'Why do balance-sheet decisions matter to mortgage borrowers?', 'Holdings influence long-term rates', ['The Fed sets each mortgage rate for every home loan', 'Mortgages are paid to the Fed', 'Balance sheets cap house prices'], 'Purchases or run-off of long securities affect long rates, including mortgages.')
  ]
},
{
  title: 'Other Fed Tools', level: 'Applied', minutes: 5,
  objectives: ['Describe the discount window.', 'Explain the current role of reserve requirements.', 'Explain forward guidance.'],
  intro: 'The Fed has other tools beyond the policy rate and its balance sheet. Some support banks in stress, and one of the most powerful is simply what the Fed says about the future.',
  sections: [
    {h: 'Lending and reserve requirements', blocks: [
      {p: 'Through the **discount window**, the Fed lends to banks that need short-term cash, usually against collateral, at a rate set above the policy range. It acts as a backstop, so a sound bank short of cash can borrow instead of selling assets in a hurry. In serious crises, the Fed has also created emergency lending programmes. **Reserve requirements**, rules forcing banks to hold a share of deposits as reserves, were once a major tool. The Fed reduced reserve requirement ratios to **zero percent in March 2020**, so they no longer constrain banks; the Fed now steers rates mainly through administered rates such as interest on reserves.'},
      {table: {head: ['Tool', 'Purpose', 'Status'], rows: [['Discount window', 'Backstop lending to banks', 'Active'], ['Emergency facilities', 'Crisis support', 'Used in some crises'], ['Reserve requirements', 'Required reserve share', 'Set to 0% in March 2020'], ['Forward guidance', 'Signal future policy', 'Regularly used']]}}
    ]},
    {h: 'Forward guidance', blocks: [
      {p: '**Forward guidance** is the Fed communicating how it expects policy to develop, through statements, press conferences and published projections. Four times a year, FOMC participants publish projections for growth, unemployment, inflation and the policy rate; the chart of each participant’s rate projection is often called the **dot plot**. Because long rates depend on expected short rates, guidance can move markets without any change to today’s rate. But projections are not promises: they change with the data. Investors who treat a projection as certain can be caught out when the economy shifts and the Fed changes course.'},
      chk('Ten projections: 3.75, 3.75, 4.00, 4.00, 4.00, 4.25, 4.25, 4.25, 4.25, 4.50. Which is most common?', '4.25%', ['4.00%', '4.10%', '3.75%'], ['That appears three times; 4.25% appears four.', 'That is close to the average, not the most common.', 'That is the lowest projection.'], '4.25% appears four times, more than any other value.')
    ]}
  ],
  terms: [['Discount window', 'Fed lending to banks against collateral.'], ['Reserve requirement', 'A required share of deposits held as reserves; now 0%.'], ['Forward guidance', 'Fed communication about likely future policy.']],
  recap: ['The discount window is a backstop for banks.', 'Reserve requirements have been 0% since March 2020.', 'Guidance moves markets but isn’t a promise.'],
  sources: [SRC.reserves, SRC.fedPolicy, SRC.fomc],
  quiz: [
    q('F', 'concept', 'What is the discount window?', 'Fed lending to banks needing short-term cash', ['A shop sale on government bonds', 'A short period each year when bond prices are cheap', 'A tax break for new bank customers'], 'It is a backstop so sound banks can borrow instead of selling assets in a rush.'),
    q('F', 'concept', 'What are reserve requirement ratios set to since March 2020?', 'Zero percent', ['Ten percent', 'Twenty-five percent', 'One hundred percent'], 'The Fed reduced reserve requirement ratios to zero in March 2020.'),
    c('A', 'A bank borrows $500 million at the discount window at 4.75% for one year. What is the interest?', 'share', [500, 4.75], 'num1', [4.75, 504.8, 105.3], ok => `Take 4.75% of $500 million: 500 × 0.0475 = ${ok} million.`),
    c('A', 'Of 19 FOMC participants, 11 project a rate cut next year. What share is that?', 'pctOf', [11, 19], 'pct1', [11, 42.1, 172.7], ok => `Divide participants projecting a cut by all participants: 11 ÷ 19 = ${ok}.`),
    q('A', 'scenario', 'The dot plot shows two cuts next year, but inflation then rises again. What fits?', 'The Fed may change course; projections aren’t promises', ['The Fed must cut twice anyway, as the dots require', 'Markets will ignore the new data', 'The projections become law'], 'Projections shift with the data; they are not commitments.'),
    q('A', 'scenario', 'A sound bank faces a sudden rush of withdrawals. Which Fed tool can help?', 'The discount window', ['Reserve requirements', 'The dot plot', 'Tax refunds'], 'Backstop lending lets a sound bank meet withdrawals without fire sales.'),
    q('N', 'reasoning', 'How can forward guidance move markets without changing today’s rate?', 'It changes expected future rates', ['It changes the rate quietly overnight', 'It sets share prices for the year', 'It tells banks which loans to make'], 'Long rates and asset prices reflect expected short rates over time.'),
    q('N', 'reasoning', 'Why don’t reserve requirements currently limit bank lending?', 'They were set to zero in March 2020', ['Banks are free to ignore all of the Fed’s rules now', 'Requirements apply only to shares', 'Requirements are paid by the Fed'], 'With ratios at zero, required reserves no longer constrain lending.')
  ]
},
{
  title: 'How Policy Reaches the Economy', level: 'Applied', minutes: 5,
  objectives: ['Trace the channels of monetary policy.', 'Explain policy lags.', 'Describe the role of financial conditions.'],
  intro: 'A change in the policy rate doesn’t act on prices directly. It works through borrowing, asset prices, the exchange rate and expectations, and the effects take time, often a year or more, to show fully.',
  sections: [
    {h: 'The channels', blocks: [
      {p: 'Monetary policy reaches the economy through several **channels**. Higher rates make **borrowing** more expensive, so households buy fewer homes and cars on credit and firms invest less. They tend to lower **asset prices**, such as shares and homes, which makes people feel less wealthy and spend less. They can raise the **exchange rate**, making imports cheaper and exports dearer. And they shape **expectations**: if people believe the Fed will keep inflation near 2%, they are less likely to demand wage and price rises that feed inflation. Together these effects are often summarised as **financial conditions**.'},
      {table: {head: ['Channel', 'When rates rise'], rows: [['Borrowing', 'Loans cost more; spending slows'], ['Asset prices', 'Shares and homes tend to fall'], ['Exchange rate', 'Dollar tends to rise'], ['Expectations', 'Inflation expectations stay anchored']]}}
    ]},
    {h: 'Lags', blocks: [
      {p: 'Policy works with **long and variable lags**. Some markets react the same day, but spending, hiring and inflation can take many months to respond fully. That forces the Fed to act on forecasts: if it waited until inflation had clearly fallen, it might keep policy tight for too long and push the economy into a deeper slowdown. It is also why the Fed often moves in steps and watches the data in between. For investors, lags mean the economy can look strong just after the Fed starts raising rates, and weak for a while after it starts cutting. Markets usually look through this and react to expected effects.'},
      chk('A 1-point rise in a mortgage rate adds about $180 a month to a payment. How much is that over a year?', '$2,160', ['$180', '$1,800', '$216'], ['That is one month only.', 'That uses 10 months.', 'That moves the decimal point.'], 'Multiply the monthly increase by 12: 180 × 12 = $2,160.')
    ]}
  ],
  terms: [['Transmission channel', 'A route by which policy affects the economy.'], ['Financial conditions', 'The combined ease or tightness of borrowing and asset prices.'], ['Policy lag', 'The delay before policy fully affects the economy.']],
  recap: ['Policy works through borrowing, assets, the dollar and expectations.', 'Effects arrive with long, variable lags.', 'The Fed must act on forecasts.'],
  sources: [SRC.fedPolicy, SRC.fedInflation],
  quiz: [
    q('F', 'concept', 'Which is a channel through which higher rates slow spending?', 'More expensive borrowing', ['Lower prices for imported goods', 'Higher prices for all shares', 'Bigger tax refunds for families'], 'Costlier loans reduce spending on homes, cars and investment.'),
    q('F', 'concept', 'What are policy lags?', 'Delays before policy fully takes effect', ['The time between one FOMC meeting and the next one', 'Late publication of Fed statements', 'Slow trading on the stock market'], 'Spending and prices can take many months to respond.'),
    c('A', 'A $20,000 car loan’s rate rises 2 points. Roughly how much more interest in the first year?', 'share', [20000, 2], 'usd', [40, 4000, 20400], ok => `Take 2% of $20,000: 20,000 × 0.02 = ${ok} more.`),
    c('A', 'A policy lag is 18 months. If the Fed acts in month 4, when does the full effect arrive?', 'sum', [4, 18], 'int', [14, 72, 18], ok => `Add the lag to the start: 4 + 18 = month ${ok}.`),
    q('A', 'scenario', 'The Fed started raising rates six months ago, yet hiring is still strong. What fits?', 'Effects may not have arrived yet', ['Policy has definitely failed and must be abandoned', 'The Fed must reverse at once', 'Rates have no effect on jobs'], 'Lags mean strong data can continue for a while after tightening begins.'),
    q('A', 'scenario', 'Shares fall and the dollar rises after a Fed hike. What has happened to financial conditions?', 'They have tightened', ['They have eased a great deal', 'They are unchanged by markets', 'They now favour more borrowing'], 'Lower asset prices and a stronger dollar tighten conditions.'),
    q('N', 'reasoning', 'Why do anchored inflation expectations help the Fed?', 'Wage and price setting stays near the goal', ['They let the Fed set shop prices directly by order', 'They stop all wages from rising', 'They remove the need for rates'], 'If people expect 2%, they set prices and wages consistent with it.'),
    q('N', 'reasoning', 'Why might waiting for proof that inflation has fallen be risky for the Fed?', 'Lags could make policy too tight for too long', ['Proof of falling inflation is published only once a year', 'Inflation never falls on its own', 'The Fed cannot see any data'], 'Acting late risks overshooting into a deeper slowdown.')
  ]
},
{
  title: 'Inflation, Expectations and Credibility', level: 'Applied', minutes: 5,
  objectives: ['Explain why inflation expectations matter.', 'Define real interest rates.', 'Describe why credibility helps policy.'],
  intro: 'Inflation depends partly on what people expect it to be. A central bank that is trusted to keep inflation near its goal can achieve that goal with less pain, so credibility is one of the Fed’s most valuable assets.',
  sections: [
    {h: 'Real rates and stance', blocks: [
      {p: 'The **real interest rate** is roughly the nominal rate minus expected inflation. A 5% policy rate with 3% expected inflation is about a 2% real rate. Whether policy is **tight** or **loose** depends largely on the real rate compared with a **neutral** level that neither speeds up nor slows the economy. The neutral rate can’t be observed directly and estimates vary, which is one reason policy involves judgement. If inflation rises while the nominal rate stays put, the real rate falls and policy becomes looser, even though the Fed did nothing. That is why rates often need to rise when inflation rises.'},
      {table: {head: ['Policy rate', 'Expected inflation', 'Real rate', 'Stance (if neutral ≈ 1%)'], rows: [['5.0%', '3.0%', '2.0%', 'Tight'], ['3.0%', '2.0%', '1.0%', 'Near neutral'], ['2.0%', '3.0%', '−1.0%', 'Loose']]}}
    ]},
    {h: 'Why credibility matters', blocks: [
      {p: 'When people trust the Fed to bring inflation back to 2%, a temporary price jump is less likely to become a lasting **wage-price spiral**, where higher prices lead to higher wage demands and then higher prices again. That trust is **credibility**. It is built by clear goals, consistent explanations and actions that match words. Lost credibility is costly: the central bank may need much higher rates, and a deeper slowdown, to convince people again. Surveys of households and market measures, such as the gap between regular and inflation-protected Treasury yields, give clues about expectations.'},
      chk('A 10-year Treasury yields 4.4% and a 10-year TIPS 2.1%. What is the gap between them?', '2.3 points', ['6.5 points', '2.1 points', '0.5 points'], ['That adds the yields.', 'That is the TIPS yield itself.', 'That divides one yield by the other.'], 'Subtract the TIPS yield from the regular yield: 4.4 − 2.1 = 2.3 points.')
    ]}
  ],
  terms: [['Real interest rate', 'The nominal rate minus expected inflation.'], ['Neutral rate', 'A rate that neither speeds up nor slows the economy.'], ['Credibility', 'Public trust that the central bank will meet its goal.']],
  recap: ['Real rate ≈ nominal rate − expected inflation.', 'Stance depends on the real rate versus neutral.', 'Credibility lowers the cost of fighting inflation.'],
  sources: [SRC.fedInflation, SRC.fed2pct, SRC.treasury],
  quiz: [
    q('F', 'concept', 'What is a real interest rate, roughly?', 'The nominal rate minus expected inflation', ['The rate charged on a real estate loan and nothing else', 'The rate after the Fed’s next meeting', 'The nominal rate plus a bank’s fee'], 'Real rates show the cost of borrowing after inflation.'),
    q('F', 'concept', 'What is a wage-price spiral?', 'Prices and wages pushing each other up', ['Wages falling steadily while prices are held fixed', 'Prices falling after every rate cut', 'A chart pattern in share prices'], 'Higher prices lead to higher wage demands, then higher prices again.'),
    c('A', 'The policy rate is 4.5% and expected inflation 2.5%. Roughly what is the real rate?', 'diff', [4.5, 2.5], 'num1', [7, 1.8, 2.5], ok => `Subtract expected inflation: 4.5 − 2.5 = ${ok}%.`),
    c('A', 'Inflation rises from 2% to 4% while the policy rate stays at 3%. How much does the real rate fall?', 'diff', [4, 2], 'num1', [3, 1, 6], ok => `Expected inflation rose by 4 − 2 = ${ok} points, so the real rate fell by that much.`),
    q('A', 'scenario', 'Inflation jumps, but the Fed leaves its rate unchanged. What happens to the policy stance?', 'It becomes looser in real terms', ['It becomes much tighter in real terms straight away', 'It stays exactly the same', 'It no longer has any stance'], 'Higher inflation with a fixed nominal rate lowers the real rate.'),
    q('A', 'scenario', 'Surveys show households expect much higher inflation for years. What might the Fed worry about?', 'Expectations becoming unanchored', ['Unemployment falling to zero within a few months', 'Share prices rising too slowly', 'Banks holding too few reserves'], 'High expected inflation can feed into wages and prices.'),
    q('N', 'reasoning', 'Why can a credible central bank fight inflation with less pain?', 'People expect inflation to return to goal', ['Credible banks can set all prices in the economy', 'Credibility removes all inflation', 'It never needs to change rates'], 'Anchored expectations make temporary jumps less likely to persist.'),
    q('N', 'reasoning', 'Why does judging policy involve judgement, not just arithmetic?', 'The neutral rate can’t be observed directly', ['Policy rates are kept secret from the public and markets', 'Inflation is never measured', 'The Fed has no economists'], 'Estimates of neutral vary, so tight or loose is a judgement call.')
  ]
},
{
  title: 'Fed Policy and Asset Prices', level: 'Applied', minutes: 5,
  objectives: ['Explain how Fed policy affects bonds.', 'Explain how it affects shares and the dollar.', 'Recognise that expectations drive reactions.'],
  intro: 'Fed decisions are among the most watched events in markets. This lesson looks at how policy and expectations of policy affect bonds, shares, cash and the dollar.',
  sections: [
    {h: 'Bonds and cash', blocks: [
      {p: 'When rates rise, existing fixed-rate bonds fall in price, and the effect is larger for longer-maturity bonds, as earlier units showed. Short-term bonds and cash-like holdings respond quickly too, but in their case higher rates soon mean higher income as they reinvest. When the Fed cuts, cash yields fall soon after, while existing longer bonds tend to gain. Since markets price in expected moves, a widely expected hike may barely move yields on the day; a surprise, or a change in the expected future path, moves them much more. Investors therefore watch the statement, projections and press conference closely.'},
      {table: {head: ['Holding', 'Rates rise', 'Rates fall'], rows: [['Long fixed-rate bonds', 'Prices fall most', 'Prices rise most'], ['Short bonds', 'Small fall, quicker reinvestment', 'Small rise'], ['Cash and money market', 'Income rises soon', 'Income falls soon'], ['Shares', 'Often pressured', 'Often supported']]}}
    ]},
    {h: 'Shares and the dollar', blocks: [
      {p: 'Higher rates tend to pressure share prices, because future profits are discounted more heavily and borrowing costs rise. Companies whose profits lie far in the future, such as fast-growing firms, are often the most sensitive. Higher US rates also tend to strengthen the dollar, as global savers seek higher returns, which can reduce the dollar value of US firms’ foreign earnings. But markets also weigh why the Fed is acting: a hike because the economy is strong can come with rising profits, and a cut because the economy is weakening can come with falling profits. The reaction depends on the full picture.'},
      chk('A bond fund has a duration of 6 years. Rates rise by 0.5 point. Roughly what is the price change?', '−3%', ['+3%', '−0.5%', '−12%'], ['That has the wrong direction.', 'That ignores duration.', 'That divides duration by the rate change.'], 'Multiply duration by the rate change: 6 × 0.5 = about a 3% fall.')
    ]}
  ],
  terms: [['Rate-sensitive', 'Strongly affected by changes in interest rates.'], ['Priced in', 'Already reflected in market prices.'], ['Discounting', 'Valuing future cash at less than today’s.']],
  recap: ['Long bonds react most to rate changes.', 'Higher rates often pressure shares and lift the dollar.', 'Surprises and the expected path drive reactions.'],
  sources: [SRC.rateRisk, SRC.fedPolicy],
  quiz: [
    q('F', 'concept', 'Which bonds usually fall most when rates rise?', 'Long-maturity fixed-rate bonds', ['Short-term Treasury bills maturing in weeks', 'Money market fund shares', 'Floating-rate notes'], 'Longer bonds lock in old rates for longer, so prices move more.'),
    q('F', 'concept', 'In market news, what does “priced in” mean?', 'Already reflected in market prices', ['Listed on a shop’s price tag before any sale begins', 'Set by the Fed for the day', 'Charged as a fee by a broker'], 'Expected events usually move prices before they happen.'),
    c('A', 'A fund with duration 8 sees rates fall 0.25 point. Roughly what is the price change?', 'product', [8, 0.25], 'num1', [0.3, 32, 8.3], ok => `Multiply duration by the change: 8 × 0.25 = about +${ok}%.`),
    c('A', 'A $10,000 money market holding’s yield rises from 3% to 4.5%. How much more income a year?', 'share', [10000, 1.5], 'usd', [450, 1500, 75], ok => `Take the 1.5-point rise on $10,000: 10,000 × 0.015 = ${ok}.`),
    q('A', 'scenario', 'The Fed hikes exactly as everyone expected, and yields barely move. Why?', 'The hike was already priced in', ['Bonds stopped trading that day', 'The Fed reversed the hike later', 'Yields never respond to the Fed'], 'Fully expected moves are reflected in prices beforehand.'),
    q('A', 'scenario', 'The Fed cuts rates because the economy is weakening sharply. What might shares do?', 'Fall, if weaker profits outweigh lower rates', ['Always rise sharply on any cut, whatever the reason', 'Stay fixed until the next meeting', 'Rise only if bonds fall'], 'Markets weigh why the Fed acts, not just the rate change.'),
    q('N', 'reasoning', 'Why are fast-growing companies often sensitive to rate changes?', 'Much of their value lies in distant profits', ['They pay the highest dividends of all listed companies', 'They hold the most bonds', 'Their shares never change price'], 'Distant cash flows are discounted more when rates rise.'),
    q('N', 'reasoning', 'Why do higher US rates tend to lift the dollar?', 'Global savers seek the higher returns', ['The Fed fixes the dollar’s value against other currencies', 'Higher rates shrink US exports', 'Foreign rates rise automatically'], 'Higher returns draw money into dollar assets.')
  ]
},
{
  title: 'Limits and Trade-offs', level: 'Applied', minutes: 5,
  objectives: ['Explain trade-offs between the Fed’s goals.', 'Describe supply shocks.', 'Recognise the limits of monetary policy.'],
  intro: 'The Fed’s tools are powerful but blunt. They work on overall demand, not on specific problems, and sometimes the two goals of maximum employment and stable prices pull in opposite directions.',
  sections: [
    {h: 'When goals conflict', blocks: [
      {p: 'Usually, the two goals point the same way: in a downturn, unemployment rises and inflation tends to fall, so cutting rates helps both. But a **supply shock**, such as a sudden jump in energy prices or a disruption to goods production, can raise inflation while slowing growth. Raising rates would fight inflation but add to job losses; cutting would support jobs but risk higher inflation. The Fed must weigh how far each goal is from target and how long the shock may last. There is no rule that settles this automatically, which is why policy statements spend so much time explaining the balance of risks.'},
      {table: {head: ['Situation', 'Inflation', 'Jobs', 'Policy tension'], rows: [['Demand slump', 'Falls', 'Weak', 'Low; cut helps both'], ['Demand boom', 'Rises', 'Strong', 'Low; hike helps both'], ['Supply shock', 'Rises', 'Weak', 'High; goals conflict']]}}
    ]},
    {h: 'What policy can’t do', blocks: [
      {p: 'Monetary policy cannot build factories, train workers or fix broken supply chains. It mainly influences how much people and firms want to spend. It also acts on the whole economy at once, so a rate rise meant to cool one overheated area affects every borrower. Very low rates for long periods may encourage risk-taking and higher debt. Fiscal policy, regulation and private investment all play roles the Fed cannot. For investors, the lesson is that the Fed is a major influence but not all-powerful, and that markets sometimes expect more from it than it can deliver.'},
      chk('Inflation is 4.5% (goal 2%); unemployment is 5% (estimate 4%). Which is further from target?', 'Inflation, by 2.5 points', ['Unemployment, by 1 point', 'Both by exactly 1 point', 'Inflation, by 6.5 points'], ['Unemployment is only 1 point from its level.', 'The gaps are 2.5 and 1 points.', 'That adds the goal to inflation.'], 'Inflation gap 4.5 − 2 = 2.5; unemployment gap 5 − 4 = 1. Inflation is further.')
    ]}
  ],
  terms: [['Supply shock', 'A sudden change in the cost or availability of goods.'], ['Policy trade-off', 'When helping one goal hurts another.'], ['Blunt tool', 'A tool that affects the whole economy at once.']],
  recap: ['Demand shocks rarely create conflict; supply shocks do.', 'The Fed weighs gaps from both goals.', 'Monetary policy can’t fix supply problems.'],
  sources: [SRC.fedGoals, SRC.fedPolicy],
  quiz: [
    q('F', 'concept', 'What is a supply shock?', 'A sudden change in costs or availability of goods', ['A rise in the number of new shares issued by companies', 'A fall in the Fed’s target rate', 'A surge in demand for houses'], 'Supply shocks can push up prices while slowing growth.'),
    q('F', 'concept', 'Why is monetary policy called a blunt tool?', 'It affects the whole economy at once', ['It can only be used once a year at the first meeting', 'It targets one company at a time', 'It is chosen by a coin toss'], 'Rate changes reach every borrower, not just problem areas.'),
    c('A', 'Inflation is 5.2% against a 2% goal. How many points above goal is it?', 'diff', [5.2, 2], 'num1', [7.2, 2.6, 2], ok => `Subtract the goal: 5.2 − 2 = ${ok} points above.`),
    c('A', 'Energy prices jump 40% and energy is 7% of the basket. Roughly how much does this add to the index?', 'product', [0.07, 40], 'num1', [47, 5.7, 0.3], ok => `Weight times change: 0.07 × 40 = about ${ok} points.`),
    q('A', 'scenario', 'An energy shock raises inflation while unemployment climbs. What makes the Fed’s choice hard?', 'Its two goals point in opposite directions', ['Both goals clearly call for rate cuts in this situation', 'Neither goal is affected at all', 'The Fed can lower energy prices'], 'Supply shocks create a real trade-off between the goals.'),
    q('A', 'scenario', 'Factories are shut by a natural disaster and prices rise. Can rate cuts reopen them?', 'No; rates don’t fix supply damage', ['Yes, within a single day if the cut is large enough', 'Yes, if cuts are large enough', 'Yes, but only for exporters'], 'Monetary policy works on demand, not on physical supply.'),
    q('N', 'reasoning', 'Why do demand slumps rarely create a conflict between the Fed’s goals?', 'Falling demand weakens both jobs and inflation', ['Demand slumps always raise inflation sharply at first', 'The Fed ignores slumps', 'Slumps don’t affect jobs'], 'Cutting rates then helps both employment and price stability.'),
    q('N', 'reasoning', 'Why can markets expect more from the Fed than it can deliver?', 'Its tools can’t fix every economic problem', ['The Fed directly controls all prices in the economy', 'It can guarantee share gains', 'It sets every interest rate'], 'Rates influence demand, not supply, debt or productivity directly.')
  ]
},
{
  title: 'Following the Fed as an Investor', level: 'Applied', minutes: 5,
  objectives: ['Know which Fed releases matter.', 'Read a Fed statement for its key messages.', 'Respond to Fed news without overtrading.'],
  intro: 'Fed meetings bring a statement, sometimes projections and a press conference. Knowing what to look for helps you understand market moves without being pushed into hasty decisions.',
  sections: [
    {h: 'What to read', blocks: [
      {p: 'After each FOMC meeting, the Fed releases a **statement** with the decision, a short view of the economy and the reasons. The Chair usually holds a **press conference** the same afternoon. At four meetings a year, participants’ **economic projections**, including the dot plot, are published. **Minutes** of each meeting follow about three weeks later, showing more of the debate. When reading a statement, compare it with the previous one: small changes in wording, such as describing inflation as “elevated” rather than “easing”, often signal shifts in thinking and can move markets more than the decision itself.'},
      {table: {head: ['Release', 'When', 'What to look for'], rows: [['Statement', 'End of each meeting', 'Decision and changed wording'], ['Press conference', 'Same day', 'Tone and guidance'], ['Projections', 'Four times a year', 'Rate path and forecasts'], ['Minutes', 'About three weeks later', 'Range of views']]}}
    ]},
    {h: 'Responding sensibly', blocks: [
      {p: 'Fed days can bring sharp swings in bond yields, shares and the dollar, sometimes reversing within hours. Trying to trade these moves is difficult, as Units 61 to 69 showed. For long-term investors, Fed news is most useful for understanding why markets are moving and for checking whether the plan still fits. Your mix of shares, bonds and cash should already suit a range of rate paths. If rising rates have made bond yields more attractive, a scheduled rebalance may naturally add to bonds. If cash yields fall after cuts, check that you aren’t holding more cash than your plan needs.'},
      chk('A statement changes “inflation remains elevated” to “inflation has eased”. Which direction does this suggest?', 'Toward less restrictive policy', ['Toward much tighter policy', 'No change in thinking at all', 'Toward higher reserve requirements'], ['Easing inflation reduces the need for tighter policy.', 'Changed wording usually signals a shift.', 'Reserve requirements are at zero and not the focus.'], 'Describing inflation as easing hints the Fed sees less need to restrain demand.')
    ]}
  ],
  terms: [['FOMC statement', 'The decision and reasons released after each meeting.'], ['Minutes', 'A detailed record released about three weeks later.'], ['Dot plot', 'Chart of participants’ projected policy rates.']],
  recap: ['Read the statement, press conference, projections and minutes.', 'Compare wording with the last statement.', 'Use Fed news for understanding, not trading.'],
  sources: [SRC.fomc, SRC.fedPolicy],
  quiz: [
    q('F', 'concept', 'About when are FOMC minutes released?', 'About three weeks after the meeting', ['The same minute the meeting ends, alongside the statement', 'Exactly one year after the meeting', 'Only when the Chair retires'], 'Minutes give more detail on the debate, with a delay.'),
    q('F', 'concept', 'How often are FOMC economic projections published?', 'Four times a year', ['At every single meeting', 'Once every five years', 'Only during recessions'], 'Projections, including the dot plot, come at four meetings a year.'),
    c('A', 'You hold $30,000 in cash; your plan needs $18,000. How much is excess cash?', 'diff', [30000, 18000], 'usd', [48000, 18000, 1.7], ok => `Subtract what the plan needs: 30,000 − 18,000 = ${ok}.`),
    c('A', 'Bonds drift from a 40% target to 34% after rates rise. How many points below target?', 'diff', [40, 34], 'num1', [74, 34, 1.2], ok => `Subtract: 40 − 34 = ${ok} points below target.`),
    q('A', 'scenario', 'Shares jump on Fed day, then fall back by the close. What fits for a long-term investor?', 'Note it and keep the plan', ['Trade every swing on Fed days', 'Sell everything before each meeting', 'Buy on margin after each statement'], 'Fed-day swings often reverse and are hard to trade profitably.'),
    q('A', 'scenario', 'After rate cuts, your cash earns much less, and you hold far more than your plan needs. What fits?', 'Move excess cash back in line with the plan', ['Keep it all, since cash never loses', 'Put it all into one share at once', 'Wait for rates to rise again first'], 'Cash above plan needs can drag on long-term returns.'),
    q('N', 'reasoning', 'Why can a wording change move markets more than the rate decision?', 'It hints at the future path of rates', ['Words in the statement are legally binding on all banks', 'The decision is kept secret', 'Markets ignore rate decisions'], 'Expected future rates matter more than a widely expected move.'),
    q('N', 'reasoning', 'Why should a portfolio already suit a range of rate paths?', 'Nobody can predict the path reliably', ['The Fed publishes a guaranteed path for rates each year', 'Rates never change in practice', 'Bonds are immune to rate changes'], 'A plan built for many outcomes avoids betting on forecasts.')
  ]
},
{
  title: 'Practice: A Fed Meeting Review', level: 'Applied', minutes: 5,
  objectives: ['Summarise a Fed decision in plain language.', 'Trace likely effects on your holdings.', 'Decide whether any action is needed.'],
  intro: 'In this practice, you will review a Federal Reserve meeting, real or from the example in this lesson, summarise what changed, trace the likely effects on different holdings and check whether your plan calls for any action.',
  sections: [
    {h: 'Summarise the meeting', blocks: [
      {p: 'Use the latest FOMC statement from the Federal Reserve’s website, or this example: the FOMC held its target range at 4.25% to 4.50%, described inflation as “somewhat elevated”, and the median projection showed two cuts next year, down from three. Write three lines: **what was decided**, **what changed** in wording or projections compared with last time, and **what it suggests** about the path of rates. In the example, holding rates with fewer projected cuts suggests rates may stay higher for longer than expected. Remember projections are not promises.'},
      {table: {head: ['Item', 'Example'], rows: [['Decision', 'Range held at 4.25%–4.50%'], ['Changed wording', 'Inflation “somewhat elevated”'], ['Projections', 'Two cuts next year, down from three'], ['Implication', 'Rates may stay higher for longer']]}}
    ]},
    {h: 'Trace and decide', blocks: [
      {p: 'Now trace likely effects. Fewer expected cuts may push up bond yields a little, lowering long bond prices; cash yields stay higher for longer; rate-sensitive shares may be pressured. In TradeQuest, look at your practice portfolio and note which holdings might be most affected, keeping in mind the simulated market does not follow real Fed decisions. Then check your plan: is your allocation within its ranges? If yes, no action. Record the review in your journal. After a few meetings, compare your notes with what actually happened to see how often reactions faded.'},
      chk('From a 4.375% midpoint, projections show 3 cuts of 25 basis points. What midpoint is implied?', '3.625%', ['3.375%', '4.125%', '1.375%'], ['That assumes four cuts.', 'That assumes one cut.', 'That cuts 3 full points.'], '3 × 0.25 = 0.75 point; 4.375 − 0.75 = 3.625%.')
    ]}
  ],
  terms: [['Median projection', 'The middle value of participants’ projections.'], ['Midpoint', 'The middle of the target range.'], ['Higher for longer', 'Rates staying high longer than expected.']],
  recap: ['Write what was decided, what changed and what it suggests.', 'Trace effects on bonds, cash and shares.', 'Act only if the plan’s ranges are breached.'],
  sources: [SRC.fomc, SRC.fedPolicy, SRC.rateRisk],
  quiz: [
    q('F', 'concept', 'Which three lines does the meeting summary include?', 'What was decided, what changed, what it suggests', ['Who attended, what they wore, where they met', 'Which shares rose, fell and stayed flat', 'The Chair’s age, title and home town'], 'The summary focuses on the decision and its implications.'),
    q('F', 'concept', 'Does the TradeQuest simulated market follow real Fed decisions?', 'No; it is simulated', ['Yes, within the same minute', 'Yes, but a day later', 'Only on meeting days'], 'Practice prices are simulated and don’t track real policy.'),
    c('A', 'A target range is 4.25% to 4.50%. What is its midpoint?', 'weighted', [[[1, 4.25], [1, 4.5]]], 'pct3', [4.25, 4.5, 8.75], ok => `Average the two ends: (4.25 + 4.50) ÷ 2 = ${ok}.`),
    c('A', 'Projected cuts fall from 3 to 2, at 25 basis points each. How many fewer basis points of cuts?', 'product', [1, 25], 'int', [75, 50, 125], ok => `One fewer cut of 25 basis points: 1 × 25 = ${ok}.`),
    q('A', 'scenario', 'Fewer cuts are projected. Which holding is likely most pressured?', 'Long-term fixed-rate bonds', ['Money market funds', 'Short-term savings', 'Treasury bills maturing soon'], 'Higher expected rates weigh most on long bond prices.'),
    q('A', 'scenario', 'After the review, your allocation is within its ranges. What fits?', 'Record the review and take no action', ['Rebalance fully anyway', 'Move to all cash until the next meeting', 'Buy the most rate-sensitive share'], 'If ranges hold, the plan calls for no change.'),
    q('N', 'reasoning', 'Why compare notes with later outcomes after several meetings?', 'It shows how often first reactions faded', ['Notes accurately predict the next decision of the committee', 'The Fed reviews investor notes', 'Outcomes are always the same'], 'Looking back builds calm judgement about Fed news.'),
    q('N', 'reasoning', 'Why treat the median projection as a guide, not a promise?', 'Projections change as the data changes', ['The median is chosen at random from the projections', 'Projections are legally binding', 'Only one participant projects rates'], 'The Fed adjusts its path as the economy evolves.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which body sets US monetary policy?', 'The Federal Open Market Committee', ['The Treasury Department', 'The Securities and Exchange Commission', 'The House of Representatives'], 'The FOMC sets the target range and other policy decisions.'),
  x(1, 'N', 'reasoning', 'Why is the Fed designed to be independent in policy decisions?', 'To focus on long-run goals over politics', ['To avoid publishing any of its decisions to the public', 'To set tax rates without Congress', 'To guarantee share prices rise'], 'Independence helps the Fed take unpopular steps when needed.'),
  xc(2, 'A', 'The range is 5.25% to 5.50%. The Fed cuts by 50 basis points. What is the new lower end?', 'diff', [5.25, 0.5], 'pct2', [5, 5.2, 0.25], ok => `50 basis points is 0.5 point: 5.25 − 0.50 = ${ok}.`),
  x(2, 'F', 'concept', 'Which rate is the federal funds rate?', 'The overnight rate for lending reserves between banks', ['The rate on every mortgage', 'The yield on 30-year bonds', 'The rate on savings bonds'], 'The FOMC sets a target range for this overnight rate.'),
  xc(3, 'A', 'The Fed lets $50 billion a month mature for 10 months. How much does its balance sheet shrink?', 'product', [50, 10], 'int', [60, 5, 5000], ok => `Multiply monthly run-off by months: 50 × 10 = ${ok} billion.`),
  x(3, 'F', 'concept', 'What is quantitative tightening?', 'Shrinking the Fed’s securities holdings', ['Raising taxes on bank profits to shrink their lending', 'Buying more long-term bonds', 'Cutting the policy rate to zero'], 'QT removes some of the support QE gave to long-term rates.'),
  x(4, 'A', 'scenario', 'A sound bank needs cash for a day after large withdrawals. Where can it borrow from the Fed?', 'The discount window', ['The dot plot', 'The FOMC minutes', 'The reserve requirement'], 'The discount window is the Fed’s backstop lending facility.'),
  x(4, 'F', 'concept', 'What is forward guidance?', 'Fed communication about likely future policy', ['A broker’s forecast of share prices for the coming year', 'A rule requiring future rate hikes', 'A bank’s yearly lending plan'], 'Guidance shapes expectations of future rates.'),
  xc(5, 'A', 'A $250,000 mortgage’s rate rises 1.5 points. Roughly how much more interest in year one?', 'share', [250000, 1.5], 'usd', [375, 37500, 251500], ok => `Take 1.5% of $250,000: 250,000 × 0.015 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why must the Fed act on forecasts rather than wait for proof?', 'Policy affects the economy with long lags', ['Proof of any change is never published by anyone', 'Forecasts are always correct', 'Policy works the same day'], 'Waiting for proof would mean acting too late.'),
  xc(6, 'A', 'The policy rate is 3.75% and expected inflation 2.25%. Roughly what is the real rate?', 'diff', [3.75, 2.25], 'num1', [6, 1.7, 2.3], ok => `Subtract expected inflation: 3.75 − 2.25 = ${ok}%.`),
  x(6, 'N', 'reasoning', 'Why does central bank credibility lower the cost of fighting inflation?', 'Expectations stay near the goal', ['It lets the bank fix wages across the whole economy', 'It removes the need for data', 'It makes rate hikes illegal'], 'Anchored expectations make price jumps less likely to persist.'),
  xc(7, 'A', 'A bond fund has a duration of 5. Rates rise 0.8 point. Roughly what is the price change?', 'product', [5, -0.8], 'num1', [4, -0.2, -5.8], ok => `Multiply duration by the change: 5 × −0.8 = about ${ok}%.`),
  x(7, 'A', 'scenario', 'The Fed raises rates exactly as expected and yields barely move. Why?', 'The move was already priced in', ['Bond markets were closed', 'Yields never respond to rates', 'The hike was not announced'], 'Markets react mainly to surprises and changes in the expected path.'),
  x(8, 'F', 'concept', 'Which situation most often creates a conflict between the Fed’s goals?', 'A supply shock', ['A demand slump', 'A demand boom', 'A calm economy'], 'Supply shocks can raise inflation while weakening jobs.'),
  x(8, 'N', 'reasoning', 'Why can’t rate cuts fix a broken supply chain?', 'Rates influence demand, not physical supply', ['Cuts are too small to matter', 'Supply chains are run day to day by the Fed', 'Cuts only affect bonds'], 'Monetary policy can’t build factories or ship goods.'),
  x(9, 'F', 'concept', 'What should you compare when reading a new FOMC statement?', 'Its wording with the previous statement', ['Its length with the statement from a year earlier', 'Its date with last year’s', 'Its font with older ones'], 'Small wording changes often signal shifts in thinking.'),
  xc(9, 'A', 'Your cash is $24,000 and your plan needs $15,000. How much is excess?', 'diff', [24000, 15000], 'usd', [39000, 15000, 1.6], ok => `Subtract the plan’s need: 24,000 − 15,000 = ${ok}.`),
  xc(10, 'A', 'From a 4.125% midpoint, projections show 2 cuts of 25 basis points. What midpoint is implied?', 'diff', [4.125, 0.5], 'pct3', [3.875, 4.625, 2.125], ok => `2 × 0.25 = 0.5 point; 4.125 − 0.5 = ${ok}.`),
  x(10, 'N', 'reasoning', 'After a Fed review, when should a long-term investor act?', 'Only if the plan’s ranges are breached', ['After every single meeting, whatever was decided', 'Whenever markets move sharply', 'Whenever the dot plot changes'], 'The plan, not each meeting, decides when to rebalance.')
];

module.exports = {unit: 71, tier: 'compact', status: 'complete', title: 'Federal Reserve Policy and Monetary Economics', lessons, exam, sources: SRC};
