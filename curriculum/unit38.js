/* Unit 38: Competitive Advantages and Economic Moats (compact tier, plain-language standard).
   Builds on Unit 22 (sources of advantage: cost, brand, network effects, switching costs) without repeating it.
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - The 10-K describes the business, competition and risk factors (Investor.gov, How to Read a 10-K).
   - Operating income, taxes, assets and liabilities come from the financial statements (SEC, Beginners' Guide to
     Financial Statements; FINRA, Using Financial Statements).
   - Stock returns are not guaranteed (Investor.gov, Stocks FAQs).
   Return on invested capital, economic profit and the "moat" idea are standard analytical concepts described in
   general terms. Patents and licenses are described only as time-limited or rule-based, without legal specifics.
   All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('read10k', 'finStatements', 'finraStatements', 'stocks');

const lessons = [
{
  title: 'What an Economic Moat Is', level: 'Foundational', minutes: 6,
  objectives: ['Define an economic moat.', 'Explain why moats matter to long-term value.', 'Link moats to lasting high returns.'],
  intro: 'In Unit 22 you met the main kinds of competitive advantage. An economic moat is what you get when an advantage is strong enough to last for many years, protecting a company’s profits the way a moat protects a castle.',
  sections: [
    {h: 'Advantage that lasts', blocks: [
      {p: 'An **economic moat** is a lasting competitive advantage that lets a company earn high returns on its money for many years, despite rivals trying to copy it. Without a moat, high profits attract competitors, who add supply and cut prices until returns fall to ordinary levels.'},
      {table: {head: ['Fictional firm', 'Return on capital, 10 years ago', 'Today', 'Moat?'], rows: [['Selwyn Health', '22%', '21%', 'Likely: returns held up'], ['Fizzo Drinks', '25%', '9%', 'No: rivals caught up'], ['Pressly Print', '12%', '4%', 'No: industry shrinking']]}}
    ]},
    {h: 'Why investors care', blocks: [
      {p: 'A business that keeps earning high returns can reinvest its profits at those returns, compounding value for owners year after year. Without a moat, even a great year is likely to be followed by fading profits as competition arrives.'},
      {p: 'The key word is **lasting**. Many firms have a good product for a while; far fewer keep their edge for a decade or more. When you judge a moat, focus on evidence that returns have stayed high through good and bad years, and on the reasons rivals have not been able to close the gap. A moat is not a reason to pay any price, but it can justify paying more than for a business without one.'},
      chk('Fizzo’s return on capital fell from 25% to 9% as rivals copied it. What does this suggest?', 'It lacked a lasting moat', ['It has a wide moat', 'Returns don’t matter', 'Rivals had no effect'], ['A wide moat would have kept returns high.', 'Returns are the core evidence of a moat.', 'The fall followed competition directly.'], 'High returns that fade as rivals arrive show the advantage didn’t last.')
    ]}
  ],
  terms: [['Economic moat', 'A lasting advantage that protects high returns.'], ['Return on capital', 'Profit earned on the money invested in a business.'], ['Competition', 'Rivals trying to win the same customers.']],
  recap: ['A moat is an advantage that lasts for many years.', 'Without one, competition pulls returns down.', 'Look for high returns held through good and bad years.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is an economic moat?', 'A lasting competitive advantage', ['A one-time jump in yearly sales', 'A large pile of cash and no debt', 'A famous brand name, whatever its profits'], 'It protects a firm’s high returns from rivals over many years.'),
    q('F', 'concept', 'What usually happens to high profits without a moat?', 'Rivals compete them away', ['They keep rising with inflation', 'Customers pay more each year', 'Taxes take most of the gain'], 'Competitors enter and push returns toward ordinary levels.'),
    c('A', 'Return on capital fell from 25% to 9%. How many points did it fall?', 'diff', [25, 9], 'num1', [34, 2.8, 64], ok => `Subtract: 25 − 9 = ${ok} percentage points lower.`),
    c('A', 'A firm earns 21% on $500 million of capital. What is its yearly profit in millions?', 'product', [500, 0.21], 'int', [21, 2381, 521], ok => `Multiply capital by the return: 500 × 0.21 = ${ok} million a year.`),
    q('A', 'scenario', 'A firm’s returns stayed near 20% through two recessions. What does that suggest?', 'A likely moat', ['No moat', 'Bad management', 'Rising debt'], 'Returns that hold up in bad times are strong moat evidence.'),
    q('A', 'scenario', 'A hit product doubles profits, then rivals copy it within two years. What is fair?', 'No lasting moat yet', ['A wide moat', 'A guaranteed winner', 'A value trap'], 'A temporary edge that rivals quickly copy is not a moat.'),
    q('N', 'reasoning', 'Why do moats help long-term owners?', 'High returns can compound', ['They guarantee the share will rise', 'They remove the need for analysis', 'They keep the share price stable'], 'Reinvesting at high returns builds value year after year.'),
    q('N', 'reasoning', 'Why doesn’t a moat justify any price?', 'Value still depends on price', ['Moats always fade within a year', 'Moats are easy to measure exactly', 'Moats only matter for small firms'], 'Even a great business can be overpriced.')
  ]
},
{
  title: 'Return on Invested Capital', level: 'Foundational', minutes: 7,
  objectives: ['Define return on invested capital.', 'Calculate it from simple figures.', 'Compare it across companies.'],
  intro: 'The best single number for spotting a moat is return on invested capital. It shows how much profit a business earns on all the money tied up in running it, whether that money came from owners or lenders.',
  sections: [
    {h: 'The measure', blocks: [
      {p: '**Return on invested capital (ROIC)** is operating profit after tax divided by **invested capital**, the money tied up in the business. A simple version of invested capital is shareholders’ equity plus debt minus cash. Because it includes debt, ROIC isn’t flattered by heavy borrowing the way return on equity can be.'},
      {table: {head: ['Fictional firm', 'Operating profit after tax', 'Invested capital', 'ROIC'], rows: [['Selwyn Health', '$210M', '$1,000M', '21%'], ['Corlan Rail', '$480M', '$6,000M', '8%'], ['Tamsin Software', '$300M', '$750M', '40%']]}}
    ]},
    {h: 'Reading ROIC', blocks: [
      {p: 'Tamsin earns 40 cents a year on each dollar it has invested; Corlan earns 8 cents. Railways need huge amounts of track and trains, so their ROIC is naturally lower, while software firms need little physical capital.'},
      {p: 'To estimate operating profit after tax, multiply operating profit by one minus the tax rate. For invested capital, use the balance sheet, ideally an average of the start and end of the year. Look at ROIC over many years, not one: a moat shows up as ROIC that stays well above the company’s cost of capital, the subject of the next lesson. Compare ROIC with peers, since normal levels vary by industry.'},
      chk('Selwyn earns $210M after tax on $1,000M of invested capital. What is its ROIC?', '21%', ['4.8%', '210%', '79%'], ['4.8% divides capital by profit and moves the decimal.', '210% forgets that capital is $1,000M.', '79% is what is left after subtracting.'], 'Divide profit after tax by invested capital: 210 ÷ 1,000 = 21%.')
    ]}
  ],
  terms: [['Return on invested capital (ROIC)', 'Operating profit after tax divided by invested capital.'], ['Invested capital', 'Equity plus debt minus cash, the money tied up in the business.'], ['Capital-light business', 'A firm that needs little physical capital to grow.']],
  recap: ['ROIC = operating profit after tax ÷ invested capital.', 'It includes debt, so leverage doesn’t flatter it.', 'Look at many years and compare with peers.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does ROIC measure?', 'Profit on all money invested', ['Profit on owners’ equity only', 'Sales growth on new products', 'Cash left after paying dividends'], 'It shows returns on both owners’ and lenders’ money.'),
    q('F', 'concept', 'Why isn’t ROIC flattered by borrowing?', 'Debt is in invested capital', ['Interest is added back to profit', 'It ignores the balance sheet', 'Borrowed money is subtracted twice'], 'Including debt means borrowed money counts in the base.'),
    c('A', 'Operating profit is $400M and the tax rate 25%. What is operating profit after tax, in millions?', 'product', [400, 0.75], 'int', [100, 425, 375], ok => `Multiply by one minus the tax rate: 400 × 0.75 = ${ok} million.`),
    c('A', 'Profit after tax is $300M on $750M of invested capital. What is ROIC?', 'pctOf', [300, 750], 'pct1', [250, 4, 60], ok => `Divide profit after tax by capital: 300 ÷ 750 = ${ok} a year.`),
    q('A', 'scenario', 'A railway’s ROIC is 8% and a software firm’s is 40%. Is the railway badly run?', 'Not necessarily', ['Yes, clearly', 'Railways can’t profit', 'Software is illegal'], 'Railways need far more capital, so lower ROIC is normal.'),
    q('A', 'scenario', 'A firm’s ROE is 30% but its ROIC is 7%. What might explain it?', 'Heavy borrowing', ['No debt', 'Huge cash', 'A share split'], 'Debt boosts ROE but not ROIC, which includes borrowed capital.'),
    q('N', 'reasoning', 'Why look at ROIC over many years?', 'A moat shows as lasting returns', ['One year’s ROIC is always wrong', 'ROIC is only reported every decade', 'Older years count more than recent ones'], 'Durability, not a single strong year, is the sign of a moat.'),
    q('N', 'reasoning', 'Why compare ROIC with peers?', 'Normal levels vary by industry', ['Peers must all report the same ROIC', 'It shows which firm has more debt', 'ROIC means little without a share price'], 'Capital needs differ, so compare like with like.')
  ]
},
{
  title: 'Creating Value: ROIC versus Cost of Capital', level: 'Foundational', minutes: 7,
  objectives: ['Define the cost of capital.', 'Calculate economic profit.', 'Explain why growth only creates value above the cost of capital.'],
  intro: 'A company only creates value when it earns more on its money than that money costs. The gap between ROIC and the cost of capital tells you whether growth is helping owners or quietly hurting them.',
  sections: [
    {h: 'The cost of capital', blocks: [
      {p: 'The **cost of capital** is the return that lenders and owners require for providing money to the business, blending the interest on debt with the return shareholders expect. It is closely related to the discount rate you used in the DCF unit. **Economic profit** is (ROIC − cost of capital) × invested capital.'},
      {table: {head: ['Fictional firm', 'ROIC', 'Cost of capital', 'Invested capital', 'Economic profit'], rows: [['Selwyn Health', '21%', '8%', '$1,000M', '+$130M'], ['Corlan Rail', '8%', '8%', '$6,000M', '$0'], ['Rennet Mills', '5%', '8%', '$2,000M', '−$60M']]}}
    ]},
    {h: 'Why growth isn’t always good', blocks: [
      {p: 'When Selwyn invests another dollar at 21%, it creates value, because that dollar costs only 8%. When Rennet invests another dollar at 5%, it destroys value, even though its profit in dollars rises. Corlan breaks even: growth neither helps nor hurts.'},
      {p: 'This is why growth alone is not the goal. Growth creates value only when ROIC is above the cost of capital, and the bigger the gap, the more each dollar of growth is worth. A moat is what keeps that gap open. When you see a firm growing quickly with ROIC below its cost of capital, ask whether it should be growing at all.'},
      chk('Selwyn earns 21% ROIC on $1,000M with an 8% cost of capital. What is its economic profit?', '$130M', ['$210M', '$80M', '$290M'], ['$210M is profit after tax, ignoring the cost of capital.', '$80M is the cost of the capital, not the profit above it.', '$290M adds the two instead of subtracting.'], '(21% − 8%) × $1,000M = $130M of value created a year.')
    ]}
  ],
  terms: [['Cost of capital', 'The return lenders and owners require.'], ['Economic profit', '(ROIC − cost of capital) × invested capital.'], ['Value creation', 'Earning more on capital than it costs.']],
  recap: ['Value is created when ROIC beats the cost of capital.', 'Economic profit measures that gap in dollars.', 'Growth below the cost of capital destroys value.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is the cost of capital?', 'The return investors require', ['The interest rate on bank savings', 'The price paid for new equipment', 'The fee charged by the stock exchange'], 'It blends the required returns of lenders and owners.'),
    q('F', 'concept', 'When does growth create value?', 'ROIC above cost of capital', ['Any growth at all', 'ROIC below cost', 'When debt rises'], 'Each new dollar must earn more than it costs.'),
    c('A', 'ROIC is 5%, cost of capital 8%, invested capital $2,000M. What is economic profit in millions?', 'product', [2000, -0.03], 'int', [60, 100, 160], ok => `(5% − 8%) × 2,000 = ${ok} million, so value is destroyed.`),
    c('A', 'ROIC is 15%, cost of capital 9%, invested capital $800M. What is economic profit in millions?', 'product', [800, 0.06], 'int', [120, 72, 192], ok => `(15% − 9%) × 800 = ${ok} million of value created.`),
    q('A', 'scenario', 'A firm doubles its size, but its ROIC stays at 5% against an 8% cost of capital. What happened to value?', 'It fell further', ['It doubled', 'No change', 'It is guaranteed'], 'More capital at a negative spread destroys more value.'),
    q('A', 'scenario', 'A firm earns exactly its cost of capital. What does extra growth do?', 'Neither adds nor destroys value', ['Creates value, as profit grows', 'Destroys value, as costs rise', 'Raises the cost of capital'], 'At a zero spread, growth just breaks even.'),
    q('N', 'reasoning', 'Why can rising dollar profits hide value destruction?', 'Capital may cost more than it earns', ['Profits are always overstated', 'Dollar profits ignore sales growth', 'Taxes rise faster than profits do'], 'A firm can earn more dollars while earning less than its capital costs.'),
    q('N', 'reasoning', 'How does a moat relate to economic profit?', 'It keeps the gap open', ['It closes the gap', 'It has no link', 'It raises the cost'], 'A moat lets a firm keep earning above its cost of capital.')
  ]
},
{
  title: 'Moat Evidence in the Numbers', level: 'Applied', minutes: 7,
  objectives: ['List financial signs of a moat.', 'Test pricing power.', 'Combine several signs before concluding.'],
  intro: 'Companies often claim to have a moat in their reports and presentations. The numbers let you check those claims. A real moat leaves clear fingerprints in the financial statements over many years.',
  sections: [
    {h: 'Fingerprints of a moat', blocks: [
      {p: 'Look for: ROIC well above the cost of capital for 10 years or more; stable or rising margins, even in bad years; **pricing power**, meaning the ability to raise prices without losing many customers; steady or rising market share; and strong free cash flow.'},
      {table: {head: ['Fictional: Selwyn Health', 'Year 1', 'Year 4', 'Year 7', 'Year 10'], rows: [['ROIC', '20%', '22%', '19%', '21%'], ['Operating margin', '24%', '25%', '23%', '25%'], ['Average price rise', '—', '+4%', '+3%', '+4%'], ['Market share', '18%', '19%', '20%', '21%']]}}
    ]},
    {h: 'Testing pricing power', blocks: [
      {p: 'Pricing power is one of the strongest signs. If a firm raises prices by more than inflation, and its sales volumes and market share hold up, customers value it highly. If price rises lead to lost share, the advantage is weaker than claimed.'},
      {p: 'No single sign proves a moat. A firm might show high ROIC simply because its industry is booming for a few years. Combine the numbers with the story: is there a clear reason, such as switching costs, scale or a network effect, that explains them? When the story and the numbers agree over a full business cycle, you can be more confident. When they disagree, trust the numbers.'},
      chk('Selwyn raised prices about 4% a year while gaining market share. What does that suggest?', 'Strong pricing power', ['Weak pricing power', 'No customers', 'Falling demand'], ['Weak pricing power would mean losing share.', 'Rising share shows customers stayed.', 'Gaining share isn’t a sign of falling demand.'], 'Raising prices while gaining share shows customers value the product highly.')
    ]}
  ],
  terms: [['Pricing power', 'Ability to raise prices without losing many customers.'], ['Market share', 'A firm’s portion of total industry sales.'], ['Business cycle', 'The economy’s pattern of expansion and slowdown.']],
  recap: ['Look for lasting ROIC, steady margins and pricing power.', 'Rising share plus price rises is strong evidence.', 'Combine numbers with a clear explanation.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is pricing power?', 'Raising prices without losing customers', ['Setting prices below every rival', 'Charging the same price everywhere', 'Cutting prices to win new customers'], 'Customers keep buying even as prices rise above inflation.'),
    q('F', 'concept', 'Which is a moat fingerprint?', 'ROIC high for 10+ years', ['One great year', 'Rising debt', 'Falling margins'], 'Returns that stay high for a decade or more are a core sign.'),
    c('A', 'Market share rose from 18% to 21%. How many points did it gain?', 'diff', [21, 18], 'num1', [39, 1.2, 16.7], ok => `Subtract: 21 − 18 = ${ok} percentage points gained.`),
    c('A', 'A $50 product rises 4% a year for 3 years. What is the price then?', 'fv', [50, 0.04, 3], 'usd2', [56, 52, 62], ok => `Compound for three years: $50 × 1.04³ = ${ok}.`),
    q('A', 'scenario', 'A firm raises prices 8% and loses a fifth of its customers. What does it suggest?', 'Weak pricing power', ['Strong pricing power', 'A wide moat', 'No change'], 'Losing many customers after a price rise shows a weak position.'),
    q('A', 'scenario', 'A firm’s ROIC is high only during an industry boom. What is fair?', 'The moat is unproven', ['It has a wide moat', 'It can’t compete', 'It must be fraud'], 'Booms lift everyone; a moat must hold up in bad years too.'),
    q('N', 'reasoning', 'Why trust the numbers when they disagree with the story?', 'Results reveal reality', ['Stories are always false', 'Numbers set prices', 'It is required'], 'A claimed moat should show up in lasting results.'),
    q('N', 'reasoning', 'Why judge over a full business cycle?', 'Good years alone mislead', ['Recessions don’t affect moats', 'Booms show a firm’s true returns', 'The latest year is all that matters'], 'A real moat protects returns in downturns too.')
  ]
},
{
  title: 'Patents, Licenses and Efficient Scale', level: 'Applied', minutes: 7,
  objectives: ['Describe intangible and legal advantages.', 'Explain efficient scale.', 'Judge how long these advantages last.'],
  intro: 'Unit 22 covered cost, brand, network and switching-cost advantages. Two more sources of moats are legal protections such as patents and licenses, and markets that are only big enough for a few firms.',
  sections: [
    {h: 'Legal and intangible protections', blocks: [
      {p: 'A **patent** gives an inventor the right to stop others from using an invention for a limited period. A **license** or permit from a government, such as approval to run a utility or broadcast, can limit how many firms may operate. Both can keep rivals out, but both have limits: patents expire, and licenses can be changed or withdrawn by rule-makers.'},
      {table: {head: ['Fictional firm', 'Advantage', 'Key risk'], rows: [['Lumora Bio', 'Patent on a top-selling drug', 'Patent expires in 4 years'], ['Halden Utility', 'Regulated license for its region', 'Regulators set allowed returns'], ['Tollway Co.', 'Only bridge across a wide river', 'A new bridge could be approved']]}}
    ]},
    {h: 'Efficient scale', blocks: [
      {p: '**Efficient scale** describes a market that is only big enough for one or a few firms to earn decent returns. A pipeline, an airport or a regional cement plant may face little competition simply because a new rival would split a small market and leave both unprofitable.'},
      {p: 'For patents, find when key patents expire and how much revenue depends on them; sales can fall sharply once cheaper copies arrive. For licensed or regulated firms, the moat is real but the returns are often capped. For efficient scale, ask whether demand could grow enough to attract a rival. In each case, judge how many years the advantage is likely to last.'},
      chk('Lumora earns 60% of sales from a drug whose patent expires in 4 years. What is the main risk?', 'Sales fall when copies arrive', ['Sales double', 'Taxes vanish', 'No risk'], ['Expiry usually brings cheaper competition, not higher sales.', 'Patent expiry has nothing to do with taxes.', 'Heavy reliance on one patent is a clear risk.'], 'When the patent ends, rivals can sell copies and take much of those sales.')
    ]}
  ],
  terms: [['Patent', 'A time-limited right to stop others using an invention.'], ['License', 'Official permission to operate, which can limit rivals.'], ['Efficient scale', 'A market big enough for only a few profitable firms.']],
  recap: ['Patents and licenses can keep rivals out.', 'Patents expire; licenses can be changed.', 'Small markets may support only one or a few firms.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a key limit of a patent?', 'It expires', ['It lasts forever', 'It raises taxes', 'It must be shared'], 'Patents protect an invention only for a limited period.'),
    q('F', 'concept', 'What is efficient scale?', 'A market fitting few firms', ['Running factories at full speed', 'Cutting costs by hiring fewer staff', 'Selling in as many markets as possible'], 'A small market can’t support many profitable rivals.'),
    c('A', 'A drug brings $600M of $1,000M in sales. What share of sales depends on it?', 'pctOf', [600, 1000], 'pct1', [40, 166.7, 6], ok => `Divide drug sales by total: 600 ÷ 1,000 = ${ok} of sales.`),
    c('A', 'After a patent ends, drug sales fall from $600M to $150M. What is the percent change?', 'pctChange', [600, 150], 'pct1', [-25, -450, 300], ok => `Change ÷ start: (150 − 600) ÷ 600 = ${ok} after expiry.`),
    q('A', 'scenario', 'A utility has a strong license, but regulators cap its returns. How would you describe its moat?', 'Real but with capped returns', ['No moat, since returns are capped', 'A wide moat with unlimited returns', 'A moat that rivals can easily cross'], 'Licenses keep rivals out, while regulation limits profits.'),
    q('A', 'scenario', 'A small town’s only cement plant faces fast-growing demand. What could change?', 'A rival may now enter', ['Nothing ever', 'Prices must fall to zero', 'The plant must close'], 'Growing demand can make room for a new competitor.'),
    q('N', 'reasoning', 'Why check when key patents expire?', 'Sales can drop after expiry', ['Expiry usually raises sales', 'Patents last as long as the firm', 'Expiry lowers the firm’s tax rate'], 'Expiry opens the door to cheaper copies.'),
    q('N', 'reasoning', 'Why can a license-based moat be fragile?', 'Rule-makers can change it', ['Licenses last forever', 'Rivals can’t lobby', 'It is illegal'], 'New rules or decisions can let competitors in.')
  ]
},
{
  title: 'Moat Width and Trend', level: 'Applied', minutes: 7,
  objectives: ['Describe moats as wide, narrow or none.', 'Judge whether a moat is widening or narrowing.', 'Use trends in the numbers as evidence.'],
  intro: 'Not all moats are equal. Some are wide and likely to last decades; others are narrow and may last only a few years. Just as important is direction: is the moat getting wider or being filled in?',
  sections: [
    {h: 'Width', blocks: [
      {p: 'Analysts often describe a moat as **wide** (likely to protect high returns for 20 years or more), **narrow** (likely to last around 10 years) or **none**. These are judgments, not measurements, but they force you to think about how long the advantage might last.'},
      {table: {head: ['Fictional firm', 'Source of advantage', 'Width', 'Trend'], rows: [['Selwyn Health', 'High switching costs for hospitals', 'Wide', 'Stable'], ['Brook Outdoor', 'Loyal customers, strong brand', 'Narrow', 'Narrowing (online rival)'], ['Tamsin Software', 'Network effect among users', 'Narrow', 'Widening']]}}
    ]},
    {h: 'Direction', blocks: [
      {p: 'A **widening moat** gets stronger over time, for example as a network grows or a company’s scale advantage increases. A **narrowing moat** is being worn away by new rivals, new technology or changing customer habits. Trends in the numbers help: rising ROIC, margins and market share suggest widening; falling ones suggest narrowing.'},
      {p: 'Direction can matter more than current width. A firm with a narrow but widening moat may become much more valuable, while a wide but narrowing moat may still look strong today yet be heading for trouble. Watch the trend each year as new results arrive, and note what is driving it.'},
      chk('Brook’s market share fell from 12% to 9% as an online rival grew. What trend is that?', 'A narrowing moat', ['A widening moat', 'No change', 'A wide moat'], ['Widening would show rising share.', 'Losing a quarter of its share is a change.', 'Width is a level; this question is about direction.'], 'Falling share to a new rival suggests the advantage is being worn away.')
    ]}
  ],
  terms: [['Wide moat', 'An advantage likely to last 20 years or more.'], ['Narrow moat', 'An advantage likely to last around 10 years.'], ['Moat trend', 'Whether an advantage is strengthening or weakening.']],
  recap: ['Moats can be wide, narrow or none.', 'Direction can matter more than width.', 'Use ROIC, margin and share trends as evidence.'],
  sources: [SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is a narrowing moat?', 'An advantage wearing away', ['An advantage that is growing', 'A moat around a small market', 'A moat that is newly patented'], 'Rivals, technology or habits are eroding the edge.'),
    q('F', 'concept', 'Which suggests a widening moat?', 'Rising ROIC and share', ['Falling margins', 'Losing customers', 'Rising complaints'], 'Improving returns and share point to a growing advantage.'),
    c('A', 'Market share fell from 12% to 9%. What is the percent change?', 'pctChange', [12, 9], 'pct1', [-3, 33.3, -75], ok => `Change ÷ start: (9 − 12) ÷ 12 = ${ok}, a quarter of its share lost.`),
    c('A', 'ROIC rose from 15% to 24% over five years. How many points did it rise?', 'diff', [24, 15], 'num1', [39, 1.6, 60], ok => `Subtract: 24 − 15 = ${ok} percentage points higher.`),
    q('A', 'scenario', 'A network grows each year and users rarely leave. What trend fits?', 'Widening', ['Narrowing', 'None', 'Shrinking'], 'More users make the network more valuable to each user.'),
    q('A', 'scenario', 'A wide-moat firm’s margins have fallen three years in a row. What should you do?', 'Investigate the cause', ['Ignore it', 'Buy more at once', 'Assume it’s permanent'], 'A falling trend may signal the moat is starting to narrow.'),
    q('N', 'reasoning', 'Why can direction matter more than width?', 'It shows where returns are heading', ['Width is never measurable', 'Direction sets the share price', 'Narrow moats always widen in time'], 'Future value depends on whether the edge grows or fades.'),
    q('N', 'reasoning', 'Why are width labels judgments?', 'Future durability is uncertain', ['Rule-makers assign them yearly', 'They come straight from ROIC', 'Every analyst must use the same label'], 'No one can measure precisely how long an edge will last.')
  ]
},
{
  title: 'How Moats Erode', level: 'Applied', minutes: 7,
  objectives: ['List common causes of moat erosion.', 'Spot early warning signs.', 'Avoid overpaying for a fading moat.'],
  intro: 'Even strong moats can be filled in. New technology, changing habits, new rules and poor management have all brought down companies that once seemed unbeatable. Learning the common causes helps you notice early.',
  sections: [
    {h: 'Common causes', blocks: [
      {p: 'Moats erode when: new technology makes the advantage less relevant; customers’ habits change; regulators open a market or cap prices; patents expire; a determined, well-funded rival accepts years of losses to win share; or managers neglect the core business while chasing new projects.'},
      {table: {head: ['Fictional case', 'Old advantage', 'What eroded it'], rows: [['Pressly Print', 'Largest printing network', 'Customers moved online'], ['Fizzo Drinks', 'Famous brand', 'Cheaper rivals and new tastes'], ['Tollway Co.', 'Only river crossing', 'A second bridge approved']]}}
    ]},
    {h: 'Early warning signs', blocks: [
      {p: 'Erosion usually shows up gradually: slowly falling market share, discounts needed to keep customers, rising marketing costs just to stand still, shrinking margins, and management talk shifting from the core business to new ventures. Customer reviews and rival products can also give clues before the numbers do.'},
      {p: 'The danger for investors is that a business with a famous history can still trade at a high multiple while its moat quietly erodes. When you see several warning signs together, lower your estimate of how long high returns will last, which lowers your estimate of value. It is better to adjust early than to wait for a sharp fall.'},
      chk('A once-dominant firm needs bigger discounts each year to keep customers. What does it suggest?', 'Its moat is eroding', ['Its moat is widening', 'Pricing power is rising', 'Nothing important'], ['Widening moats don’t need ever-bigger discounts.', 'Needing discounts shows falling pricing power.', 'This is a classic warning sign.'], 'Having to cut prices to keep customers shows the advantage is weakening.')
    ]}
  ],
  terms: [['Moat erosion', 'The gradual weakening of a competitive advantage.'], ['Disruption', 'New technology or methods that undermine old businesses.'], ['Warning sign', 'An early clue that an advantage is weakening.']],
  recap: ['Technology, habits, rules and rivals can erode moats.', 'Watch share, discounts, margins and management focus.', 'Adjust value estimates early.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which can erode a moat?', 'New technology', ['A rising share price', 'A new logo', 'A stock split'], 'Technology can make an old advantage matter less.'),
    q('F', 'concept', 'What is disruption?', 'New methods undermining old ones', ['A sudden fall in the share price', 'A strike that halts production', 'A change of CEO and strategy'], 'Disruptive change can overturn established businesses.'),
    c('A', 'Marketing rose from $40M to $55M while sales stayed flat. What is the percent rise?', 'pctChange', [40, 55], 'pct1', [15, 27.3, 137.5], ok => `Change ÷ start: (55 − 40) ÷ 40 = ${ok} with no sales gain.`),
    c('A', 'Operating margin fell from 25% to 19% over four years. How many points did it fall?', 'diff', [25, 19], 'num1', [44, 1.3, 24], ok => `Subtract: 25 − 19 = ${ok} percentage points lower.`),
    q('A', 'scenario', 'A rival with deep pockets accepts years of losses to win share. What is at risk?', 'The leader’s moat', ['Nothing at all', 'The rival’s taxes', 'The leader’s logo'], 'A determined, well-funded rival can wear down an advantage.'),
    q('A', 'scenario', 'Managers talk mostly about new ventures while the core business slips. What is fair?', 'A warning sign', ['A sign of strength', 'Irrelevant', 'A tax benefit'], 'Neglecting the core can let its advantage erode.'),
    q('N', 'reasoning', 'Why can a famous firm stay expensive while its moat erodes?', 'Reputation lags reality', ['Fame stops erosion', 'Prices are fixed', 'Moats never erode'], 'Investors may rely on history and miss gradual decline.'),
    q('N', 'reasoning', 'Why does moat erosion lower value?', 'High returns last fewer years', ['It raises the cost of capital to zero', 'It cuts this year’s dividend by law', 'It forces the firm to issue shares'], 'A shorter period of high returns means less total value.')
  ]
},
{
  title: 'What a Moat Is Worth', level: 'Analytical', minutes: 7,
  objectives: ['Link moat length to business value.', 'Compare values with short and long high-return periods.', 'Avoid paying for a moat twice.'],
  intro: 'A moat matters because it lengthens the time a company can earn high returns. In valuation terms, it lets you assume growth and returns stay strong for longer, which can raise value a lot. But it is easy to overpay for it.',
  sections: [
    {h: 'Longer high returns, higher value', blocks: [
      {p: 'In a DCF, a moat shows up as a longer period of high growth and high returns before they fade to ordinary levels. Two firms can have the same profits today but very different values if one keeps its edge for 15 years and the other for 3.'},
      {table: {head: ['Fictional comparison (same profit today)', 'Years of above-average growth', 'Fair P/E (illustrative)'], rows: [['No moat', '0–2', '12'], ['Narrow moat', 'About 10', '18'], ['Wide moat', '20 or more', '25']]}}
    ]},
    {h: 'Don’t pay twice', blocks: [
      {p: 'The fair P/Es above are illustrations of how the length of the advantage changes value, not rules. The real lesson: a wide-moat firm deserves a higher price, but only up to a point. If the market already prices the moat fully, or more than fully, the investment can still disappoint even if the moat holds.'},
      {p: 'A common mistake is **paying twice**: buying a wide-moat firm at a very high multiple and also assuming fast growth forever in your own estimate. Be honest about how long the advantage will last and what growth is realistic, then compare your value with the price. The best opportunities often come when a wide-moat business is temporarily out of favor and priced like an ordinary one.'},
      chk('A wide-moat firm trades at 40 times earnings, and your fair P/E is 25. What is fair?', 'It may be overpriced', ['It is a sure bargain', 'Moats make any price fine', 'P/E is irrelevant'], ['40 is well above the fair P/E of 25.', 'A moat doesn’t justify any price.', 'P/E still measures what you pay.'], 'Even a wide moat can be priced too high; 40 is well above 25.')
    ]}
  ],
  terms: [['High-return period', 'The years a firm keeps earning above-normal returns.'], ['Paying twice', 'Overpaying for a moat and also assuming too much growth.'], ['Out of favor', 'Temporarily unpopular with investors.']],
  recap: ['Moats lengthen the high-return period.', 'Longer advantages support higher values.', 'Don’t pay twice for the same moat.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How does a moat show up in a DCF?', 'Longer high returns', ['Lower sales', 'Higher taxes', 'More shares'], 'It extends the period before returns fade to normal.'),
    q('F', 'concept', 'What is “paying twice” for a moat?', 'Overpaying and over-assuming', ['Buying the same share two times', 'Paying tax on gains and dividends', 'Paying a fee to two brokers'], 'It combines a rich price with too-hopeful growth.'),
    c('A', 'EPS is $3 and a fair P/E is 25. What is the fair price?', 'product', [3, 25], 'usd2', [28, 8.33, 100], ok => `Multiply EPS by the fair P/E: $3 × 25 = ${ok}.`),
    c('A', 'EPS is $3 and a fair P/E is 12. What is the fair price?', 'product', [3, 12], 'usd2', [15, 4, 75], ok => `Multiply EPS by the fair P/E: $3 × 12 = ${ok}, far less without a moat.`),
    q('A', 'scenario', 'A wide-moat firm is out of favor and trades at an ordinary P/E. What might it be?', 'A strong opportunity', ['A value trap for sure', 'Overpriced', 'Worthless'], 'Paying an ordinary price for an exceptional business can work well.'),
    q('A', 'scenario', 'Your model assumes 20% growth for 20 years for a firm at 50× earnings. What is the risk?', 'Paying twice', ['No risk', 'Too cautious', 'Ignoring the moat'], 'Rich price plus hopeful growth leaves no margin of safety.'),
    q('N', 'reasoning', 'Why can a moat stock disappoint even if the moat holds?', 'The price already reflected it', ['Moats always fail within a few years', 'Its dividends must be cut by law', 'Prices ignore company results'], 'If the moat is fully priced in, there is little left to gain.'),
    q('N', 'reasoning', 'Why are illustrative fair P/Es not rules?', 'Each case differs', ['They are set by law', 'They never change', 'P/E is meaningless'], 'Growth, risk and rates all change what is fair.')
  ]
},
{
  title: 'Moats and Reinvestment', level: 'Analytical', minutes: 7,
  objectives: ['Link growth to ROIC and reinvestment.', 'Calculate growth from the reinvestment rate.', 'Judge what a moat firm should do with its cash.'],
  intro: 'The most valuable moats belong to firms that can pour lots of new money into their business at high returns. A moat with no room to reinvest is still good, but the profits are better returned to owners than spent on weak projects.',
  sections: [
    {h: 'Growth from reinvestment', blocks: [
      {p: 'The **reinvestment rate** is the share of after-tax operating profit that a firm puts back into the business. A useful rule of thumb links the two ideas: growth in operating profit ≈ ROIC × reinvestment rate. A firm earning 20% on capital that reinvests half its profit can grow about 10% a year without borrowing or issuing shares.'},
      {table: {head: ['Fictional firm', 'ROIC', 'Reinvestment rate', 'Implied growth'], rows: [['Selwyn Health', '20%', '50%', '10%'], ['Halden Utility', '7%', '60%', '4.2%'], ['Quill Ink (wide moat, small market)', '30%', '10%', '3%']]}}
    ]},
    {h: 'Using the cash well', blocks: [
      {p: 'Selwyn has both a moat and room to reinvest, the most powerful combination for long-term owners. Quill earns 30% on capital but its niche market is small, so it can reinvest only a little. The sensible choice for Quill is to return most of its cash through dividends or buybacks at sensible prices.'},
      {p: 'Watch for moat firms that try to force growth by moving into unrelated markets where they have no advantage. Those projects usually earn far less than the core business, dragging down overall ROIC. When you read the capital spending plans in the yearly report, ask whether new money is going into the moat or outside it, and whether the expected return clears the cost of capital.'},
      chk('A firm earns 20% ROIC and reinvests 50% of its profit. About how fast can it grow?', '10% a year', ['70% a year', '2.5% a year', '40% a year'], ['70% adds the two figures together.', '2.5% divides instead of multiplying.', '40% doubles ROIC instead of halving it.'], 'Multiply ROIC by the reinvestment rate: 20% × 0.5 = 10% a year.')
    ]}
  ],
  terms: [['Reinvestment rate', 'Share of after-tax operating profit put back into the business.'], ['Implied growth', 'ROIC times the reinvestment rate.'], ['Reinvestment runway', 'How much room a firm has to invest at high returns.']],
  recap: ['Growth ≈ ROIC × reinvestment rate.', 'A moat plus room to reinvest is most valuable.', 'Without room, return cash rather than chase weak projects.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is the reinvestment rate?', 'Share of profit put back in', ['Share of profit taxed', 'Dividend per share', 'Debt per share'], 'It is the portion of after-tax operating profit reinvested in the business.'),
    q('F', 'concept', 'What is a reinvestment runway?', 'Room to invest at high returns', ['A schedule for repaying loans', 'The time before a patent expires', 'The years until a dividend rises'], 'It describes how much capital a firm can deploy at strong returns.'),
    c('A', 'ROIC is 7% and the reinvestment rate 60%. What is the implied growth?', 'product', [7, 0.6], 'pct1', [67, 11.7, 1.2], ok => `Multiply ROIC by the reinvestment rate: 7% × 0.6 = ${ok} a year.`),
    c('A', 'ROIC is 30% and the reinvestment rate 10%. What is the implied growth?', 'product', [30, 0.1], 'pct1', [40, 300, 0.3], ok => `Multiply ROIC by the reinvestment rate: 30% × 0.1 = ${ok} a year.`),
    q('A', 'scenario', 'A wide-moat firm in a small niche has lots of spare cash. What is usually wise?', 'Return cash to owners', ['Buy unrelated firms', 'Hoard it forever', 'Cut prices sharply'], 'Without good projects, returning cash avoids weak investments.'),
    q('A', 'scenario', 'A moat firm expands into a market where it has no edge. What is the risk?', 'Lower overall ROIC', ['Higher ROIC', 'No change', 'Lower taxes'], 'Projects outside the moat usually earn much less than the core.'),
    q('N', 'reasoning', 'Why is a moat plus a long runway so valuable?', 'High returns compound on more capital', ['It removes all business risk', 'It makes the share price stable', 'It lets the firm skip paying taxes'], 'Each reinvested dollar earns a high return year after year.'),
    q('N', 'reasoning', 'Why ask if new spending goes into the moat?', 'Returns differ inside and outside', ['All spending earns the same return', 'Only dividends create value', 'Spending outside it is always free'], 'Money spent where the firm has an edge earns far more.')
  ]
},
{
  title: 'A Moat Assessment', level: 'Analytical', minutes: 7,
  objectives: ['Run a step-by-step moat assessment.', 'Apply it to a fictional firm.', 'Write a balanced moat conclusion.'],
  intro: 'Bring the unit together with a structured moat assessment. It combines the source of the advantage, the evidence in the numbers, its width and direction, and the threats, into one clear conclusion.',
  sections: [
    {h: 'Five questions', blocks: [
      {p: 'Ask: 1) What is the source of the advantage? 2) Do the numbers show it: ROIC above the cost of capital for 10+ years, steady margins, pricing power? 3) How wide is it? 4) Is it widening or narrowing? 5) What could erode it?'},
      {table: {head: ['Question (fictional: Selwyn Health)', 'Finding'], rows: [['Source', 'Hospitals rely on its software; switching is slow and risky'], ['Numbers', 'ROIC 19–22% for 10 years vs about 8% cost of capital'], ['Width', 'Wide'], ['Trend', 'Stable; market share rising slowly'], ['Threats', 'A large tech firm entering; new health rules']]}}
    ]},
    {h: 'The conclusion', blocks: [
      {p: 'A balanced moat conclusion: “Selwyn appears to have a wide moat from high switching costs, confirmed by ROIC well above its cost of capital for a decade and steady share gains. The main threats are a large new entrant and rule changes. I expect high returns to persist for many years, though not indefinitely.”'},
      {p: 'Then connect the moat to value: a wide moat supports a longer high-return period in your DCF or a higher fair multiple, but you still need a margin of safety. Revisit the assessment each year. In TradeQuest, practice writing a short moat conclusion for any company before a simulated trade, and note which evidence would change your mind.'},
      chk('Selwyn’s ROIC is about 21% and its cost of capital about 8%. What is the spread?', '13 points', ['29 points', '2.6 points', '8 points'], ['29 adds the two figures.', '2.6 is the ratio, not the spread.', '8 is the cost of capital alone.'], 'Subtract: 21 − 8 = 13 percentage points of value-creating spread.')
    ]}
  ],
  terms: [['Moat assessment', 'A structured review of a firm’s competitive advantage.'], ['Spread', 'ROIC minus the cost of capital.'], ['Threat', 'Something that could erode an advantage.']],
  recap: ['Ask about source, numbers, width, trend and threats.', 'Write a clear, balanced conclusion.', 'Connect the moat to value, with a margin of safety.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does a moat assessment start with?', 'The source of the advantage', ['The share price', 'The logo', 'The CEO’s age'], 'You first identify why the firm has an edge.'),
    q('F', 'concept', 'What is the spread in moat analysis?', 'ROIC minus cost of capital', ['Price minus value', 'Bid minus ask', 'Sales minus costs'], 'A positive spread shows value is being created.'),
    c('A', 'ROIC is 21% and cost of capital 8% on $1,200M. What is economic profit in millions?', 'product', [1200, 0.13], 'int', [252, 96, 348], ok => `(21% − 8%) × 1,200 = ${ok} million a year.`),
    c('A', 'ROIC was 19%, 22%, 20% and 21% in four checks. What is the average?', 'weighted', [[[1, 19], [1, 22], [1, 20], [1, 21]]], 'pct1', [82, 22, 19], ok => `Add and divide by four: (19 + 22 + 20 + 21) ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'A firm claims a moat, but its ROIC equals its cost of capital. What is fair?', 'The moat is unproven', ['A wide moat', 'A narrowing moat', 'A perfect business'], 'Without a positive spread, there’s no evidence of a moat.'),
    q('A', 'scenario', 'A wide-moat firm faces a giant new entrant. What should your assessment do?', 'List it as a key threat', ['Ignore it', 'Assume the moat is gone', 'Raise the price target'], 'Threats belong in the assessment and should be watched.'),
    q('N', 'reasoning', 'Why connect the moat to value?', 'Moats change how long returns last', ['Moats set the share price directly', 'Value ignores competition', 'Moats make valuation unnecessary'], 'A longer high-return period raises estimated value.'),
    q('N', 'reasoning', 'Why revisit a moat assessment each year?', 'Moats can change', ['They never change', 'It raises returns', 'It lowers taxes'], 'New results show whether the moat is holding.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What makes a competitive advantage a moat?', 'It lasts many years', ['It is new', 'It is advertised', 'It is taxed'], 'A moat protects high returns over a long period.'),
  x(1, 'N', 'reasoning', 'Why do high profits without a moat tend to fade?', 'Rivals compete them away', ['Taxes rise', 'Prices are fixed', 'Customers vanish by law'], 'Competition pushes returns back toward normal.'),
  xc(2, 'A', 'Profit after tax is $180M on $1,200M of invested capital. What is ROIC?', 'pctOf', [180, 1200], 'pct1', [6.7, 18, 85], ok => `Divide profit after tax by capital: 180 ÷ 1,200 = ${ok} a year.`),
  x(2, 'A', 'scenario', 'A firm’s ROE is high but its ROIC is low. What is a likely cause?', 'Heavy borrowing', ['Large cash pile', 'No debt', 'A share split'], 'Debt boosts ROE but not ROIC, which includes borrowed capital.'),
  xc(3, 'A', 'ROIC is 6%, cost of capital 9%, invested capital $1,000M. What is economic profit in millions?', 'product', [1000, -0.03], 'int', [30, 60, 150], ok => `(6% − 9%) × 1,000 = ${ok} million, so value is destroyed.`),
  x(3, 'N', 'reasoning', 'Why can growth destroy value?', 'ROIC may be below the cost of capital', ['Growth always lowers profit margins', 'Growth raises taxes faster than profit', 'Growth adds shares and lowers EPS'], 'Each new dollar earns less than it costs.'),
  x(4, 'F', 'concept', 'Which is strong evidence of pricing power?', 'Raising prices while gaining share', ['Cutting prices to keep market share', 'Matching every rival’s price cut', 'Raising prices while losing customers'], 'Customers stay and share grows even as prices rise.'),
  x(4, 'A', 'scenario', 'High ROIC appeared only during an industry boom. What should you conclude?', 'The moat is unproven', ['A wide moat', 'A certain winner', 'A value trap'], 'A real moat must hold up in bad years too.'),
  xc(5, 'A', 'A patent product brings $450M of $900M sales. What share depends on it?', 'pctOf', [450, 900], 'pct1', [200, 45, 5], ok => `Divide patent sales by total: 450 ÷ 900 = ${ok} of sales.`),
  x(5, 'F', 'concept', 'What can weaken a moat built on a government license?', 'Rules can change', ['Licenses never change', 'It is illegal', 'Rivals can’t lobby'], 'Rule-makers can open markets or cap returns.'),
  x(6, 'F', 'concept', 'What is a widening moat?', 'An advantage getting stronger', ['An advantage fading', 'A new tax', 'A share split'], 'The edge grows, often as scale or networks grow.'),
  xc(6, 'A', 'Market share rose from 20% to 25%. What is the percent change?', 'pctChange', [20, 25], 'pct1', [5, 20, 125], ok => `Change ÷ start: (25 − 20) ÷ 20 = ${ok} more share.`),
  x(7, 'A', 'scenario', 'A firm needs bigger discounts each year to hold customers. What is likely?', 'Its moat is eroding', ['Its moat is widening', 'No change', 'Its prices are rising'], 'Needing discounts shows falling pricing power.'),
  x(7, 'N', 'reasoning', 'Why can a famous company’s moat erode unnoticed?', 'Reputation lags reality', ['Fame stops change', 'Numbers never show it', 'Moats can’t erode'], 'Investors may rely on history and miss gradual decline.'),
  xc(8, 'A', 'EPS is $4 and a fair P/E is 18. What is the fair price?', 'product', [4, 18], 'usd2', [22, 4.5, 180], ok => `Multiply EPS by the fair P/E: $4 × 18 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why might a wide-moat stock still disappoint?', 'Its price already reflects the moat', ['Wide moats never last a decade', 'Its returns must fall to zero soon', 'Its profits are always overstated'], 'Paying fully for the moat leaves little upside.'),
  xc(9, 'A', 'ROIC is 25% and the reinvestment rate 40%. What is the implied growth?', 'product', [25, 0.4], 'pct1', [65, 62.5, 2.5], ok => `Multiply ROIC by the reinvestment rate: 25% × 0.4 = ${ok} a year.`),
  x(9, 'N', 'reasoning', 'Why should a moat firm with no good projects return cash?', 'Weak projects lower returns', ['Cash is illegal to keep', 'Dividends are required', 'It raises the cost of capital'], 'Spending on poor projects would drag down overall ROIC.'),
  xc(10, 'A', 'ROIC is 18% and the cost of capital 8%. What is the spread in points?', 'diff', [18, 8], 'num1', [26, 2.3, 8], ok => `Subtract: 18 − 8 = ${ok} percentage points of spread.`),
  x(10, 'N', 'reasoning', 'Why keep a margin of safety even for a wide moat?', 'Estimates can be wrong', ['Moats are guaranteed', 'Prices are fixed', 'It is required by law'], 'Uncertainty remains even for the best businesses.')
];

module.exports = {unit: 37, tier: 'compact', status: 'complete', title: 'Competitive Advantages and Economic Moats', lessons, exam, sources: SRC};
