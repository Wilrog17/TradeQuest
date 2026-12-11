/* Unit 36: Dividends and Shareholder Returns (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - Companies may pay dividends in cash or stock; to receive a dividend you must own the shares before the
     ex-dividend date (Investor.gov, Ex-Dividend Dates).
   - Dividends and price changes together make up a stock's return; dividends are not guaranteed (Investor.gov,
     Stocks FAQs).
   - Dividends and share repurchases appear in the financing section of the cash flow statement (SEC, Beginners'
     Guide to Financial Statements).
   - Compound growth of reinvested returns (Investor.gov, Compound Interest).
   Payout ratio, dividend growth, shareholder yield and total shareholder return are standard arithmetic. Tax
   treatment is not described in detail here (covered in the taxes unit). All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('exDividend', 'stocks', 'finStatements', 'compound');

const lessons = [
{
  title: 'Measuring Shareholder Returns over Years', level: 'Foundational', minutes: 6,
  objectives: ['Calculate total shareholder return over several years.', 'Turn it into a yearly rate.', 'See how much dividends add.'],
  intro: 'Earlier you learned that a share’s return comes from price changes plus dividends. Over many years, the dividend part can be surprisingly large. This lesson measures returns across several years and turns them into a fair yearly figure.',
  sections: [
    {h: 'Total shareholder return', blocks: [
      {p: '**Total shareholder return (TSR)** is the gain from price change plus all dividends received, divided by the starting price. Over several years you can turn it into a yearly rate with the compound annual growth idea from an earlier unit.'},
      {table: {head: ['Fictional share: Arden Foods, 5 years', 'Amount'], rows: [['Starting price', '$40'], ['Ending price', '$52'], ['Dividends received (total)', '$9'], ['Total gain', '$12 + $9 = $21'], ['TSR', '$21 ÷ $40 = 52.5%'], ['Price return alone', '$12 ÷ $40 = 30%']]}}
    ]},
    {h: 'Why dividends matter over time', blocks: [
      {p: 'In Arden’s case, dividends supplied about 43% of the total gain. For steady, mature companies, dividends often make up a large share of long-run returns, while for fast growers that pay little, price change does most of the work.'},
      {p: 'A 52.5% TSR over five years is not 10.5% a year, because returns compound. Treating the ending value as $61 per $40 invested (price plus dividends, ignoring reinvestment), the steady yearly rate is about 8.8%. When comparing shares, use returns that include dividends and are put on a yearly basis; otherwise high-dividend shares look worse than they are. Remember that past returns, with or without dividends, do not guarantee future ones.'},
      chk('A share went from $40 to $52 and paid $9 of dividends. What is the TSR?', '52.5%', ['30%', '22.5%', '130%'], ['30% counts only the price gain.', '22.5% counts only the dividends.', '130% is the ending price as a share of the start.'], 'Add the $12 price gain and $9 of dividends, then divide by $40: 52.5%.')
    ]}
  ],
  terms: [['Total shareholder return (TSR)', 'Price change plus dividends, divided by the starting price.'], ['Price return', 'The gain or loss from price change alone.'], ['Annualized return', 'A multi-year return shown as a steady yearly rate.']],
  recap: ['TSR = (price change + dividends) ÷ starting price.', 'Dividends can supply a big share of long-run returns.', 'Compare returns on a yearly, dividends-included basis.'],
  sources: [SRC.stocks, SRC.compound],
  quiz: [
    q('F', 'concept', 'What does total shareholder return include?', 'Price change and dividends', ['Only the change in the share price', 'Only dividends', 'Only sales growth'], 'TSR adds dividends received to the change in share price.'),
    q('F', 'concept', 'Why turn a multi-year TSR into a yearly rate?', 'To compare fairly over time', ['To make the return look higher', 'To lower taxes', 'It is required by law'], 'A yearly rate lets you compare periods of different lengths.'),
    c('A', 'A share rose from $50 to $56 and paid $4 of dividends. What is the TSR?', 'pctOf', [10, 50], 'pct1', [12, 8, 112], ok => `Add the $6 gain and $4 of dividends, then divide by $50: ${ok} in total.`),
    c('A', '$40 grew to $61 over 5 years. What is the yearly rate?', 'cagr', [40, 61, 5], 'pct1', [10.5, 52.5, 4.2], ok => `The steady rate that turns $40 into $61 in five years is about ${ok} a year.`),
    q('A', 'scenario', 'Two shares rose 30% in price; one also paid $9 of dividends on $40. Which returned more?', 'The dividend payer', ['The other share', 'They are equal', 'Neither returned anything'], 'Dividends add to the total return on top of price gains.'),
    q('A', 'scenario', 'A chart compares price changes only. What might it understate?', 'Returns of dividend payers', ['The returns of every share equally', 'Debt levels', 'Share counts'], 'Price-only charts leave out dividend income.'),
    q('N', 'reasoning', 'Why is 52.5% over five years less than 10.5% a year?', 'Returns compound', ['Dividends are ignored', 'Taxes are removed', 'It is a rounding error'], 'Compounding means a lower steady rate reaches the same total.'),
    q('N', 'reasoning', 'Why do dividends matter more for mature firms?', 'They pay out more profit', ['Their dividends can never grow again', 'They have no shares', 'Dividends are required'], 'Mature firms often return much of their cash instead of reinvesting it.')
  ]
},
{
  title: 'Dividend Policy', level: 'Foundational', minutes: 6,
  objectives: ['Explain why some firms pay dividends and others don’t.', 'Define the payout ratio.', 'Describe common dividend policies.'],
  intro: 'A company’s board decides how much of its profit to pay out and how much to keep. That choice, called dividend policy, reflects how mature the business is and how many good investment ideas it has.',
  sections: [
    {h: 'Pay out or reinvest', blocks: [
      {p: '**Dividend policy** is a company’s approach to paying dividends. Young, fast-growing firms often pay nothing, because they can reinvest every dollar at high returns. Mature firms with steady cash and fewer big projects often pay a regular dividend. The board approves each dividend; it is not guaranteed.'},
      {p: 'The **payout ratio** is dividends divided by net income, or dividends per share divided by EPS. It shows what share of profit is paid out.'},
      {table: {head: ['Fictional firm', 'EPS', 'Dividend per share', 'Payout ratio', 'Stage'], rows: [['Tamsin Software', '$2.00', '$0.00', '0%', 'Fast growth'], ['Arden Foods', '$3.00', '$1.50', '50%', 'Mature'], ['Halden Utility', '$4.00', '$3.20', '80%', 'Very steady']]}}
    ]},
    {h: 'Common policies', blocks: [
      {p: 'Many firms aim for a **stable, gradually rising dividend**, raising it only when they are confident they can keep it. Others target a payout ratio, so the dividend moves with profit. Some pay a regular dividend plus occasional extra payments in strong years.'},
      {p: 'Boards tend to avoid cutting dividends because investors often read a cut as a sign of trouble. That is why a long record of steady increases is valued by income investors. A very high payout ratio leaves little room if profits dip, so look at how stable the company’s profit and cash flow are before trusting a high-payout dividend.'},
      chk('Arden earns $3.00 a share and pays $1.50. What is the payout ratio?', '50%', ['200%', '150%', '1.5%'], ['200% divides EPS by the dividend.', '150% confuses the dividend with a percent.', '1.5% moves the decimal point.'], 'Divide the dividend by EPS: $1.50 ÷ $3.00 = 50% paid out.')
    ]}
  ],
  terms: [['Dividend policy', 'A company’s approach to paying dividends.'], ['Payout ratio', 'Dividends divided by net income.'], ['Stable dividend', 'A dividend kept steady and raised gradually.']],
  recap: ['Growth firms reinvest; mature firms often pay out.', 'Payout ratio = dividends ÷ net income.', 'High payouts leave little room if profit dips.'],
  sources: [SRC.exDividend, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Who decides whether a dividend is paid?', 'The board of directors', ['Each shareholder', 'The stock exchange it trades on', 'The auditor'], 'The board decides whether and how much to pay.'),
    q('F', 'concept', 'Why might a young, fast-growing firm skip dividends?', 'They reinvest at high returns', ['Dividends are banned for young firms', 'They have no shares', 'They have no profit ever'], 'Growth firms can often earn more by reinvesting their cash.'),
    c('A', 'EPS is $4.00 and the dividend is $3.20 a share. What is the payout ratio?', 'pctOf', [3.2, 4], 'pct1', [125, 0.8, 20], ok => `Divide the dividend by EPS: $3.20 ÷ $4.00 = ${ok} of profit paid out.`),
    c('A', 'Net income is $500 million and dividends total $150 million. What is the payout ratio?', 'pctOf', [150, 500], 'pct1', [333.3, 70, 15], ok => `Divide dividends by net income: 150 ÷ 500 = ${ok} of profit paid out.`),
    q('A', 'scenario', 'A firm pays out 95% of profit and its profits swing widely. What is the risk?', 'A dividend cut', ['A share split', 'Lower taxes for owners', 'No risk'], 'A high payout leaves no cushion when profit falls.'),
    q('A', 'scenario', 'A board raises the dividend only when sure it can keep it. What policy is this?', 'Stable, rising dividend', ['No dividend at all', 'Random payouts each year', 'Monthly buybacks'], 'Cautious, steady increases are a common dividend policy.'),
    q('N', 'reasoning', 'Why do boards avoid cutting dividends?', 'Cuts signal trouble', ['Cuts are not allowed by law', 'Cuts raise taxes', 'Cuts add shares'], 'Investors often read a cut as a sign of weaker prospects.'),
    q('N', 'reasoning', 'Why isn’t a dividend guaranteed?', 'The board can change it', ['It is set by law each year', 'Banks guarantee it', 'It never changes'], 'Dividends depend on the board’s decisions and the firm’s results.')
  ]
},
{
  title: 'Dividend Growth', level: 'Foundational', minutes: 7,
  objectives: ['Calculate dividend growth over time.', 'Explain yield on cost.', 'Judge whether dividend growth can continue.'],
  intro: 'For long-term owners, how fast a dividend grows can matter as much as how big it is today. A modest dividend that rises steadily can, over time, pay more than a large one that never grows.',
  sections: [
    {h: 'Growing income', blocks: [
      {p: 'Measure **dividend growth** like earnings growth: year-over-year percent change, or a compound yearly rate over several years. A dividend of $1.00 growing 8% a year becomes about $2.16 after 10 years.'},
      {p: '**Yield on cost** is today’s dividend divided by the price you originally paid. If you bought at $25 when the dividend was $1.00, and it has grown to $2.16, your yield on cost is about 8.6%, even if the current yield for new buyers is much lower.'},
      {table: {head: ['Fictional shares, bought at $25', 'Dividend now', 'Growth', 'Dividend in 10 years'], rows: [['Slow Co. (high yield)', '$1.50', '0%', '$1.50'], ['Steady Co. (lower yield)', '$1.00', '8%', '$2.16']]}}
    ]},
    {h: 'Can it keep growing?', blocks: [
      {p: 'Dividend growth can only last if profit and free cash flow grow too. If the dividend grows faster than earnings for years, the payout ratio climbs until growth must slow or the dividend becomes unsafe.'},
      {p: 'Look for dividend growth backed by earnings growth, a reasonable payout ratio and steady free cash flow. Yield on cost is a nice way to see how a past purchase has rewarded you, but it should not drive decisions about the future: what matters next is the current yield and the outlook from today’s price.'},
      chk('A $1.00 dividend grows 8% a year for 10 years. About how large is it then?', '$2.16', ['$1.80', '$1.08', '$8.00'], ['$1.80 adds 8 cents a year without compounding.', '$1.08 is just one year of growth.', '$8.00 confuses the rate with the result.'], 'Compounding: $1.00 × 1.08¹⁰ ≈ $2.16, more than double.')
    ]}
  ],
  terms: [['Dividend growth rate', 'How fast the dividend per share rises each year.'], ['Yield on cost', 'Today’s dividend divided by your original purchase price.'], ['Current yield', 'Today’s dividend divided by today’s price.']],
  recap: ['A steadily growing dividend can overtake a larger flat one.', 'Dividend growth needs earnings and cash growth.', 'Yield on cost looks back; current yield looks ahead.'],
  sources: [SRC.compound, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is yield on cost?', 'Dividend ÷ your purchase price', ['Dividend ÷ today’s share price', 'Price ÷ EPS', 'Debt ÷ equity'], 'It compares today’s dividend with what you originally paid.'),
    q('F', 'concept', 'What must grow for a dividend to keep growing?', 'Earnings and cash flow', ['Only the share price over time', 'Only debt', 'Only the share count'], 'Dividends are paid from profits and cash.'),
    c('A', 'A dividend rose from $1.20 to $1.32. What is the growth?', 'pctChange', [1.2, 1.32], 'pct1', [12, 9.1, 0.1], ok => `Change ÷ last year: (1.32 − 1.20) ÷ 1.20 = ${ok} growth.`),
    c('A', 'You paid $25; the dividend is now $2.16. What is your yield on cost?', 'pctOf', [2.16, 25], 'pct1', [11.6, 2.2, 21.6], ok => `Divide the dividend by your cost: 2.16 ÷ 25 = ${ok} a year.`),
    q('A', 'scenario', 'A dividend grew 15% a year while earnings grew 3%. What happens to the payout ratio?', 'It rises', ['It falls', 'It stays the same', 'It becomes zero'], 'Paying out more while earning only a bit more lifts the payout ratio.'),
    q('A', 'scenario', 'Your yield on cost is 9%, but the current yield is 2%. Which guides a new purchase?', 'The current yield', ['Your own yield on cost', 'Neither', 'Your old price'], 'New buyers pay today’s price, so today’s yield matters.'),
    q('N', 'reasoning', 'Why can a smaller growing dividend beat a larger flat one?', 'Growth compounds over time', ['Flat dividends always vanish', 'It is a tax rule', 'Growth is guaranteed'], 'Steady compounding can eventually overtake a fixed payment.'),
    q('N', 'reasoning', 'Why can’t a dividend outgrow earnings forever?', 'The payout would exceed profit', ['Earnings always rise faster than dividends', 'Dividends are fixed', 'It lowers taxes'], 'Eventually the firm would pay out more than it earns.')
  ]
},
{
  title: 'High-Yield Traps', level: 'Applied', minutes: 7,
  objectives: ['Explain how a yield can rise because the price falls.', 'Spot signs of a dividend at risk.', 'Avoid chasing the highest yields.'],
  intro: 'A very high dividend yield can look like free money. Often it is a warning instead: the yield is high because the share price has fallen, and the price has fallen because investors expect the dividend to be cut.',
  sections: [
    {h: 'How yields jump', blocks: [
      {p: 'Dividend yield is the yearly dividend divided by the price. If the price halves while the dividend stays the same, the yield doubles. A **yield trap** is a share whose high yield attracts buyers just before the dividend is cut and the price falls further.'},
      {table: {head: ['Fictional firm: Corlan Rail', 'Before', 'After bad news', 'After cut'], rows: [['Price', '$40', '$20', '$16'], ['Yearly dividend', '$2.00', '$2.00 (unchanged so far)', '$0.80'], ['Yield', '5%', '10%', '5%']]}}
    ]},
    {h: 'Warning signs', blocks: [
      {p: 'Check whether the dividend is covered. Warning signs include a payout ratio near or above 100%, free cash flow below the dividend, rising debt, falling sales, and a yield far above peers. If several apply, the market may already expect a cut.'},
      {p: 'A buyer at $20 who expected a 10% yield got $0.80 a year, a 4% yield on their price, plus a further 20% price fall. High yields can be fine when a business is sound and simply out of favor, but always ask why the yield is so high. The safest dividends are usually covered comfortably by both earnings and free cash flow.'},
      chk('A share falls from $40 to $20 and the $2 dividend is unchanged. What is the new yield?', '10%', ['5%', '20%', '2%'], ['5% was the yield before the fall.', '20% doubles the yield twice.', '2% confuses dollars with percent.'], 'Divide the dividend by the new price: $2 ÷ $20 = 10%, doubled by the fall.')
    ]}
  ],
  terms: [['Dividend yield', 'Yearly dividend divided by share price.'], ['Yield trap', 'A high yield that comes before a dividend cut.'], ['Dividend coverage', 'How comfortably earnings and cash pay the dividend.']],
  recap: ['Falling prices push yields up.', 'Check payout ratio, free cash flow and debt.', 'Ask why a yield is high before buying.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a yield trap?', 'High yield before a cut', ['A safe, well-covered dividend', 'A tax form', 'A type of bond'], 'Buyers are lured by a yield that is about to fall.'),
    q('F', 'concept', 'How does a falling price affect yield?', 'It raises the yield', ['It lowers the yield', 'No effect', 'It removes the dividend'], 'The same dividend on a lower price is a higher percent.'),
    c('A', 'A share costs $16 and pays $0.80 a year. What is the yield?', 'pctOf', [0.8, 16], 'pct1', [20, 0.8, 12.8], ok => `Divide the dividend by price: 0.80 ÷ 16 = ${ok} a year.`),
    c('A', 'You bought at $20; the price is now $16. What is your price change?', 'pctChange', [20, 16], 'pct1', [-4, 25, 20], ok => `Change ÷ purchase price: (16 − 20) ÷ 20 = ${ok} on the shares.`),
    q('A', 'scenario', 'A share yields 12%, peers yield 4%, and free cash flow is below the dividend. What is fair?', 'The dividend may be at risk', ['A clear bargain at today’s price', 'The dividend is safe', 'Peers are wrong'], 'A yield far above peers with weak cash coverage is a warning sign.'),
    q('A', 'scenario', 'A sound firm is out of favor; its dividend is well covered and the yield is 6%. What is fair?', 'It may be a genuine opportunity', ['It must be a trap', 'Dividends are irrelevant', 'Sell at once'], 'High yields aren’t always traps when coverage is strong.'),
    q('N', 'reasoning', 'Why can a very high yield signal danger?', 'The market expects a cut', ['High yields are not allowed', 'Dividends always rise', 'Prices never fall'], 'A falling price may reflect doubts about the dividend.'),
    q('N', 'reasoning', 'Why check cash flow, not just earnings, for coverage?', 'Dividends are paid in cash', ['Earnings are always paid as cash', 'Cash is optional', 'It lowers taxes'], 'A firm needs real cash, not just accounting profit, to pay.')
  ]
},
{
  title: 'When Dividends Are Cut', level: 'Applied', minutes: 7,
  objectives: ['Explain why companies cut dividends.', 'Tell a protective cut from a distress cut.', 'Respond calmly to a cut.'],
  intro: 'Dividend cuts are painful for income investors, but not all cuts mean the same thing. Some protect a healthy business through a rough patch; others are the first sign of serious trouble.',
  sections: [
    {h: 'Why firms cut', blocks: [
      {p: 'Companies cut dividends when cash is needed elsewhere: to pay down debt, to survive a downturn, to fund a big investment, or because profits have fallen for good. Regulators or lenders can also limit payouts in some cases.'},
      {table: {head: ['Fictional case', 'Reason', 'What followed'], rows: [['Vela Cinemas', 'Sales collapsed; debt high', 'Shares kept falling'], ['Arden Foods', 'Paused to buy a rival at a fair price', 'Dividend restored two years later'], ['Corlan Rail', 'Cut to repay costly debt', 'Debt fell; finances stronger']]}}
    ]},
    {h: 'Reading a cut', blocks: [
      {p: 'A **protective cut** is made by a business that is still sound, to strengthen its finances or fund a clear opportunity. A **distress cut** is forced by falling profits, heavy debt or shrinking cash. Read the company’s explanation and check the numbers: are sales and cash flow holding up? Is debt falling afterward?'},
      {p: 'Often the price falls before the cut is announced, as the market anticipates it. Selling in a panic right after a cut can lock in the loss, while ignoring a distress cut can lead to bigger losses. Re-run your analysis as if you were deciding to buy today: would you buy this business at this price without the dividend you had expected?'},
      chk('A healthy firm halves its dividend to pay off expensive debt quickly. What kind of cut is this?', 'Protective', ['Distress', 'Illegal', 'Meaningless'], ['Distress cuts are forced by failing results.', 'Boards may legally change dividends.', 'A cut to repay debt changes the firm’s finances.'], 'A sound firm cutting to strengthen its finances is making a protective cut.')
    ]}
  ],
  terms: [['Dividend cut', 'A reduction in the dividend per share.'], ['Protective cut', 'A cut by a sound firm to strengthen finances.'], ['Distress cut', 'A cut forced by failing results or cash shortage.']],
  recap: ['Cuts free cash for debt, survival or investment.', 'Protective cuts differ from distress cuts.', 'Re-decide as if buying today.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Why might a healthy firm cut its dividend?', 'To fund a clear opportunity', ['Dividends are banned for healthy firms', 'To raise taxes', 'To add shares'], 'Sound firms sometimes redirect cash to strong uses.'),
    q('F', 'concept', 'What is a distress cut?', 'A cut forced by trouble', ['A cut made to buy a rival firm', 'A planned split', 'A special dividend'], 'It is driven by falling profits, debt or shrinking cash.'),
    c('A', 'A dividend is cut from $2.00 to $0.80. What is the percent change?', 'pctChange', [2, 0.8], 'pct1', [-40, -120, 150], ok => `Change ÷ old dividend: (0.80 − 2.00) ÷ 2.00 = ${ok} cut.`),
    c('A', 'You own 300 shares; the dividend falls from $1.60 to $1.00. How much yearly income do you lose?', 'product', [300, 0.6], 'usd', [300, 480, 60], ok => `Multiply shares by the drop: 300 × $0.60 = ${ok} less each year.`),
    q('A', 'scenario', 'After a cut, debt falls and cash flow holds up. How does it look?', 'Like a protective cut', ['Like a forced distress cut', 'Like fraud', 'Like a split'], 'Improving finances suggest the cut strengthened the business.'),
    q('A', 'scenario', 'After a cut, sales keep falling and debt keeps rising. What is fair?', 'Likely a distress cut', ['A protective cut that will help', 'Nothing to worry', 'A bargain for sure'], 'Worsening results point to deeper trouble.'),
    q('N', 'reasoning', 'Why do prices often fall before a cut is announced?', 'The market anticipates it', ['Cuts are always kept secret', 'Prices ignore news', 'It is illegal'], 'Investors watch coverage and act before the announcement.'),
    q('N', 'reasoning', 'Why re-decide as if buying today?', 'It avoids anchoring on the past', ['It raises the dividend', 'It is required', 'It lowers taxes'], 'Your old price and old dividend shouldn’t drive a new decision.')
  ]
},
{
  title: 'Buybacks as Shareholder Returns', level: 'Applied', minutes: 7,
  objectives: ['Explain buybacks as a way to return cash.', 'Calculate buyback yield and shareholder yield.', 'Compare buybacks with dividends.'],
  intro: 'Dividends are not the only way companies hand cash back to owners. Buying back shares returns cash too, to the owners who sell, while raising every remaining owner’s slice of the business.',
  sections: [
    {h: 'Measuring buybacks', blocks: [
      {p: '**Buyback yield** is net share repurchases over a year divided by market cap. **Shareholder yield** adds dividends to buybacks: total cash returned to owners divided by market cap. Both are found from the financing section of the cash flow statement.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Dividends', 'Net buybacks', 'Shareholder yield'], rows: [['Arden Foods', '$9.0B', '$300M', '$0', '3.3%'], ['Juno Retail', '$10.0B', '$150M', '$350M', '5.0%']]}}
    ]},
    {h: 'Dividends or buybacks?', blocks: [
      {p: 'Dividends give every owner cash and are hard to cut without upsetting investors, which makes them a strong commitment. Buybacks are more flexible: a firm can do more in good years and pause in bad ones, and owners who don’t sell don’t receive cash, which in many places affects when tax is due.'},
      {p: 'Buybacks only help remaining owners if shares are bought at sensible prices. Use net buybacks, after shares issued to staff, or the figure overstates what owners really receive. When comparing income-style shares, shareholder yield gives a fuller picture than dividend yield alone. In Juno’s case, dividend yield is just 1.5%, but total cash returned is 5% of market value.'},
      chk('Juno returns $150M in dividends and $350M in net buybacks on a $10B market cap. What is its shareholder yield?', '5.0%', ['1.5%', '3.5%', '0.5%'], ['1.5% counts only dividends.', '3.5% counts only buybacks.', '0.5% moves the decimal point.'], 'Add both returns and divide: $500M ÷ $10,000M = 5.0%.')
    ]}
  ],
  terms: [['Buyback yield', 'Net share repurchases divided by market cap.'], ['Shareholder yield', 'Dividends plus net buybacks, divided by market cap.'], ['Net buybacks', 'Shares repurchased minus shares issued.']],
  recap: ['Buybacks also return cash to owners.', 'Shareholder yield = (dividends + net buybacks) ÷ market cap.', 'Buybacks help only at sensible prices.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does shareholder yield add to dividends?', 'Net buybacks', ['Debt repaid', 'Sales growth', 'Taxes paid'], 'It counts all cash returned to owners, through both routes.'),
    q('F', 'concept', 'Why are buybacks more flexible than dividends?', 'They can pause quietly', ['They are required every quarter', 'They never change', 'They are illegal'], 'Firms can scale buybacks up or down without a formal cut.'),
    c('A', 'Net buybacks are $350 million on a $10 billion market cap. What is the buyback yield?', 'pctOf', [350, 10000], 'pct1', [35, 0.4, 28.6], ok => `Divide buybacks by market cap: 350 ÷ 10,000 = ${ok} a year.`),
    c('A', 'Dividends are $300M and net buybacks $0 on a $9B market cap. What is shareholder yield?', 'pctOf', [300, 9000], 'pct1', [30, 0.3, 33.3], ok => `Divide cash returned by market cap: 300 ÷ 9,000 = ${ok} a year.`),
    q('A', 'scenario', 'A firm buys back $500M but issues $450M of shares to staff. What is the real return?', 'Only $50M net', ['$500M', '$950M', '$450M'], 'Shares issued offset most of the buyback.'),
    q('A', 'scenario', 'A share yields 1.5% in dividends but has a 5% shareholder yield. What explains it?', 'Large buybacks', ['A dividend cut', 'High debt', 'A share split'], 'Buybacks make up most of the cash returned.'),
    q('N', 'reasoning', 'Why is a dividend a stronger commitment than a buyback?', 'Cutting it upsets investors', ['Dividends are legally fixed', 'Buybacks are permanent', 'It lowers taxes'], 'Investors expect dividends to continue, so cuts are costly.'),
    q('N', 'reasoning', 'Why use net rather than gross buybacks?', 'Issued shares offset them', ['Gross is always the lower figure', 'Net is illegal', 'It sets prices'], 'Only the net reduction in shares benefits remaining owners.')
  ]
},
{
  title: 'Reinvesting Dividends', level: 'Applied', minutes: 7,
  objectives: ['Explain dividend reinvestment.', 'See how reinvestment compounds returns.', 'Know its trade-offs.'],
  intro: 'When you reinvest dividends, they buy more shares, which pay more dividends, which buy more shares. Over long periods, this quiet compounding can make a large difference to your results.',
  sections: [
    {h: 'Compounding with dividends', blocks: [
      {p: '**Dividend reinvestment** means using each dividend to buy more shares of the same investment, often automatically through a broker or a company plan. Your share count grows, and so does your future income, even if the dividend per share never rises.'},
      {table: {head: ['Fictional: $10,000 at a 4% yield, price flat', 'Take dividends as cash', 'Reinvest dividends'], rows: [['After 10 years: holding value', '$10,000', '$14,802'], ['After 10 years: cash received', '$4,000', '$0'], ['Total after 10 years', '$14,000', '$14,802'], ['After 25 years: total', '$20,000', '$26,658']]}}
    ]},
    {h: 'Trade-offs', blocks: [
      {p: 'The gap grows with time: after 25 years, reinvesting gives about a third more in this simple example. That is compounding at work, the same idea you met with savings, applied to dividends.'},
      {p: 'Reinvesting suits investors building wealth who don’t need the income now. Retirees living on income may prefer cash. Reinvesting automatically also means buying more of the same share every quarter, which can make a portfolio lopsided over time, so check your balance periodically. In taxable accounts, reinvested dividends are usually still treated as income in the year received; the taxes unit covers this.'},
      chk('$10,000 at 4% a year, reinvested, grows for 10 years. About what is it worth?', '$14,802', ['$14,000', '$10,400', '$40,000'], ['$14,000 ignores compounding.', '$10,400 is just one year.', '$40,000 confuses the rate with a multiple.'], 'Compounding: $10,000 × 1.04¹⁰ ≈ $14,802, beating simple dividends of $4,000.')
    ]}
  ],
  terms: [['Dividend reinvestment', 'Using dividends to buy more of the same investment.'], ['Compounding', 'Earning returns on earlier returns.'], ['Income investor', 'Someone who relies on investment income to spend.']],
  recap: ['Reinvested dividends buy more shares and more income.', 'The benefit grows with time.', 'Watch balance and taxes when reinvesting.'],
  sources: [SRC.compound, SRC.exDividend],
  quiz: [
    q('F', 'concept', 'What happens to a dividend that is reinvested?', 'Buys more of the same shares', ['Pays off debt', 'Cancels the dividend', 'Sells your shares'], 'Each dividend is used to add to your holding.'),
    q('F', 'concept', 'Who may prefer dividends as cash?', 'Retirees living on income', ['Only young savers starting out', 'Nobody ever', 'Only companies'], 'People who need income to spend often take cash.'),
    c('A', '$10,000 compounds at 4% a year for 25 years. What is it worth?', 'fv', [10000, 0.04, 25], 'usd', [20000, 11000, 14000], ok => `Compound for 25 years: $10,000 × 1.04²⁵ = ${ok}.`),
    c('A', '$5,000 compounds at 3% a year for 10 years. What is it worth?', 'fv', [5000, 0.03, 10], 'usd', [6500, 5150, 8000], ok => `Compound for ten years: $5,000 × 1.03¹⁰ = ${ok}.`),
    q('A', 'scenario', 'Years of automatic reinvestment make one share 40% of a portfolio. What should you do?', 'Review your balance', ['Ignore it and carry on', 'Buy more of it', 'Stop all investing'], 'Reinvesting into one holding can make a portfolio lopsided.'),
    q('A', 'scenario', 'Two savers hold the same share; one reinvests. Who has more shares after 20 years?', 'The reinvestor', ['The cash taker', 'Equal', 'Neither'], 'Reinvested dividends steadily add to the share count.'),
    q('N', 'reasoning', 'Why does reinvesting matter more over long periods?', 'Compounding builds on itself', ['Dividends rise every year by law', 'Prices always rise', 'It lowers taxes'], 'Each year’s new shares earn dividends in later years.'),
    q('N', 'reasoning', 'Why might reinvesting not avoid taxes?', 'Dividends may still count as income', ['Reinvesting is illegal', 'Taxes vanish', 'Shares are tax-free'], 'In taxable accounts, dividends are generally taxable when paid.')
  ]
},
{
  title: 'Special Dividends and One-Off Returns', level: 'Analytical', minutes: 7,
  objectives: ['Explain special dividends.', 'Separate regular from one-off payouts.', 'Calculate a fair ongoing yield.'],
  intro: 'Sometimes a company pays a large, one-time dividend, perhaps after selling a business or having an exceptional year. These payments are welcome, but they can distort the yield you see quoted.',
  sections: [
    {h: 'Regular and special', blocks: [
      {p: 'A **regular dividend** is paid on a schedule and expected to continue. A **special dividend** is a one-off payment, usually labeled as such by the company, often after an asset sale or an unusually strong year. Some data sources add special dividends into the trailing yield, which can make it look much higher than what you should expect going forward.'},
      {table: {head: ['Fictional firm: Selby Group (price $40)', 'Per share'], rows: [['Regular dividends last year', '$1.20'], ['Special dividend (land sale)', '$4.00'], ['Total paid', '$5.20'], ['Trailing yield including special', '13%'], ['Ongoing yield (regular only)', '3%']]}}
    ]},
    {h: 'Using the right yield', blocks: [
      {p: 'For judging future income, use the regular dividend. Selby’s 13% trailing yield is mostly a one-off; the ongoing yield is 3%. Also note that the share price usually drops by about the amount of the special dividend after the ex-dividend date, because cash has left the company.'},
      {p: 'Special dividends are often a sign of sensible capital allocation: returning cash the business can’t use well, rather than spending it on poor projects. But a company that pays “specials” every year is really paying a variable regular dividend, which you should then average over several years to estimate a fair yield.'},
      chk('Selby pays $1.20 regular and $4.00 special at a $40 price. What is the ongoing yield?', '3%', ['13%', '10%', '30%'], ['13% includes the one-off special dividend.', '10% counts only the special dividend.', '30% moves the decimal point.'], 'Use only the regular dividend: $1.20 ÷ $40 = 3% going forward.')
    ]}
  ],
  terms: [['Regular dividend', 'A dividend paid on a schedule, expected to continue.'], ['Special dividend', 'A one-off dividend, often after an asset sale.'], ['Ongoing yield', 'Yield based on regular dividends only.']],
  recap: ['Special dividends are one-offs.', 'Use regular dividends to judge future income.', 'Prices drop by about the special amount after the ex-date.'],
  sources: [SRC.exDividend, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a special dividend?', 'A one-off extra payment', ['A regular monthly payment', 'A stock split', 'A tax refund'], 'It is paid once, often after an asset sale or exceptional year.'),
    q('F', 'concept', 'Which dividend best predicts future income?', 'The regular dividend', ['The special dividend', 'The largest ever paid', 'None at all'], 'Regular dividends are expected to continue; specials are not.'),
    c('A', 'A share costs $40 and paid $5.20 in total last year. What is the trailing yield?', 'pctOf', [5.2, 40], 'pct1', [3, 7.7, 52], ok => `Divide total dividends by price: 5.20 ÷ 40 = ${ok}, inflated by the special.`),
    c('A', 'A share costs $50 with a $1.50 regular dividend. What is the ongoing yield?', 'pctOf', [1.5, 50], 'pct1', [33.3, 1.5, 0.3], ok => `Divide the regular dividend by price: 1.50 ÷ 50 = ${ok} going forward.`),
    q('A', 'scenario', 'A screen shows a 14% yield, mostly from a one-time payout. What should you do?', 'Use the regular dividend', ['Trust the 14% figure as shown', 'Expect 14% yearly', 'Ignore dividends'], 'Specials inflate trailing yields and won’t repeat.'),
    q('A', 'scenario', 'A firm pays a $4 special dividend. What usually happens to the price after the ex-date?', 'It drops by about $4', ['It rises by about $4', 'No change at all', 'It doubles'], 'Cash leaves the company, so the share is worth about that much less.'),
    q('N', 'reasoning', 'Why can special dividends signal good capital allocation?', 'Spare cash goes back to owners', ['They are always required', 'They raise debt', 'They lower sales'], 'Returning unneeded cash beats spending it on poor projects.'),
    q('N', 'reasoning', 'Why average specials paid every year?', 'They act like a variable dividend', ['They never vary', 'Averages are illegal', 'It raises yield'], 'Frequent specials are really a regular but uneven payout.')
  ]
},
{
  title: 'Is the Shareholder Return Sustainable?', level: 'Analytical', minutes: 7,
  objectives: ['Check if dividends and buybacks are funded sustainably.', 'Compare total payouts with free cash flow.', 'Spot returns funded by debt.'],
  intro: 'Generous payouts are only good news if the company can afford them year after year. The key test is whether dividends and buybacks together are paid from free cash flow, or from borrowing and asset sales.',
  sections: [
    {h: 'Total payout versus free cash flow', blocks: [
      {p: 'Add dividends and net buybacks to get **total payout**, then compare with free cash flow. If the payout is consistently below free cash flow, it is sustainable and leaves cash for debt repayment or growth. If it is consistently above, the gap must be funded with debt, cash reserves or asset sales, which cannot last.'},
      {table: {head: ['Fictional firm, 3-year totals', 'Free cash flow', 'Dividends', 'Net buybacks', 'Total payout ÷ FCF'], rows: [['Arden Foods', '$900M', '$450M', '$150M', '67%'], ['Merrow Telecom', '$600M', '$540M', '$360M', '150%']]}}
    ]},
    {h: 'Reading the result', blocks: [
      {p: 'Arden returns about two-thirds of its free cash and keeps the rest, which is comfortable. Merrow pays out one and a half times its free cash. Over three years, it must have borrowed or sold assets to fund the $300 million gap. Check its debt: if it is rising while payouts stay high, the returns are being financed rather than earned.'},
      {p: 'Use several years, since one year can be distorted by a big investment or a one-off cash inflow. A firm can briefly pay more than its free cash in a temporary dip, but a lasting gap is a warning that payouts may be cut. Sustainable shareholder returns grow with the business and are funded by it.'},
      chk('Merrow’s 3-year FCF was $600M; it paid $540M of dividends and $360M of buybacks. What is the funding gap?', '$300M', ['$900M', '$60M', '$240M'], ['$900M is the total payout, not the gap.', '$60M compares FCF with dividends only.', '$240M is not supported by the figures.'], 'Total payout $900M minus FCF $600M leaves a $300M gap funded another way.')
    ]}
  ],
  terms: [['Total payout', 'Dividends plus net buybacks.'], ['Funding gap', 'Payout above free cash flow, covered by debt or sales.'], ['Sustainable payout', 'A payout the business can fund from its own cash.']],
  recap: ['Compare dividends plus buybacks with free cash flow.', 'Payouts above FCF need debt or asset sales.', 'Use several years for a fair view.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is total payout?', 'Dividends plus net buybacks', ['Sales plus profit', 'Debt plus cash', 'Taxes plus wages paid to staff'], 'It is all the cash returned to owners in dividends and buybacks.'),
    q('F', 'concept', 'What makes a payout sustainable?', 'It is funded by free cash flow', ['It is funded by new borrowing', 'It is very large', 'It is paid monthly'], 'Payouts the business earns can continue.'),
    c('A', 'Dividends are $450M and net buybacks $150M; FCF is $900M. What share of FCF is paid out?', 'pctOf', [600, 900], 'pct1', [50, 150, 16.7], ok => `Divide total payout by FCF: 600 ÷ 900 = ${ok}, comfortably covered.`),
    c('A', 'Total payout is $900M and FCF $600M. What share of FCF is paid out?', 'pctOf', [900, 600], 'pct1', [66.7, 90, 300], ok => `Divide total payout by FCF: 900 ÷ 600 = ${ok}, more than it earns.`),
    q('A', 'scenario', 'A firm pays out more than its FCF every year while debt climbs. What is fair?', 'Returns are being financed', ['Returns are earned', 'Debt doesn’t matter', 'It must raise payouts'], 'Borrowing year after year to fund payouts can’t last.'),
    q('A', 'scenario', 'A firm pays above FCF one year due to a big new plant, then below in others. What is fair?', 'Likely fine over the cycle', ['A sure dividend cut', 'Proof of fraud', 'Nothing to check'], 'A temporary dip is different from a lasting gap.'),
    q('N', 'reasoning', 'Why use several years of totals?', 'Single years can mislead', ['Looking at one year is not allowed', 'Totals are fixed', 'It raises FCF'], 'Big investments or one-off inflows distort a single year.'),
    q('N', 'reasoning', 'Why is a lasting funding gap a warning?', 'Payouts may have to be cut', ['It raises sales for the firm', 'It lowers debt', 'It is always fine'], 'A firm can’t keep borrowing to pay owners forever.')
  ]
},
{
  title: 'A Shareholder Returns Review', level: 'Analytical', minutes: 7,
  objectives: ['Combine the unit’s checks into one review.', 'Apply it to two fictional firms.', 'Write a balanced view on shareholder returns.'],
  intro: 'Bring the unit together. A short review of shareholder returns looks at how much cash a company returns, how it returns it, whether that is affordable, and how it has grown, so you can tell dependable income from a mirage.',
  sections: [
    {h: 'Six checks', blocks: [
      {p: 'Review: 1) Dividend yield and shareholder yield. 2) Payout ratio from earnings. 3) Total payout against free cash flow. 4) Dividend growth over 5 years, against earnings growth. 5) Debt trend. 6) Any special dividends or one-offs in the quoted yield.'},
      {table: {head: ['Check', 'Fictional: Arden Foods', 'Fictional: Merrow Telecom'], rows: [['Dividend / shareholder yield', '3.3% / 3.3%', '8% / 13%'], ['Payout ratio (earnings)', '50%', '110%'], ['Total payout ÷ FCF (3 yrs)', '67%', '150%'], ['Dividend growth vs EPS growth', '6% vs 7%', '5% vs −3%'], ['Debt trend', 'Flat', 'Rising'], ['One-offs in yield', 'None', 'None']]}}
    ]},
    {h: 'From review to view', blocks: [
      {p: 'Merrow offers a far bigger yield, but it pays out more than it earns, dividends are growing while earnings shrink, and debt is rising. Its payouts look unsustainable. Arden’s yield is modest, but it is covered, growing in line with earnings and funded without new debt.'},
      {p: 'A balanced view on Arden: “Arden returns about 3% a year, covered comfortably by earnings and free cash flow, with dividends growing in step with profits. The income looks dependable; the price still needs checking against value.” Remember that high, unsustainable returns can end abruptly, while modest, covered returns that grow tend to compound quietly for years.'},
      chk('Merrow’s payout ratio is 110% and its debt is rising. What is the fairest view?', 'Its payout looks unsustainable', ['Its income is very safe', 'Debt is irrelevant', 'It should raise payouts'], ['Paying more than it earns isn’t safe.', 'Rising debt funds the payout, which matters.', 'Raising payouts would widen the gap.'], 'Paying out more than earnings while debt rises suggests a future cut.')
    ]}
  ],
  terms: [['Shareholder returns review', 'A structured check of how a firm returns cash.'], ['Dependable income', 'Payouts covered by earnings and cash.'], ['Mirage yield', 'A high yield that can’t be sustained.']],
  recap: ['Check yields, coverage, growth, debt and one-offs.', 'Covered, growing payouts beat big uncovered ones.', 'A returns review still needs a value check.'],
  sources: [SRC.finStatements, SRC.stocks, SRC.exDividend],
  quiz: [
    q('F', 'concept', 'What does a shareholder returns review check first?', 'Dividend and shareholder yield', ['The logo', 'The CEO’s age', 'Office size'], 'It starts with how much cash is returned relative to price.'),
    q('F', 'concept', 'What makes income dependable?', 'Coverage by earnings and cash', ['A very high yield', 'Rising debt', 'Special dividends paid every year'], 'Payouts the business can afford are more likely to last.'),
    c('A', 'Dividends grew from $1.00 to $1.34 over 5 years. What is the yearly growth rate?', 'cagr', [1, 1.34, 5], 'pct1', [34, 6.8, 13.4], ok => `The steady rate that turns $1.00 into $1.34 in five years is about ${ok} a year.`),
    c('A', 'EPS is $2.00 and the dividend $2.20. What is the payout ratio?', 'pctOf', [2.2, 2], 'pct1', [90.9, 10, 220], ok => `Divide the dividend by EPS: 2.20 ÷ 2.00 = ${ok}, more than it earns.`),
    q('A', 'scenario', 'A firm’s dividends grow 5% a year while EPS shrinks 3% a year. What is fair?', 'Growth may not last', ['Very safe', 'Guaranteed to rise', 'Irrelevant'], 'Dividends can’t outgrow shrinking earnings for long.'),
    q('A', 'scenario', 'A 3% yield is covered and grows with profits; a 9% yield is uncovered. Which is more dependable?', 'The covered 3% yield', ['The 9% yield', 'They are equal', 'Neither'], 'Covered, growing payouts are more likely to continue.'),
    q('N', 'reasoning', 'Why does a returns review still need a value check?', 'Price matters too', ['Dividends set prices', 'Value is irrelevant', 'It lowers taxes'], 'Even dependable income can be overpriced.'),
    q('N', 'reasoning', 'Why can modest, covered returns beat high, uncovered ones?', 'They last and compound', ['They are always larger', 'High yields are illegal', 'They avoid all risk'], 'Sustainable payouts keep growing instead of being cut.')
  ]
}
];

const exam = [
  xc(1, 'A', 'A share went from $30 to $33 and paid $1.50 of dividends. What is the TSR?', 'pctOf', [4.5, 30], 'pct1', [10, 5, 110], ok => `Add the $3 gain and $1.50 of dividends, then divide by $30: ${ok}.`),
  x(1, 'N', 'reasoning', 'Why can price-only returns understate dividend payers?', 'They leave out dividends', ['Dividends lower returns', 'Prices include dividends', 'They overstate debt'], 'Total return needs both price change and income.'),
  x(2, 'F', 'concept', 'What is the payout ratio?', 'Dividends ÷ net income', ['Share price ÷ earnings per share', 'Debt ÷ equity', 'Sales ÷ assets'], 'It shows what share of profit is paid out as dividends.'),
  x(2, 'A', 'scenario', 'A young, fast-growing firm pays no dividend. Is that a bad sign?', 'Not necessarily', ['Yes, always', 'It is illegal', 'It must be failing'], 'Growth firms often reinvest at high returns instead.'),
  xc(3, 'A', 'A $2.00 dividend grows 6% a year. What is it after 5 years?', 'fv', [2, 0.06, 5], 'usd2', [2.6, 2.12, 3.2], ok => `Compound for five years: $2.00 × 1.06⁵ = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why shouldn’t yield on cost guide new purchases?', 'New buyers pay today’s price', ['It is always zero', 'It is illegal', 'It ignores dividends'], 'What matters next is the yield and outlook from today.'),
  xc(4, 'A', 'A share falls from $60 to $30 with a $3 dividend unchanged. What is the new yield?', 'pctOf', [3, 30], 'pct1', [5, 20, 3], ok => `Divide the dividend by the new price: 3 ÷ 30 = ${ok}, doubled by the fall.`),
  x(4, 'A', 'scenario', 'A yield is triple its peers’ and FCF doesn’t cover the dividend. What is likely?', 'A dividend cut', ['A dividend raise', 'A safe payout', 'A share split'], 'Weak coverage and a very high yield often precede a cut.'),
  x(5, 'F', 'concept', 'What is a protective dividend cut?', 'A cut by a sound firm', ['A cut forced by failure', 'An illegal cut', 'A special dividend'], 'Healthy firms may cut to strengthen finances or fund opportunities.'),
  x(5, 'N', 'reasoning', 'Why can panic-selling after a cut be costly?', 'The price may already reflect it', ['Cuts always reverse', 'Selling is illegal', 'Dividends rise after'], 'Prices often fall before the announcement, so selling locks in losses.'),
  xc(6, 'A', 'Dividends are $200M and net buybacks $300M on a $5B market cap. What is shareholder yield?', 'pctOf', [500, 5000], 'pct1', [4, 6, 1], ok => `Divide total returned by market cap: 500 ÷ 5,000 = ${ok} a year.`),
  x(6, 'A', 'scenario', 'A firm buys back $400M of shares but issues $400M to staff. What do owners gain?', 'Little or nothing net', ['$400M', '$800M', 'Double the usual dividends'], 'The shares issued cancel out the shares bought back.'),
  x(7, 'F', 'concept', 'What happens when you reinvest dividends?', 'You buy more shares', ['You sell shares', 'You get a tax refund', 'You cancel the dividend'], 'Each dividend is used to add more shares to your holding.'),
  xc(7, 'A', '$20,000 compounds at 3% a year for 20 years. What is it worth?', 'fv', [20000, 0.03, 20], 'usd', [32000, 26000, 60000], ok => `Compound for 20 years: $20,000 × 1.03²⁰ = ${ok}.`),
  x(8, 'A', 'scenario', 'A screen shows a 15% yield after a one-time payout. What yield should you use?', 'The regular yield', ['The 15% yield shown', 'Zero', 'Double the 15%'], 'Special dividends won’t repeat, so use regular dividends.'),
  x(8, 'N', 'reasoning', 'Why does a share price drop after a special dividend?', 'Cash has left the firm', ['Dividends are not real', 'Taxes rise', 'Shares split in two'], 'The company is worth less once the cash is paid out.'),
  xc(9, 'A', 'Total payout is $750M and FCF $500M. What share of FCF is paid out?', 'pctOf', [750, 500], 'pct1', [66.7, 250, 75], ok => `Divide total payout by FCF: 750 ÷ 500 = ${ok}, more than it earns.`),
  x(9, 'N', 'reasoning', 'Why are payouts above FCF for years a warning?', 'They rely on debt or sales', ['They raise profits', 'They lower debt', 'They are always fine'], 'Financing payouts can’t continue indefinitely.'),
  x(10, 'A', 'scenario', 'Firm A yields 3% covered; Firm B yields 10% with rising debt. Which income is more dependable?', 'Firm A', ['Firm B', 'Equal', 'Neither'], 'Covered payouts without new debt are more likely to last.'),
  x(10, 'F', 'concept', 'What does a shareholder returns review not tell you?', 'Whether the price is right', ['How much is paid', 'If payouts are covered', 'How dividends grew'], 'You still need to compare price with value.')
];

module.exports = {unit: 35, tier: 'compact', status: 'complete', title: 'Dividends and Shareholder Returns', lessons, exam, sources: SRC};
