/* Unit 35: Intrinsic Value and Discounted Cash Flow (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - Compound interest: money grows by earning returns on earlier returns (Investor.gov, Compound Interest).
   - Free cash flow is built from the cash flow statement (SEC, Beginners' Guide to Financial Statements; FINRA,
     Using Financial Statements to Evaluate Investment Opportunities).
   - Stocks carry risk and no guaranteed return (Investor.gov, Stocks FAQs).
   Present value = future amount / (1 + r)^n, the growing-perpetuity terminal value FCF x (1 + g) / (r - g), and
   the steps from enterprise value to value per share are standard finance arithmetic. No real discount rates or
   market data are cited. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('compound', 'finStatements', 'finraStatements', 'stocks');

const lessons = [
{
  title: 'What Intrinsic Value Means', level: 'Foundational', minutes: 6,
  objectives: ['Define intrinsic value.', 'Explain why it comes from future cash.', 'Compare it with ratio-based valuation.'],
  intro: 'Ratios tell you whether a share looks cheap or expensive compared with others. Intrinsic value asks a deeper question: based on the cash this business will produce, what is it actually worth?',
  sections: [
    {h: 'Value from future cash', blocks: [
      {p: '**Intrinsic value** is an estimate of what a business is worth based on the cash it will produce for its owners over its life. Owning a business is like owning a money machine: what it is worth depends on how much cash it will pay out, when, and how sure you can be of it.'},
      {p: 'The main method is called **discounted cash flow (DCF)**. You estimate future free cash flows, convert each one into today’s dollars, and add them up. Later lessons show each step.'},
      {table: {head: ['Approach', 'Question it answers'], rows: [['Ratios (P/E, EV/EBITDA…)', 'Is the price high or low compared with peers?'], ['Intrinsic value (DCF)', 'What is the business worth on its own cash?']]}}
    ]},
    {h: 'Why it complements ratios', blocks: [
      {p: 'Ratios can mislead if a whole industry is overpriced or underpriced: a firm can look cheap next to expensive peers and still be expensive. Intrinsic value doesn’t depend on what others are paying, so it can catch that.'},
      {p: 'But intrinsic value depends on your assumptions about growth, margins and risk. Change them slightly and the answer can move a lot. That is why careful investors treat a DCF as a range, compare it with ratio-based views, and still insist on a margin of safety before buying.'},
      chk('A firm looks cheap next to peers, but the whole industry is very expensive. Which approach helps most?', 'Intrinsic value', ['Peer P/E only', 'The share price alone', 'The logo'], ['Peer ratios inherit the industry’s high prices.', 'Price alone says nothing about worth.', 'Logos carry no valuation information.'], 'Intrinsic value rests on the firm’s own cash, not on what others are paying.')
    ]}
  ],
  terms: [['Intrinsic value', 'What a business is worth based on its future cash.'], ['Discounted cash flow (DCF)', 'Valuing future cash by converting it into today’s dollars.'], ['Assumption', 'An estimate you choose, such as a growth rate.']],
  recap: ['Intrinsic value comes from future cash for owners.', 'DCF converts future cash into today’s dollars.', 'Results depend heavily on assumptions.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is intrinsic value based on?', 'Future cash for owners', ['Yesterday’s closing share price', 'The number of staff', 'The logo’s color'], 'It estimates worth from the cash a business will produce.'),
    q('F', 'concept', 'What does DCF stand for?', 'Discounted cash flow', ['Direct cost factor', 'Debt and cash fund', 'Daily closing figure'], 'DCF converts future cash flows into today’s dollars.'),
    c('A', 'A DCF gives $50 a share and the price is $40. What is the margin of safety?', 'pctOf', [10, 50], 'pct1', [25, 80, 10], ok => `Divide the gap by value: (50 − 40) ÷ 50 = ${ok} of cushion.`),
    c('A', 'A DCF gives $30 a share and the price is $45. By what percent does price exceed value?', 'pctChange', [30, 45], 'pct1', [33.3, 15, 150], ok => `Change ÷ value: (45 − 30) ÷ 30 = ${ok} above the estimate.`),
    q('A', 'scenario', 'Small changes in growth move a DCF from $40 to $70. What is wise?', 'Treat it as a range', ['Trust the highest value', 'Ignore growth', 'Pick one value at random'], 'Sensitivity to assumptions means a range is more honest.'),
    q('A', 'scenario', 'A share looks fair on ratios but far above its DCF value. What should you do?', 'Check both sets of assumptions', ['Ignore the DCF and trust the ratios only', 'Buy at once', 'Ignore ratios'], 'When methods disagree, look for the reason.'),
    q('N', 'reasoning', 'Why can peer ratios mislead in an overpriced industry?', 'Peers are overpriced too', ['Peers never change', 'Ratios ignore price', 'Industries have no peers'], 'Looking cheap against expensive peers can still be expensive.'),
    q('N', 'reasoning', 'Why keep a margin of safety even with a DCF?', 'Assumptions can be wrong', ['DCF values are always exactly right', 'It lowers taxes', 'It raises cash flow'], 'A cushion protects you when estimates prove too hopeful.')
  ]
},
{
  title: 'A Dollar Later Is Worth Less', level: 'Foundational', minutes: 6,
  objectives: ['Explain why future cash is worth less today.', 'Calculate the present value of one future amount.', 'See how time and rate affect value.'],
  intro: 'Would you rather have $100 today or $100 in five years? Today, because you could invest it and have more later. That simple idea is the heart of every DCF.',
  sections: [
    {h: 'Present value', blocks: [
      {p: 'Money today can earn a return, so a dollar received later is worth less than a dollar now. **Present value (PV)** is what a future amount is worth today, given a yearly rate of return you could otherwise earn. To find it, divide the future amount by (1 + rate) once for each year you must wait.'},
      {table: {head: ['$100 received in…', 'PV at 8% a year'], rows: [['1 year', '$92.59'], ['5 years', '$68.06'], ['10 years', '$46.32'], ['20 years', '$21.45']]}}
    ]},
    {h: 'Time and rate', blocks: [
      {p: 'Two things shrink present value: waiting longer and using a higher rate. At 8%, $100 due in 20 years is worth only about $21 today. At 12% it would be worth even less.'},
      {p: 'This is the reverse of compounding, which you met earlier: compounding grows money forward in time, and discounting brings future money back to today. In a business valuation, the same rule applies to every year of expected cash. Cash expected soon counts for much more than cash expected decades away, which is why fast-growing firms whose cash lies far ahead are so sensitive to the rate you choose.'},
      chk('What is $100 received in one year worth today at 8%?', '$92.59', ['$108.00', '$92.00', '$100.00'], ['$108.00 grows the money forward instead.', '$92.00 subtracts 8 dollars, not discounting.', '$100.00 ignores the time value of money.'], 'Divide by 1.08: $100 ÷ 1.08 = $92.59 in today’s money.')
    ]}
  ],
  terms: [['Present value (PV)', 'What a future amount is worth today.'], ['Discounting', 'Converting future money into today’s value.'], ['Time value of money', 'The idea that money now is worth more than later.']],
  recap: ['Future cash is worth less than cash now.', 'PV = future amount ÷ (1 + rate) for each year.', 'Longer waits and higher rates lower PV.'],
  sources: [SRC.compound, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Why is $100 today worth more than $100 later?', 'It can earn a return now', ['Prices never change over time', 'Later money is fake', 'Taxes vanish'], 'Money today can be invested now and grow, so it is worth more.'),
    q('F', 'concept', 'What does discounting do?', 'Brings future money to today', ['Grows today’s money forward in time', 'Adds a fee', 'Removes taxes'], 'Discounting is compounding in reverse, from the future back to today.'),
    c('A', 'What is $1,000 received in 5 years worth today at 8%?', 'pv', [1000, 8, 5], 'usd2', [600, 1469.33, 920], ok => `Divide by 1.08 five times: $1,000 ÷ 1.08⁵ = ${ok}.`),
    c('A', 'What is $500 received in 3 years worth today at 10%?', 'pv', [500, 10, 3], 'usd2', [350, 665.5, 454.55], ok => `Divide by 1.10 three times: $500 ÷ 1.10³ = ${ok}.`),
    q('A', 'scenario', 'You raise the discount rate from 8% to 12%. What happens to present values?', 'They fall', ['They rise', 'No change', 'They double'], 'A higher rate shrinks the value of future money more.'),
    q('A', 'scenario', 'Firm A’s cash comes mostly in 2 years, Firm B’s in 20. Whose value is more rate-sensitive?', 'Firm B', ['Firm A', 'Equal', 'Neither'], 'Cash far in the future is discounted much more heavily.'),
    q('N', 'reasoning', 'How does discounting relate to compounding?', 'It is the reverse', ['It is exactly the same thing', 'It is unrelated', 'It adds interest'], 'Compounding moves money forward; discounting moves it back.'),
    q('N', 'reasoning', 'Why does distant cash count for less in a DCF?', 'It is discounted more years', ['Distant cash is never actually paid', 'It is taxed more', 'It is smaller by law'], 'Each extra year of waiting divides by another (1 + rate).')
  ]
},
{
  title: 'Choosing a Discount Rate', level: 'Foundational', minutes: 7,
  objectives: ['Explain what a discount rate represents.', 'Link the rate to risk.', 'See how the rate changes value.'],
  intro: 'The discount rate is the yearly return you require for waiting and for taking risk. It is one of the most important choices in a DCF, and one of the hardest to pin down.',
  sections: [
    {h: 'Your required return', blocks: [
      {p: 'The **discount rate** is the yearly return you need to make an investment worthwhile. It has two parts: a return for waiting, which is roughly what a safe investment such as a government bond pays, and an extra return for risk, often called a **risk premium**. Riskier businesses need higher rates.'},
      {table: {head: ['Fictional firm', 'Risk', 'Discount rate used'], rows: [['Halden Utility', 'Low: steady demand', '7%'], ['Arden Foods', 'Medium', '9%'], ['Lumora Bio', 'High: unproven drugs', '14%']]}}
    ]},
    {h: 'How much it matters', blocks: [
      {p: 'A higher discount rate lowers present values, so the same expected cash is worth less for a riskier business. A cash flow of $100 a year for 10 years is worth about $702 today at 7%, but only about $522 at 14%.'},
      {p: 'Professionals use formal models to set the rate, but for learning, a sensible range and consistent use matter more than precision. Use a higher rate for businesses that are younger, more indebted or more cyclical. Never lower the rate just to make a DCF give the answer you want. When interest rates in the economy rise, required returns tend to rise too, which lowers intrinsic values.'},
      chk('Which firm deserves the highest discount rate?', 'An unproven biotech', ['A steady utility', 'A food maker', 'A government bond'], ['Utilities have steady, predictable cash.', 'Food makers face moderate risk.', 'Government bonds are the low-risk benchmark.'], 'Higher risk means you need a higher return, so a higher discount rate.')
    ]}
  ],
  terms: [['Discount rate', 'The yearly return you require for waiting and risk.'], ['Risk premium', 'Extra return demanded for taking more risk.'], ['Required return', 'The minimum return that makes an investment worthwhile.']],
  recap: ['Discount rate = return for waiting + risk premium.', 'Riskier firms need higher rates.', 'Don’t bend the rate to get a desired answer.'],
  sources: [SRC.compound, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does the discount rate represent?', 'Your required return', ['The firm’s yearly tax rate', 'The dividend', 'The share count'], 'It is the yearly return you need to justify the investment.'),
    q('F', 'concept', 'In a discount rate, what is the risk premium?', 'Extra return for risk', ['A fee charged by the bank', 'A tax refund', 'A free share'], 'It is the added return investors want above a safe rate.'),
    c('A', 'A safe rate is 4% and the risk premium is 5%. What is the discount rate?', 'sum', [4, 5], 'pct1', [1, 20, 0.9], ok => `Add the two parts: 4% + 5% = ${ok} required each year.`),
    c('A', 'What is $1,000 received in 10 years worth today at 14%?', 'pv', [1000, 14, 10], 'usd2', [140, 600, 3707.22], ok => `Divide by 1.14 ten times: $1,000 ÷ 1.14¹⁰ = ${ok}.`),
    q('A', 'scenario', 'A firm takes on heavy new debt. What should happen to its discount rate?', 'It should rise', ['It should fall', 'No change', 'It becomes zero'], 'More debt means more risk, so a higher required return.'),
    q('A', 'scenario', 'Omar lowers his rate from 10% to 5% so a DCF matches the price. What is wrong?', 'He bent the rate to fit', ['Nothing at all, that is fine', 'Rates must be 0%', 'DCFs ignore rates'], 'Choosing a rate to reach a target defeats the purpose.'),
    q('N', 'reasoning', 'Why does a higher discount rate lower value?', 'Future cash is shrunk more', ['It raises the firm’s cash flow', 'It lowers taxes', 'It removes risk'], 'Dividing by a bigger (1 + rate) each year makes PV smaller.'),
    q('N', 'reasoning', 'Why do rising interest rates tend to lower intrinsic values?', 'Required returns rise', ['Cash flows double', 'Risk vanishes for firms', 'Shares split'], 'Higher safe rates lift the rate used to discount future cash.')
  ]
},
{
  title: 'Projecting Free Cash Flow', level: 'Applied', minutes: 7,
  objectives: ['Build a simple five-year cash flow projection.', 'Base growth on the business’s history and outlook.', 'Keep projections realistic.'],
  intro: 'A DCF starts with a forecast of free cash flow. You don’t need a giant spreadsheet: a few years of sensible growth, based on what you know about the business, is enough to learn the method.',
  sections: [
    {h: 'A five-year forecast', blocks: [
      {p: 'Start from the latest free cash flow, ideally an average of recent years to smooth out swings. Choose a growth rate for the next five years based on past growth, the sources of that growth, and the outlook for the industry. Then grow the cash flow year by year.'},
      {table: {head: ['Fictional firm: Wren Outfitters', 'Free cash flow', 'Growth'], rows: [['Latest (Year 0)', '$80M', '—'], ['Year 1', '$88M', '10%'], ['Year 2', '$96.8M', '10%'], ['Year 3', '$106.5M', '10%'], ['Year 4', '$117.1M', '10%'], ['Year 5', '$128.8M', '10%']]}}
    ]},
    {h: 'Staying realistic', blocks: [
      {p: 'Two common mistakes are using a growth rate far above anything the company has achieved, and assuming high growth for too long. Many analysts let growth fade, for example from 10% in the early years toward a lower rate later.'},
      {p: 'Make sure growth in cash flow fits the rest of your story. If you expect sales to grow 5% a year, cash flow growing 15% a year implies margins rising sharply, which you should be able to explain. Also remember that growth usually needs investment: more stores, more equipment, more staff. Cash spent on that growth reduces free cash flow in the meantime.'},
      chk('Wren’s free cash flow is $80M and grows 10% a year. What is it after one year?', '$88M', ['$90M', '$800M', '$80.1M'], ['$90M adds $10M, not 10%.', '$800M multiplies by 10.', '$80.1M adds a tenth of a dollar.'], 'Multiply by 1.10: $80M × 1.10 = $88M of free cash flow.')
    ]}
  ],
  terms: [['Forecast period', 'The years for which you project cash flow in detail.'], ['Growth fade', 'Letting growth slow over the forecast.'], ['Base-year cash flow', 'The starting free cash flow for a projection.']],
  recap: ['Start from an average of recent free cash flow.', 'Grow it at a rate that fits the business.', 'Let high growth fade, and remember growth needs investment.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does a DCF forecast first?', 'Free cash flow', ['The share price', 'The logo', 'Names of the staff'], 'A DCF begins with projected free cash flow.'),
    q('F', 'concept', 'Why start from an average of recent years?', 'To smooth out swings', ['To raise the growth rate', 'To lower taxes', 'Recent years are always exact'], 'One unusual year can distort the starting point.'),
    c('A', 'Free cash flow is $80 million and grows 10% a year. What is it after 5 years, in millions?', 'fv', [80, 0.1, 5], 'num1', [120, 88, 400], ok => `Compound for five years: 80 × 1.10⁵ = ${ok} million.`),
    c('A', 'Free cash flow is $50 million and grows 6% a year. What is it after 3 years, in millions?', 'fv', [50, 0.06, 3], 'num1', [59, 53, 150], ok => `Compound for three years: 50 × 1.06³ = ${ok} million.`),
    q('A', 'scenario', 'Sales are forecast to grow 4% but cash flow 20% a year. What should you check?', 'Whether margins can rise that much', ['Nothing at all', 'The CEO’s age', 'Only the logo'], 'Cash growing far faster than sales needs a margin explanation.'),
    q('A', 'scenario', 'A firm grew cash flow 30% last year. Should you assume 30% for ten years?', 'No, let growth fade', ['Yes, always assume it lasts', 'Assume 60%', 'Assume it’s fixed'], 'High growth rarely lasts; a fading rate is more realistic.'),
    q('N', 'reasoning', 'Why does growth often reduce free cash flow at first?', 'Growth needs investment', ['Growth costs nothing to fund', 'Sales fall', 'Taxes vanish'], 'Building capacity costs cash before it pays back.'),
    q('N', 'reasoning', 'Why should cash flow growth fit your sales story?', 'The parts must be consistent', ['Cash flow and sales never relate', 'It raises value', 'It is required by law'], 'Inconsistent forecasts hide unrealistic assumptions.')
  ]
},
{
  title: 'Discounting the Forecast', level: 'Applied', minutes: 7,
  objectives: ['Discount each forecast year to today.', 'Add the present values.', 'See how near-term cash compares with later cash.'],
  intro: 'With a forecast in hand, the next step is to bring each year’s cash back to today using the discount rate. Adding those present values gives the value of the forecast years.',
  sections: [
    {h: 'Year by year', blocks: [
      {p: 'For each year, divide the forecast cash flow by (1 + discount rate) raised to the number of years away. Then add up the results. The total is the present value of the forecast period.'},
      {table: {head: ['Fictional firm: Wren Outfitters (rate 9%)', 'Cash flow', 'Present value'], rows: [['Year 1', '$88.0M', '$80.7M'], ['Year 2', '$96.8M', '$81.5M'], ['Year 3', '$106.5M', '$82.2M'], ['Year 4', '$117.1M', '$83.0M'], ['Year 5', '$128.8M', '$83.7M'], ['Total, years 1–5', '', '$411.1M']]}}
    ]},
    {h: 'What the numbers show', blocks: [
      {p: 'Wren’s cash flow grows 10% a year while the rate is 9%, so each year’s present value creeps up only slightly. If growth were below the discount rate, the present values would shrink each year.'},
      {p: 'For most healthy companies, the five forecast years make up only part of total value. The business is expected to keep producing cash long after year five, and that later cash, called the terminal value, is the subject of the next lesson. Keep the forecast years and the terminal value separate, so you can see how much of the answer depends on the distant future.'},
      chk('Year 1 cash flow is $88M and the rate is 9%. What is its present value?', '$80.7M', ['$95.9M', '$79.0M', '$88.0M'], ['$95.9M grows the cash forward instead.', '$79.0M subtracts $9M rather than discounting.', '$88.0M ignores discounting entirely.'], 'Divide by 1.09: $88M ÷ 1.09 ≈ $80.7M in today’s money.')
    ]}
  ],
  terms: [['Discount factor', 'The amount each year’s cash is divided by.'], ['Present value of the forecast', 'The sum of each forecast year’s present value.'], ['Terminal value', 'The value of all cash beyond the forecast period.']],
  recap: ['Divide each year’s cash by (1 + rate) for each year away.', 'Add them for the forecast’s present value.', 'Most value often lies beyond the forecast.'],
  sources: [SRC.compound, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How do you value the forecast years?', 'Discount and add them', ['Multiply them all together', 'Ignore them', 'Use the share price'], 'Each year is converted to today’s dollars, then summed.'),
    q('F', 'concept', 'What is terminal value?', 'Value of cash after the forecast', ['Year 1 cash', 'The share price', 'Total debt'], 'It captures all cash expected beyond the forecast years.'),
    c('A', 'Year 3 cash flow is $106.5 million and the rate is 9%. What is its PV in millions?', 'pv', [106.5, 9, 3], 'num1', [97.7, 137.9, 77.6], ok => `Divide by 1.09 three times: 106.5 ÷ 1.09³ = ${ok} million.`),
    c('A', 'The five yearly PVs are 80.7, 81.5, 82.2, 83.0 and 83.7 (millions). What is the total?', 'sum', [80.7, 81.5, 82.2, 83, 83.7], 'num1', [83.7, 82.2, 328.4], ok => `Add the five present values: ${ok} million for years 1–5.`),
    q('A', 'scenario', 'Growth is 5% and the discount rate 9%. How do yearly PVs change over time?', 'They shrink each year', ['They grow larger every year', 'They stay equal', 'They double'], 'When growth is below the rate, each later PV is smaller.'),
    q('A', 'scenario', 'Terminal value makes up 80% of a DCF. What should you note?', 'Value relies on the far future', ['The forecast is all that matters', 'DCF is wrong', 'Value is certain'], 'A large terminal share means distant assumptions drive the answer.'),
    q('N', 'reasoning', 'Why keep forecast value and terminal value separate?', 'To see what drives the answer', ['To raise the final value', 'It is required by law', 'To hide risk'], 'It shows how much depends on distant, uncertain years.'),
    q('N', 'reasoning', 'Why do later years’ PVs barely rise when growth slightly beats the rate?', 'Growth and discounting nearly cancel', ['Growth is zero', 'Rates are zero', 'Cash is fixed'], 'Cash grows almost as fast as the discounting shrinks it.')
  ]
},
{
  title: 'Terminal Value', level: 'Applied', minutes: 7,
  objectives: ['Calculate a simple terminal value.', 'Choose a sensible long-run growth rate.', 'Discount the terminal value to today.'],
  intro: 'A healthy business is expected to keep producing cash for decades. Rather than forecasting every year, a DCF captures everything after the forecast period in one number: the terminal value.',
  sections: [
    {h: 'A growing stream of cash', blocks: [
      {p: 'A common method assumes that after the forecast, cash flow grows at a steady long-run rate forever. The **terminal value** at the end of year 5 is next year’s cash flow divided by (discount rate − long-run growth). Then discount that amount back five years like any other cash flow.'},
      {table: {head: ['Fictional firm: Wren Outfitters', 'Amount'], rows: [['Year 5 cash flow', '$128.8M'], ['Year 6 cash flow at 3% growth', '$132.7M'], ['Discount rate − growth', '9% − 3% = 6%'], ['Terminal value at year 5', '$132.7M ÷ 0.06 = $2,212M'], ['Present value today (÷ 1.09⁵)', 'about $1,437M']]}}
    ]},
    {h: 'Choosing the long-run rate', blocks: [
      {p: 'The long-run growth rate should be modest, because no company can grow faster than the whole economy forever. Analysts often use a rate near long-run inflation or long-run economic growth, typically a low single-digit percent. It must also be below the discount rate, or the formula breaks.'},
      {p: 'Small changes here have big effects. At 4% growth instead of 3%, Wren’s terminal value would rise by about a fifth. Because terminal value often makes up well over half of a DCF, be conservative and test a few rates. A cross-check: divide the terminal value by year-5 cash flow and ask whether that multiple looks sensible compared with today’s ratios.'},
      chk('Year 6 cash flow is $132.7M, the rate 9% and growth 3%. What is the terminal value?', 'About $2,212M', ['About $1,474M', 'About $4,423M', 'About $1,194M'], ['$1,474M divides by 9%, ignoring growth.', '$4,423M divides by 3% only.', '$1,194M multiplies instead of dividing.'], 'Divide by (9% − 3%): $132.7M ÷ 0.06 ≈ $2,212M at year 5.')
    ]}
  ],
  terms: [['Terminal value', 'The value at the forecast’s end of all later cash.'], ['Long-run growth rate', 'A modest, steady growth rate assumed forever.'], ['Growing perpetuity', 'A stream of cash growing at a fixed rate forever.']],
  recap: ['Terminal value = next cash flow ÷ (rate − growth).', 'Long-run growth must be modest and below the rate.', 'Discount the terminal value back to today.'],
  sources: [SRC.compound, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Why must long-run growth be modest?', 'No firm outgrows the economy forever', ['It is a rule in the tax law', 'Growth is always zero', 'It raises value'], 'Permanent fast growth would make one firm bigger than the economy.'),
    q('F', 'concept', 'What must long-run growth be below?', 'The discount rate', ['Zero percent', 'The share price', 'The firm’s yearly tax rate'], 'If growth equals or beats the rate, the formula breaks.'),
    c('A', 'Next year’s cash flow is $105M, the rate 10% and growth 5%. What is the terminal value in millions?', 'ratio', [105, 0.05], 'int', [1050, 700, 5], ok => `Divide by (10% − 5%): 105 ÷ 0.05 = ${ok} million.`),
    c('A', 'A terminal value of $2,211M is due in 5 years. What is its PV at 9%, in millions?', 'pv', [2211, 9, 5], 'int', [2011, 3402, 1990], ok => `Divide by 1.09 five times: 2,211 ÷ 1.09⁵ = ${ok} million.`),
    q('A', 'scenario', 'An analyst uses 8% growth forever with a 9% rate. What is the problem?', 'Growth is far too high', ['Nothing at all, it is fine', 'The rate is too high', 'Growth is too low'], 'Growth near the rate inflates value and is unrealistic.'),
    q('A', 'scenario', 'Terminal value equals 40× year-5 cash flow, while peers trade at 15×. What is fair?', 'The assumption looks stretched', ['It is conservative', 'It is certain', 'Peers don’t matter'], 'A multiple far above today’s norms suggests hopeful inputs.'),
    q('N', 'reasoning', 'Why is terminal value so sensitive to growth?', 'It divides by a small gap', ['It ignores growth completely', 'It is always fixed', 'It is never discounted'], 'Rate minus growth is small, so small changes move it a lot.'),
    q('N', 'reasoning', 'Why discount the terminal value?', 'It arrives in the future', ['It is already today’s money', 'It is taxed', 'It is a loan'], 'The terminal value sits at the end of the forecast, not today.')
  ]
},
{
  title: 'From Business Value to Share Value', level: 'Applied', minutes: 7,
  objectives: ['Turn a DCF into enterprise value.', 'Move from enterprise value to equity value.', 'Calculate value per share.'],
  intro: 'A DCF of free cash flow values the whole business, for lenders and owners together. To find what one share is worth, you subtract what lenders are owed and divide by the number of shares.',
  sections: [
    {h: 'Three steps', blocks: [
      {p: 'First, add the present value of the forecast years to the present value of the terminal value. This gives the **enterprise value** of the business. Second, subtract net debt (debt minus cash) to get **equity value**, which belongs to shareholders. Third, divide equity value by the number of shares to get value per share.'},
      {table: {head: ['Fictional firm: Wren Outfitters', 'Amount'], rows: [['PV of years 1–5', '$411M'], ['PV of terminal value', '$1,437M'], ['Enterprise value', '$1,848M'], ['Less net debt', '−$120M'], ['Equity value', '$1,728M'], ['Shares', '30M'], ['Value per share', '$57.60']]}}
    ]},
    {h: 'Comparing with the price', blocks: [
      {p: 'If Wren trades at $45, the DCF suggests a margin of safety of about 22%. Before celebrating, notice that about 78% of the enterprise value comes from the terminal value, so the answer leans heavily on assumptions about the distant future.'},
      {p: 'Make sure the share count is current, including shares likely to be issued as staff pay. Check for other claims ahead of owners, such as large pension shortfalls or preferred shares, which reduce equity value just like debt. Then treat the result as one estimate within a range, which the next lessons help you build.'},
      chk('Equity value is $1,728M and there are 30M shares. What is value per share?', '$57.60', ['$51,840', '$1,758', '$576'], ['$51,840 multiplies instead of dividing.', '$1,758 adds the figures together.', '$576 divides by 3M instead of 30M shares.'], 'Divide equity value by shares: $1,728M ÷ 30M = $57.60 per share.')
    ]}
  ],
  terms: [['Enterprise value (DCF)', 'The present value of all future free cash flow.'], ['Equity value', 'Enterprise value minus net debt.'], ['Value per share', 'Equity value divided by shares.']],
  recap: ['Forecast PV + terminal PV = enterprise value.', 'Minus net debt = equity value.', 'Divide by shares for value per share.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What do you subtract to go from enterprise to equity value?', 'Net debt', ['Sales', 'Dividends', 'Taxes'], 'Lenders’ claims come before owners’, so net debt is removed.'),
    q('F', 'concept', 'How do you get value per share?', 'Equity value ÷ shares', ['Total sales ÷ number of shares', 'Debt ÷ shares', 'Price × shares'], 'Divide what owners have by the number of shares.'),
    c('A', 'Forecast PV is $411M and terminal PV $1,437M. What is enterprise value in millions?', 'sum', [411, 1437], 'int', [1026, 1437, 590], ok => `Add the two parts: 411 + 1,437 = ${ok} million.`),
    c('A', 'Equity value is $900 million and there are 20 million shares. What is value per share?', 'ratio', [900, 20], 'usd2', [18000, 920, 4.5], ok => `Divide equity value by shares: $900M ÷ 20M = ${ok}.`),
    q('A', 'scenario', 'A firm has a large pension shortfall. How does it affect value per share?', 'It lowers it', ['It raises it', 'No effect', 'It doubles it'], 'Like debt, the shortfall is a claim ahead of owners.'),
    q('A', 'scenario', 'A tech firm issues many shares as staff pay each year. What should you adjust?', 'Use a higher share count', ['Ignore it, it has no effect', 'Use fewer shares', 'Double the cash flow'], 'Future share issuance spreads equity value more thinly.'),
    q('N', 'reasoning', 'Why does a cash flow DCF first give enterprise value?', 'Free cash serves lenders and owners', ['It ignores debt by law', 'Cash belongs to staff', 'It is a tax rule'], 'Free cash flow before debt payments belongs to all capital providers.'),
    q('N', 'reasoning', 'Why worry if 78% of value is terminal value?', 'Distant assumptions dominate', ['It guarantees the final value', 'It means no debt', 'It lowers risk'], 'Most of the answer depends on uncertain far-future guesses.')
  ]
},
{
  title: 'Sensitivity: Small Changes, Big Effects', level: 'Analytical', minutes: 7,
  objectives: ['Build a simple sensitivity table.', 'See which assumptions matter most.', 'Present DCF results as a range.'],
  intro: 'Because a DCF rests on assumptions, the honest way to present it is as a range. A sensitivity table shows how the answer changes when you nudge the key inputs.',
  sections: [
    {h: 'A sensitivity table', blocks: [
      {p: 'A **sensitivity table** recalculates value per share for several discount rates and long-run growth rates. It shows quickly how fragile or sturdy your estimate is.'},
      {table: {head: ['Fictional: Wren value per share', 'Growth 2%', 'Growth 3%', 'Growth 4%'], rows: [['Rate 8%', '$60', '$70', '$86'], ['Rate 9%', '$50', '$58', '$68'], ['Rate 10%', '$43', '$49', '$56']]}}
    ]},
    {h: 'Reading the range', blocks: [
      {p: 'Wren’s value ranges from $43 to $86 depending on two inputs that are hard to know precisely. At a price of $45, the share sits near the bottom of the range: even fairly cautious assumptions suggest it is worth at least what it costs. That is a much stronger position than a share that only looks cheap under the most hopeful inputs.'},
      {p: 'Also test the forecast years: what if growth is 5% instead of 10%? Note which input moves value most; that is where your research should focus. Present your conclusion as a range with a central case, for example “about $50 to $68, central $58,” rather than a single precise number. Precision in a DCF is usually false precision.'},
      chk('At a 9% rate, growth from 3% to 4% moves value from $58 to $68. What percent change is that?', '17.2%', ['10%', '14.7%', '1%'], ['$10 is the dollar change, not percent.', '14.7% divides by $68, the new value.', '1 point is the growth change, not value.'], 'Percent change: (68 − 58) ÷ 58 ≈ 17.2% from one point of growth.')
    ]}
  ],
  terms: [['Sensitivity table', 'A grid of values under different assumptions.'], ['Central case', 'Your middle, most reasonable estimate.'], ['False precision', 'Presenting an uncertain estimate as exact.']],
  recap: ['Test discount rate and growth together.', 'Note which input matters most.', 'Present a range with a central case.'],
  sources: [SRC.compound, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a sensitivity table show?', 'Value under different inputs', ['Last year’s closing price', 'Total debt only', 'The CEO’s pay'], 'It recalculates value for a grid of assumptions.'),
    q('F', 'concept', 'What is false precision?', 'Treating a guess as exact', ['Using a range of values', 'Checking inputs', 'Rounding numbers to the nearest dollar'], 'A DCF built on uncertain inputs can’t be precise.'),
    c('A', 'Values range from $43 to $86. What is the midpoint?', 'weighted', [[[1, 43], [1, 86]]], 'usd', [43, 129, 86], ok => `Add and divide by two: (43 + 86) ÷ 2 = ${ok}.`),
    c('A', 'The price is $45 and the lowest value in the table is $43. By what percent does price exceed it?', 'pctChange', [43, 45], 'pct1', [2, 10, 95.6], ok => `Change ÷ low value: (45 − 43) ÷ 43 = ${ok}, close to the low end.`),
    q('A', 'scenario', 'A share is cheap only if growth is 5% forever and the rate 7%. What is fair?', 'Value relies on hopeful inputs', ['A clear bargain', 'No risk at all', 'The table is wrong'], 'If only optimistic inputs justify the price, it isn’t a safe buy.'),
    q('A', 'scenario', 'A share sits below even your cautious values. What does that suggest?', 'A sturdier margin of safety', ['Certain gains over the next year', 'An error only', 'No value'], 'Cheap under cautious inputs is stronger than cheap under hopeful ones.'),
    q('N', 'reasoning', 'Why find which input moves value most?', 'It shows where to research', ['It sets the share price', 'It removes risk', 'It is required'], 'Focus your effort on the assumption that matters most.'),
    q('N', 'reasoning', 'Why present DCF value as a range?', 'Inputs are uncertain', ['Ranges are required by law', 'One value is always right', 'To hide the answer'], 'A range honestly reflects the uncertainty in assumptions.')
  ]
},
{
  title: 'What the Price Implies', level: 'Analytical', minutes: 7,
  objectives: ['Explain a reverse DCF.', 'Work out the growth a price implies.', 'Judge whether those expectations are reasonable.'],
  intro: 'Instead of asking what a share is worth, you can flip the question: what does today’s price assume about the future? This reverse approach is often easier, because you only need to judge whether those assumptions are realistic.',
  sections: [
    {h: 'Running the DCF backward', blocks: [
      {p: 'In a **reverse DCF**, you keep the discount rate fixed and adjust the growth assumption until the DCF value equals the current price. The growth rate that does this is what the market is implying.'},
      {table: {head: ['Fictional firm (rate 9%)', 'Price', 'Implied 10-year cash flow growth', 'Past 10-year growth'], rows: [['Wren Outfitters', '$45', 'about 4%', '10%'], ['Tamsin Software', '$96', 'about 25%', '18%']]}}
    ]},
    {h: 'Judging the expectations', blocks: [
      {p: 'Using a 10-year forecast, 3% long-run growth and $120M of net debt, Wren’s $45 price implies about 4% yearly growth, well under half its past rate. If you think Wren can keep growing faster than 4%, the price looks undemanding. Tamsin’s price implies 25% growth for ten years, faster than it has ever achieved. That asks a lot.'},
      {p: 'The reverse approach helps because judging whether growth of 25% a year for a decade is plausible is often easier than picking an exact value. Compare implied growth with the company’s history, its industry’s growth, and what the best companies have managed. Prices implying record-breaking performance leave little room for disappointment; prices implying decline can be opportunities if the business is sound.'},
      chk('Tamsin’s price implies 25% yearly growth; it has grown 18%. What does this suggest?', 'The price expects a lot', ['The price is cautious', 'Growth will surely hit 25%', 'Nothing useful'], ['Implied growth is above its past rate.', 'Nothing makes 25% growth certain.', 'Comparing implied with past growth is useful.'], 'The price needs faster growth than Tamsin has ever delivered.')
    ]}
  ],
  terms: [['Reverse DCF', 'Working out what growth a price implies.'], ['Implied growth', 'The growth rate built into the current price.'], ['Market expectations', 'What investors as a group expect, shown in the price.']],
  recap: ['A reverse DCF finds the growth the price assumes.', 'Compare implied growth with history and peers.', 'High implied growth leaves little room for error.'],
  sources: [SRC.stocks, SRC.compound],
  quiz: [
    q('F', 'concept', 'What does a reverse DCF find?', 'Growth the price implies', ['The CEO’s pay for the year', 'Next year’s tax', 'The share count'], 'It solves for the growth that makes value equal price.'),
    q('F', 'concept', 'Why is a reverse DCF often easier?', 'You judge assumptions, not exact value', ['It needs no data', 'It is always right', 'It ignores price'], 'Deciding if implied growth is plausible is simpler than picking a value.'),
    c('A', 'A price implies 12% growth; the firm grew 8% historically. How many points higher is implied?', 'diff', [12, 8], 'num1', [20, 1.5, 0.7], ok => `Subtract: 12 − 8 = ${ok} percentage points above its record.`),
    c('A', 'Cash flow of $100 million grows 25% a year for 10 years. What is it then, in millions?', 'fv', [100, 0.25, 10], 'int', [350, 1000, 250], ok => `Compound for ten years: 100 × 1.25¹⁰ ≈ ${ok} million, over nine times today.`),
    q('A', 'scenario', 'A sound firm’s price implies its cash flow will shrink every year. What might it be?', 'A possible opportunity', ['Certainly overpriced today', 'Proof of fraud', 'Irrelevant'], 'Prices implying decline can undervalue a healthy business.'),
    q('A', 'scenario', 'A price implies growth no company in the industry has ever achieved. What is fair?', 'Expectations look very high', ['It is a bargain at today’s price', 'Growth is certain', 'History is irrelevant'], 'Record-breaking implied growth leaves no room for disappointment.'),
    q('N', 'reasoning', 'Why compare implied growth with history?', 'To test if it is plausible', ['History is always repeated', 'It sets prices', 'It lowers rates'], 'Past performance is a reality check on what the price assumes.'),
    q('N', 'reasoning', 'Why do high implied expectations raise risk?', 'Small misses cause big drops', ['They guarantee strong returns', 'They lower debt', 'They remove volatility'], 'When the price assumes perfection, any shortfall hurts.')
  ]
},
{
  title: 'A Simple DCF from Start to Finish', level: 'Analytical', minutes: 8,
  objectives: ['Run every step of a simple DCF.', 'Compare the result with price and ratios.', 'Write a balanced intrinsic value view.'],
  intro: 'Bring the unit together by running a complete, simple DCF for a fictional company from start to finish, then comparing the result with its price and with its valuation ratios.',
  sections: [
    {h: 'All the steps', blocks: [
      {p: 'For Halden Utility: base free cash flow $200M; growth 4% for five years; long-run growth 2%; discount rate 7% (low risk); net debt $1,500M; 50M shares; price $48.'},
      {table: {head: ['Step', 'Result'], rows: [['PV of years 1–5', 'about $919M'], ['Terminal value at year 5 (year-6 cash ÷ 5%)', 'about $4,964M'], ['PV of terminal value', 'about $3,539M'], ['Enterprise value', 'about $4,458M'], ['Less net debt', '−$1,500M'], ['Equity value', 'about $2,958M'], ['Value per share (÷ 50M)', 'about $59']]}}
    ]},
    {h: 'Checking and concluding', blocks: [
      {p: 'At $48 against a central value of about $59, the margin of safety is roughly 19%. Cross-check: the terminal value is about 20 times year-5 cash flow, which is plausible for a steady utility. The sensitivity range, testing rates of 6–8% and long-run growth of 1–3%, runs from about $36 to $114, so the result is very sensitive.'},
      {p: 'A balanced view: “At a 7% rate, Halden appears worth roughly $47–$78 a share depending on long-run growth, centered near $59, against a $48 price. The estimate depends heavily on the discount rate and on long-run growth. Its ratios are in line with peers, so the DCF and ratios broadly agree.” Remember that a DCF is a disciplined way of thinking, not a crystal ball, and in TradeQuest it is practice for reasoning, not a signal to trade.'},
      chk('Halden’s value is about $59 and its price $48. What is the margin of safety?', 'About 19%', ['About 23%', 'About 11%', 'About 81%'], ['23% divides the gap by price.', '11% is the dollar gap.', '81% is price as a share of value.'], 'Divide the gap by value: (59 − 48) ÷ 59 ≈ 19%.')
    ]}
  ],
  terms: [['Full DCF', 'Forecast, terminal value, net debt and shares combined.'], ['Cross-check', 'Testing a result against another measure.'], ['Valuation range', 'Low, central and high estimates of value.']],
  recap: ['Forecast, discount, add terminal value, subtract net debt, divide by shares.', 'Cross-check with ratios and a sensitivity range.', 'A DCF disciplines thinking; it doesn’t predict.'],
  sources: [SRC.finStatements, SRC.finraStatements, SRC.compound],
  quiz: [
    q('F', 'concept', 'What is the last step of a DCF?', 'Divide equity value by shares', ['Add sales', 'Multiply by debt', 'Ignore the price'], 'Value per share comes from equity value divided by shares.'),
    q('F', 'concept', 'Why cross-check a DCF with ratios?', 'To test if it is plausible', ['Ratios are always right', 'DCFs are not allowed', 'To raise the final value'], 'Agreement between methods builds confidence.'),
    c('A', 'Enterprise value is $4,458M and net debt $1,500M. What is equity value in millions?', 'diff', [4458, 1500], 'int', [5958, 1500, 3], ok => `Subtract net debt: 4,458 − 1,500 = ${ok} million for owners.`),
    c('A', 'Equity value is $2,958 million and there are 50 million shares. What is value per share?', 'ratio', [2958, 50], 'usd2', [147900, 3008, 16.9], ok => `Divide equity value by shares: $2,958M ÷ 50M = ${ok}.`),
    q('A', 'scenario', 'Your DCF says $59, but small input changes give $36 to $114. What is fair?', 'Present a range', ['Quote $59 exactly', 'Ignore the range', 'Pick $114'], 'A wide range should be shown, not hidden behind one number.'),
    q('A', 'scenario', 'A DCF and peer ratios both suggest a share is modestly priced. What follows?', 'More confidence in the view', ['A guaranteed gain', 'No need for risk checks', 'Sell at once'], 'Agreement helps, but risks and uncertainty remain.'),
    q('N', 'reasoning', 'Why is a DCF “a way of thinking, not a crystal ball”?', 'It structures assumptions', ['It predicts prices exactly', 'It removes risk', 'It sets returns'], 'It makes assumptions explicit but can’t foresee the future.'),
    q('N', 'reasoning', 'Why use a low discount rate for a steady utility?', 'Its cash is more predictable', ['It has no debt', 'It pays no tax', 'Rates don’t matter'], 'Lower risk justifies a lower required return.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is intrinsic value?', 'Worth based on future cash', ['Yesterday’s closing share price', 'The book value only', 'The dividend only'], 'It estimates what the business is worth from the cash it will produce.'),
  x(1, 'N', 'reasoning', 'Why can a DCF catch what peer ratios miss?', 'It doesn’t rely on peer prices', ['It ignores cash', 'It copies peers', 'It uses only price'], 'If a whole industry is overpriced, peer ratios won’t show it.'),
  xc(2, 'A', 'What is $2,000 received in 4 years worth today at 6%?', 'pv', [2000, 6, 4], 'usd2', [2524.95, 1520, 1886.79], ok => `Divide by 1.06 four times: $2,000 ÷ 1.06⁴ = ${ok}.`),
  x(2, 'F', 'concept', 'What lowers present value?', 'A longer wait', ['A shorter wait', 'A lower rate', 'Paying sooner'], 'Each extra year of waiting reduces what future money is worth today.'),
  x(3, 'A', 'scenario', 'A firm’s business becomes much riskier. How should its discount rate change?', 'It should rise', ['It should fall', 'No change', 'It becomes zero'], 'More risk means investors need a higher return.'),
  xc(3, 'A', 'A safe rate is 3% and the risk premium 6%. What is the discount rate?', 'sum', [3, 6], 'pct1', [2, 18, 0.5], ok => `Add the two parts: 3% + 6% = ${ok} required each year.`),
  xc(4, 'A', 'Free cash flow is $60 million, growing 8% a year. What is it after 2 years, in millions?', 'fv', [60, 0.08, 2], 'num1', [64.8, 69.6, 120], ok => `Compound for two years: 60 × 1.08² = ${ok} million.`),
  x(4, 'N', 'reasoning', 'Why let high growth fade in a forecast?', 'High growth rarely lasts', ['Growth always rises over time', 'It is required', 'It raises value'], 'As firms grow and rivals respond, growth usually slows.'),
  x(5, 'F', 'concept', 'How do you value the forecast years in a DCF?', 'Discount each year, then add', ['Multiply by the price', 'Use only year 1', 'Ignore discounting'], 'Each year’s cash is brought to today and summed.'),
  x(5, 'A', 'scenario', 'Growth is below the discount rate. How do later yearly PVs compare?', 'They get smaller', ['They get larger each year', 'They stay equal', 'They vanish'], 'Discounting outpaces growth, so each later PV shrinks.'),
  xc(6, 'A', 'Next year’s cash flow is $52M, the rate 8% and growth 3%. What is the terminal value in millions?', 'ratio', [52, 0.05], 'int', [650, 1733, 156], ok => `Divide by (8% − 3%): 52 ÷ 0.05 = ${ok} million.`),
  x(6, 'N', 'reasoning', 'Why must long-run growth stay below the discount rate?', 'Otherwise value is infinite', ['It is a tax rule', 'Growth must be zero', 'Rates must be equal'], 'If growth reaches the rate, the formula has no sensible answer.'),
  xc(7, 'A', 'Enterprise value is $3,000M and net debt $600M; there are 40M shares. What is value per share?', 'ratio', [2400, 40], 'usd2', [75, 90, 15], ok => `Equity is 3,000 − 600 = $2,400M, and ÷ 40M = ${ok}.`),
  x(7, 'F', 'concept', 'What is equity value?', 'Enterprise value minus net debt', ['Sales minus costs', 'Price times sales', 'Debt plus cash'], 'It is the part of the business that belongs to shareholders.'),
  x(8, 'A', 'scenario', 'A share is cheap only under your most hopeful inputs. What is fair?', 'Little margin of safety', ['A clear bargain', 'No risk', 'Certain gains'], 'Relying on the best case leaves no room for error.'),
  x(8, 'N', 'reasoning', 'Why present a DCF as a range?', 'Its inputs are uncertain', ['Ranges are required', 'One value is always right', 'It hides risk'], 'A range reflects how much the answer depends on assumptions.'),
  x(9, 'F', 'concept', 'What does a reverse DCF solve for?', 'The growth the price implies', ['The CEO’s salary for the year', 'The tax rate', 'The share count'], 'It finds what the market is assuming about growth.'),
  x(9, 'A', 'scenario', 'A price implies 30% growth for a decade; the firm has grown 12%. What is fair?', 'Expectations look very high', ['It is cheap', 'Growth is certain', 'Nothing useful'], 'The price assumes far faster growth than the firm has achieved.'),
  xc(10, 'A', 'A DCF gives $80 a share and the price is $60. What is the margin of safety?', 'pctOf', [20, 80], 'pct1', [33.3, 20, 75], ok => `Divide the gap by value: (80 − 60) ÷ 80 = ${ok} of cushion.`),
  x(10, 'N', 'reasoning', 'Why cross-check a DCF with ratios and sensitivity?', 'To test the estimate’s sturdiness', ['To raise the value', 'It is required by law', 'To avoid all risk'], 'Several checks show whether the conclusion holds up.')
];

module.exports = {unit: 34, tier: 'compact', status: 'complete', title: 'Intrinsic Value and Discounted Cash Flow', lessons, exam, sources: SRC};
