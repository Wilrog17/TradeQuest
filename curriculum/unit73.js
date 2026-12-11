/* Unit 73: Market History and Financial Crises (compact tier, plain-language standard). Economy block (71–75).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - FDIC deposit insurance: $250,000 per depositor, per insured bank, per ownership category; FDIC created in 1933
     (FDIC, Understanding Deposit Insurance; FDIC, When a Bank Fails). Investments such as shares and funds are not
     FDIC-insured (FDIC, Financial Products That Are Not Insured).
   - SIPC protects customers of failed member brokerages up to $500,000, including up to $250,000 for cash; it does
     not protect against market losses (SIPC, What is SIPC?; SIPC, What SIPC Protects).
   - Market-wide circuit breakers pause trading on 7% (Level 1) and 13% (Level 2) falls in the S&P 500, and a 20%
     (Level 3) fall halts trading for the rest of the day (Investor.gov, circuit breakers glossary).
   - Diversification and rebalancing (Investor.gov, Beginners' Guide to Asset Allocation).
   - The Fed's tools and its role as a lender to sound banks in stress (Federal Reserve, The Fed Explained).
   Source gap: no primary historical data source (index levels, dates of peaks and troughs, losses, recovery times) is
   in the library. Historical episodes are named with their widely known years and described qualitatively; all
   percentages, index levels and recovery times in examples are fictional and labelled as such. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('fdic', 'fails', 'notInsured', 'sipc', 'sipc04', 'circuitBreakers', 'guide', 'fed', 'risk');

const lessons = [
{
  title: 'Why Study Market History', level: 'Foundational', minutes: 5,
  objectives: ['Explain what market history can teach investors.', 'Recognise recurring patterns in crises.', 'Avoid treating the past as a forecast.'],
  intro: 'Markets have gone through booms, crashes, panics and long recoveries. Studying them won’t predict the next crisis, but it shows patterns that repeat and helps investors stay calm and prepared when the next one comes.',
  sections: [
    {h: 'Patterns that repeat', blocks: [
      {p: 'Each crisis has its own story, but common threads appear again and again. **Optimism** builds during long good times, and people start to believe prices can only go up. **Borrowing** grows, so small falls can force big sales. **New products or ideas** are hard to value and attract speculation. When something breaks, **fear spreads** quickly, and sound investments fall along with weak ones. Governments and central banks then step in, and new rules often follow. Recoveries have come, but their timing and strength have varied a lot, and some individual companies and markets never recovered.'},
      {table: {head: ['Stage', 'Typical features'], rows: [['Boom', 'Rising prices, optimism, easy credit'], ['Excess', 'Speculation, high borrowing, “this time is different”'], ['Trigger', 'A failure, shock or change in rates'], ['Panic', 'Forced selling, fear spreads'], ['Response', 'Central bank and government action, new rules'], ['Recovery', 'Uneven and often slow']]}}
    ]},
    {h: 'History is not a forecast', blocks: [
      {p: 'The past shows what *can* happen, not what *will*. Average returns over long periods hide painful stretches, and no two crises unfold the same way. Unlike the rest of this course, this unit names real historical episodes, but its numbers are **fictional examples**, because exact figures depend on the index, dates and method used. The useful lessons are practical: expect deep falls to happen sometimes, avoid borrowing that could force you to sell at the bottom, keep an emergency fund, diversify, and remember that selling in a panic has often locked in losses just before a recovery.'},
      chk('In a fictional example, a market falls from 1,000 to 550. What percentage fall is that?', '45%', ['55%', '450%', '82%'], ['That is what remains, not the fall.', 'That uses the points as a percentage.', 'That divides the fall by the low.'], 'The fall is 450 points; 450 ÷ 1,000 = 45%.')
    ]}
  ],
  terms: [['Boom', 'A period of rising prices and optimism.'], ['Panic', 'Widespread fear that drives forced selling.'], ['Speculation', 'Buying mainly in the hope of selling higher soon.']],
  recap: ['Crises share recurring patterns.', 'History shows what can happen, not what will.', 'Numbers in this unit are fictional examples.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is the main value of studying market history?', 'Seeing patterns that tend to repeat', ['Predicting exactly when the next crash will come', 'Finding a strategy that never loses money', 'Learning which shares will rise next year'], 'History shows recurring patterns, not precise forecasts.'),
    q('F', 'concept', 'Which feature often appears before a crisis?', 'Rising borrowing and optimism', ['Very cautious and falling borrowing', 'Steadily falling prices for years', 'Investors avoiding all new products'], 'Booms often bring easy credit and overconfidence.'),
    c('A', 'In a fictional example, a market falls from 2,000 to 1,300. What percentage fall is that?', 'pctChange', [2000, 1300], 'pct1', [70, 53.8, 13], ok => `Divide the change by the start: (1,300 − 2,000) ÷ 2,000 = ${ok}.`),
    c('A', 'A fictional market falls 40% from 5,000. What level does it reach?', 'share', [5000, 60], 'int', [2000, 4960, 7000], ok => `A 40% fall leaves 60%: 5,000 × 0.60 = ${ok}.`),
    q('A', 'scenario', 'A friend says prices can only go up because “this time is different”. What does history suggest?', 'Be cautious; that belief often precedes falls', ['Agree, since years of recent gains clearly prove it', 'Borrow to buy more before it rises', 'Sell everything you own today'], 'Overconfidence about a new era is a common feature of booms.'),
    q('A', 'scenario', 'Markets fall sharply and you feel the urge to sell everything. What does history suggest?', 'Panic selling has often locked in losses', ['Selling at once has always been the best choice in falls', 'Falls always continue for decades', 'Recoveries never happen after crashes'], 'Many investors who sold in panics missed the recoveries that followed.'),
    q('N', 'reasoning', 'Why does this unit use fictional numbers for real events?', 'Exact figures depend on index, dates and method', ['Real historical events had no numbers recorded at all', 'Historical prices were never recorded', 'Numbers are banned in history lessons'], 'Precise figures vary by source, so examples are labelled fictional.'),
    q('N', 'reasoning', 'Why can sound investments fall along with weak ones in a panic?', 'Forced sellers sell whatever they can', ['Sound investments are always overpriced', 'Rules require selling all assets', 'Weak investments never fall in panics'], 'People needing cash sell good assets too, dragging them down.')
  ]
},
{
  title: 'Bubbles and Manias', level: 'Foundational', minutes: 5,
  objectives: ['Define a bubble.', 'Recognise signs of a mania.', 'Explain why bubbles are hard to spot in real time.'],
  intro: 'A bubble is when prices rise far above what the underlying assets seem worth, driven by excitement rather than fundamentals. Bubbles have appeared in tulips, railways, technology shares and housing.',
  sections: [
    {h: 'How bubbles form', blocks: [
      {p: 'A **bubble** forms when buyers pay more and more because they expect prices to keep rising, not because of what the asset earns. Often there is a real innovation at the start, such as railways in the 1800s or the internet in the 1990s, which makes big hopes seem reasonable. Rising prices attract new buyers, media attention and easy credit, which push prices higher still. Common signs include valuations far above historical ranges, many new and untested companies raising money, people with little experience borrowing to buy, and stories that “old rules no longer apply”. The late-1990s technology boom, often called the dot-com bubble, showed many of these signs.'},
      {table: {head: ['Sign', 'Example'], rows: [['Extreme valuations', 'Prices far above earnings'], ['Flood of new issues', 'Many untested companies listing'], ['Borrowed buying', 'Loans to buy rising assets'], ['New-era stories', '“Old rules don’t apply”'], ['Popular fever', 'Friends and media talking of easy gains']]}}
    ]},
    {h: 'Hard to call in real time', blocks: [
      {p: 'Bubbles are much easier to see afterwards. In real time, prices can stay high, or rise further, for years, and people who warned early can look wrong for a long time. Some apparent bubbles turn out to be justified by later growth. This is why trying to time the top is risky in both directions. A more practical response is to stay diversified, rebalance so that any one asset that has soared doesn’t take over the portfolio, avoid borrowing to chase rising prices, and be wary when you notice yourself buying mainly because prices have risen. When bubbles burst, the innovation often survives, but many of the companies and investors don’t.'},
      chk('In a fictional example, a share costs $150 and earns $2 per share. What is its P/E ratio?', '75', ['300', '152', '1.3'], ['That multiplies instead of dividing.', 'That adds price and earnings.', 'That divides earnings by price, times 100.'], 'Divide price by earnings per share: 150 ÷ 2 = 75 times earnings.')
    ]}
  ],
  terms: [['Bubble', 'Prices far above what assets seem worth, driven by excitement.'], ['Mania', 'Widespread, emotional buying in a rising market.'], ['New-era thinking', 'Belief that old valuation rules no longer apply.']],
  recap: ['Bubbles often start with a real innovation.', 'Signs: extreme valuations, borrowing, new-era stories.', 'Rebalancing limits bubble risk without timing tops.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a market bubble?', 'Prices far above what assets seem worth', ['A short pause in an otherwise long-term uptrend', 'A sudden fall caused by a halt', 'A period of very stable prices'], 'Bubbles are driven by expectations of further rises, not earnings.'),
    q('F', 'concept', 'Which is a common sign of a mania?', 'Inexperienced people borrowing to buy', ['Very low trading volumes lasting for several years', 'Investors avoiding new companies', 'Prices falling below their earnings'], 'Borrowed buying by newcomers often marks late stages of a boom.'),
    c('A', 'In a fictional example, a share at $90 earns $1.20 per share. What is its P/E ratio?', 'ratio', [90, 1.2], 'num1', [108, 91.2, 1.3], ok => `Divide price by earnings: 90 ÷ 1.20 = ${ok}.`),
    c('A', 'A fictional asset rose from $20 to $140. What was the percentage rise?', 'pctChange', [20, 140], 'pct1', [120, 700, 85.7], ok => `Divide the $120 rise by $20: 120 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'One holding has soared to 45% of your portfolio against a 15% target. What fits?', 'Rebalance back toward the target', ['Let it run, since it keeps rising', 'Borrow to buy even more of it', 'Sell all your other holdings for it'], 'Rebalancing keeps any one asset from dominating without timing the top.'),
    q('A', 'scenario', 'You notice you want to buy mainly because the price has risen fast. What does history suggest?', 'Be wary; that is a classic bubble behaviour', ['Buy at once before it rises even further than it has', 'Borrow to buy as much as possible', 'Assume rising prices prove its value'], 'Buying because prices rose is how bubbles feed themselves.'),
    q('N', 'reasoning', 'Why are bubbles hard to identify in real time?', 'Prices can stay high or rise for years', ['Bubbles are always announced in advance', 'Prices never rise above fair value', 'Every high price is a bubble'], 'Early warnings can look wrong for a long time, and some booms are justified.'),
    q('N', 'reasoning', 'Why does a real innovation often sit at the start of a bubble?', 'It makes big hopes seem reasonable', ['Innovations always fail completely within a year or two', 'Regulators require one for bubbles', 'Innovations make prices stable'], 'Genuine change attracts excitement that can run far ahead of reality.')
  ]
},
{
  title: 'The 1929 Crash and the Great Depression', level: 'Applied', minutes: 5,
  objectives: ['Describe the 1929 crash and the Depression in general terms.', 'Explain the role of bank runs.', 'Name reforms that followed.'],
  intro: 'The stock market crash of 1929 and the Great Depression of the 1930s were among the worst economic events in US history. They reshaped how banks and markets are regulated, and many of those protections still exist.',
  sections: [
    {h: 'What happened', blocks: [
      {p: 'In the 1920s, US share prices rose strongly, and many investors bought **on margin**, borrowing much of the purchase price. In October 1929, prices fell sharply, and margin calls forced more selling. The crash was followed by the **Great Depression**: output fell, unemployment soared and prices dropped. Thousands of banks failed, many after **bank runs**, when depositors rushed to withdraw cash at once. At the time there was no federal deposit insurance, so depositors at failed banks could lose their savings. Many economists also argue that the money supply was allowed to shrink sharply, deepening the slump.'},
      {table: {head: ['Feature', 'Role in the crisis'], rows: [['Margin buying', 'Forced selling when prices fell'], ['Bank runs', 'Many bank failures'], ['No deposit insurance', 'Savers lost money'], ['Shrinking money supply', 'Deepened the slump']]}}
    ]},
    {h: 'Reforms that followed', blocks: [
      {p: 'The crisis led to lasting reforms. The **Federal Deposit Insurance Corporation (FDIC)** was created in 1933 to insure bank deposits, which made bank runs far less likely; today it covers $250,000 per depositor, per insured bank, per ownership category. The **Securities and Exchange Commission (SEC)** was created in 1934 to oversee securities markets and require companies to disclose information to investors. Rules on margin lending were tightened. Later thinking on the Depression shaped how central banks respond to crises, generally acting to support banks and the money supply rather than letting them collapse.'},
      chk('Fictional: $10,000 of shares bought with $2,000 of your own money fall 20%. What is left of yours?', '$0', ['$1,600', '$8,000', '$400'], ['That treats the loss as 20% of their own money.', 'That is the loan, not their equity.', 'That uses a 16% fall.'], 'A 20% fall loses $2,000, which is all of the investor’s own $2,000.')
    ]}
  ],
  terms: [['Margin buying', 'Buying investments partly with borrowed money.'], ['Bank run', 'Many depositors withdrawing cash at once.'], ['Great Depression', 'The severe economic slump of the 1930s.']],
  recap: ['Margin buying amplified the 1929 crash.', 'Bank runs caused many failures in the 1930s.', 'The FDIC (1933) and SEC (1934) followed.'],
  sources: [SRC.fdic, SRC.fed],
  quiz: [
    q('F', 'concept', 'In banking history, what was a bank run?', 'Many depositors withdrawing cash at once', ['A bank opening longer hours for customers', 'A bank lending to another bank overnight', 'A rise in a bank’s share price'], 'Runs can sink even sound banks that can’t raise cash fast enough.'),
    q('F', 'concept', 'When was the FDIC created?', 'In 1933', ['In 1913, with the Fed', 'In 1987', 'In 2008'], 'The FDIC was created in 1933 after waves of bank failures.'),
    c('A', 'A fictional investor buys $20,000 of shares with $5,000 of their own money. How much is borrowed?', 'diff', [20000, 5000], 'usd', [25000, 5000, 4], ok => `Subtract their own money: 20,000 − 5,000 = ${ok} borrowed.`),
    c('A', 'That $20,000 position falls 15%. How much of the $5,000 is lost?', 'share', [20000, 15], 'usd', [750, 17000, 1500], ok => `The loss is 15% of the whole $20,000: 20,000 × 0.15 = ${ok}.`),
    q('A', 'scenario', 'In the 1930s, rumours spread that a bank was weak. What often happened next?', 'Depositors rushed to withdraw, causing failure', ['Depositors added more money to help the bank survive', 'The FDIC paid every depositor at once', 'The bank’s share price always rose'], 'Without insurance, fear of losses made runs self-fulfilling.'),
    q('A', 'scenario', 'Today, a depositor has $90,000 in one account at an FDIC-insured bank that fails. What happens?', 'Insured deposits are protected up to the limit', ['The depositor loses the full $90,000 balance', 'Only half of the money is returned', 'Deposits are converted into shares'], 'FDIC insurance covers up to $250,000 per depositor, per bank, per category.'),
    q('N', 'reasoning', 'Why does margin buying make crashes worse?', 'Falls trigger forced selling by borrowers', ['Borrowed money stops prices falling any further', 'Margin loans are paid by the exchange', 'Margin buyers never sell in falls'], 'Margin calls force sales that push prices down further.'),
    q('N', 'reasoning', 'Why did deposit insurance make bank runs far less likely?', 'Insured depositors don’t need to rush out', ['It banned all withdrawals during periods of crisis', 'It made banks unable to fail', 'It paid depositors to stay'], 'If deposits are safe, fear of loss no longer drives a rush.')
  ]
},
{
  title: 'Leverage and Contagion', level: 'Applied', minutes: 5,
  objectives: ['Explain how leverage magnifies losses.', 'Define contagion.', 'Link leverage to forced selling.'],
  intro: 'Most financial crises involve too much borrowing somewhere. Leverage turns modest price falls into large losses, and losses at one firm can spread to others through a chain of connections.',
  sections: [
    {h: 'Leverage magnifies', blocks: [
      {p: '**Leverage** means using borrowed money to hold more assets than your own money could buy. With 2 to 1 leverage, a 10% fall in assets is a 20% fall in your own money; with 10 to 1, it wipes it out. Leverage feels harmless while prices rise, because gains are magnified too. But when prices fall, lenders ask for more collateral or repayment, forcing borrowers to sell, which pushes prices down further and triggers more forced selling. This **deleveraging spiral** has appeared in many crises, among households, investment firms and banks alike.'},
      {table: {head: ['Leverage', 'Asset fall', 'Fall in own money'], rows: [['None (1×)', '10%', '10%'], ['2×', '10%', '20%'], ['5×', '10%', '50%'], ['10×', '10%', '100%']]}}
    ]},
    {h: 'Contagion', blocks: [
      {p: '**Contagion** is when trouble spreads from one firm or market to others. It spreads through **direct links**, such as loans between banks, where one failure causes losses at its lenders; through **fire sales**, where forced selling lowers prices for everyone holding similar assets; and through **fear**, where investors pull money from any firm that looks similar, healthy or not. Because these links are hard to see from outside, problems can appear suddenly. This is why central banks act as lenders to sound institutions in a panic, and why regulators require banks to hold capital and cash buffers.'},
      chk('A fictional firm uses 4 to 1 leverage. Its assets fall 15%. Roughly what happens to its own money?', 'It falls 60%', ['It falls 15%', 'It falls 19%', 'It falls 3.75%'], ['That ignores leverage.', 'That adds 4 to 15 instead of multiplying.', 'That divides instead of multiplying.'], 'Multiply the asset fall by the leverage: 15% × 4 = 60%.')
    ]}
  ],
  terms: [['Leverage', 'Using borrowed money to hold more assets.'], ['Deleveraging spiral', 'Forced selling that pushes prices down and forces more selling.'], ['Contagion', 'Trouble spreading from one firm or market to others.']],
  recap: ['Leverage magnifies losses as well as gains.', 'Forced selling can create spirals.', 'Contagion spreads via links, fire sales and fear.'],
  sources: [SRC.fed, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does leverage mean?', 'Using borrowed money to hold more assets', ['Holding only cash and short-term Treasury bills', 'Spreading money across many assets', 'Selling shares you do not yet own'], 'Leverage magnifies both gains and losses.'),
    q('F', 'concept', 'What is financial contagion?', 'Trouble spreading from one firm to others', ['A rise in one firm’s share price that others copy', 'A new rule for bank accounts', 'An illness among bank staff'], 'Links, fire sales and fear can spread losses widely.'),
    c('A', 'With 3 to 1 leverage, assets fall 12%. Roughly how much does your own money fall?', 'product', [3, 12], 'num1', [12, 15, 4], ok => `Multiply the fall by the leverage: 3 × 12 = ${ok}%.`),
    c('A', 'A fictional fund holds $50 million with $10 million of its own money. What is its leverage?', 'ratio', [50, 10], 'num1', [40, 0.2, 60], ok => `Divide assets by own money: 50 ÷ 10 = ${ok} to 1.`),
    q('A', 'scenario', 'Prices fall and a lender demands more collateral from a leveraged fund. What often happens?', 'The fund sells assets, pushing prices lower', ['The fund buys more of the same assets at once', 'Prices rise as the fund borrows', 'The lender gives the fund cash free'], 'Forced selling can deepen the fall and hurt others holding the same assets.'),
    q('A', 'scenario', 'One bank fails, and depositors start leaving a healthy bank that looks similar. What is this?', 'Contagion through fear', ['A normal interest rate change', 'A deliberate government policy', 'A sign the healthy bank is failing'], 'Fear can spread to sound firms that only look similar.'),
    q('N', 'reasoning', 'Why does leverage feel harmless during booms?', 'Rising prices magnify gains, hiding the risk', ['Borrowing costs nothing at all during booms', 'Lenders forgive loans in booms', 'Prices can’t fall during booms'], 'Magnified gains make the downside easy to ignore.'),
    q('N', 'reasoning', 'Why do regulators require banks to hold capital buffers?', 'Buffers absorb losses before failure spreads', ['Buffers guarantee steady bank profits every year', 'Buffers raise deposit interest', 'Buffers stop all price falls'], 'Capital gives room to absorb losses without collapsing.')
  ]
},
{
  title: 'The 2008 Financial Crisis', level: 'Applied', minutes: 5,
  objectives: ['Describe the main causes of the 2008 crisis.', 'Explain how housing losses spread.', 'Describe the policy response in general terms.'],
  intro: 'The global financial crisis of 2007–2009 began in the US housing market and spread through banks and markets worldwide. It combined many classic crisis features: a boom, heavy borrowing, complex products and contagion.',
  sections: [
    {h: 'From housing to banks', blocks: [
      {p: 'In the mid-2000s, US house prices rose rapidly. Lending standards loosened, and many **subprime** mortgages were made to borrowers with weaker credit, often with low starting rates that later reset higher. Mortgages were pooled into **mortgage-backed securities** and more complex products, sold widely and often rated as safe. Many banks and investment firms held these assets using high leverage and short-term funding. When house prices fell and defaults rose, the value of these securities became uncertain, short-term lenders pulled back, and firms were forced to sell. The failure of the investment bank Lehman Brothers in September 2008 turned stress into a global panic.'},
      {table: {head: ['Ingredient', 'Role'], rows: [['Housing boom', 'Rising prices encouraged borrowing'], ['Loose lending', 'Risky mortgages to weaker borrowers'], ['Complex securities', 'Hidden and spread the risk'], ['High leverage', 'Small losses became large'], ['Short-term funding', 'Lenders could pull out fast']]}}
    ]},
    {h: 'Response and reforms', blocks: [
      {p: 'Governments and central banks responded on a large scale. The Federal Reserve cut its policy rate to near zero, lent widely to financial institutions and later bought large amounts of securities, the quantitative easing described in Unit 72. Governments injected capital into banks and supported key markets. A severe recession followed, with high unemployment, and the recovery was slow. Reforms afterwards raised capital and liquidity requirements for banks and added stress tests and new oversight. For investors, the episode showed how risks hidden in complex products and high leverage can spread far beyond where they began.'},
      chk('Fictional: a $200,000 mortgage resets from 4% to 7%. Roughly how much more interest a year?', '$6,000', ['$14,000', '$8,000', '$600'], ['That is the full interest at 7%.', 'That is the interest at 4%.', 'That moves the decimal point.'], 'The rate rises 3 points: 200,000 × 0.03 = $6,000 more a year.')
    ]}
  ],
  terms: [['Subprime mortgage', 'A home loan to a borrower with weaker credit.'], ['Mortgage-backed security', 'A security backed by a pool of mortgages.'], ['Short-term funding', 'Borrowing that must be renewed often.']],
  recap: ['A housing boom and loose lending set the stage.', 'Complex securities and leverage spread losses.', 'Large policy responses and new rules followed.'],
  sources: [SRC.fed, SRC.fails],
  quiz: [
    q('F', 'concept', 'What is a subprime mortgage?', 'A home loan to a borrower with weaker credit', ['A loan with a rate set below the Fed’s policy rate', 'A mortgage paid off in under a year', 'A loan guaranteed against any default'], 'Subprime loans carry higher default risk.'),
    q('F', 'concept', 'What is a mortgage-backed security?', 'A security backed by a pool of mortgages', ['A locked safe that stores original mortgage papers', 'A bank account for paying mortgages', 'A share in a home-building company'], 'Pooling spread mortgage risk to investors around the world.'),
    c('A', 'In a fictional example, a $300,000 mortgage resets from 3.5% to 6%. How much more interest a year, roughly?', 'share', [300000, 2.5], 'usd', [18000, 10500, 750], ok => `The rate rises 2.5 points: 300,000 × 0.025 = ${ok}.`),
    c('A', 'A fictional firm with 30 to 1 leverage sees assets fall 4%. Roughly how much does its own money fall?', 'product', [30, 4], 'pct1', [34, 4, 7.5], ok => `Multiply by leverage: 30 × 4 = ${ok}, more than wiping it out.`),
    q('A', 'scenario', 'Short-term lenders stop renewing loans to a firm holding uncertain securities. What follows?', 'The firm may be forced to sell assets', ['The firm’s assets quickly rise in value instead', 'The lenders pay the firm instead', 'Nothing happens to the firm'], 'Losing short-term funding forces sales, often at low prices.'),
    q('A', 'scenario', 'An investor in 2009 sees deep losses and high unemployment. What does history suggest?', 'Avoid panic selling and stick to the plan', ['Sell everything and never reinvest in markets again', 'Borrow heavily to buy one bank', 'Assume markets will never recover'], 'Investors who held diversified plans through the crisis recovered over time.'),
    q('N', 'reasoning', 'Why did complex mortgage products make the crisis worse?', 'They hid and spread the risk widely', ['They made all mortgages completely risk-free', 'They kept losses inside one bank', 'They were banned before 2007'], 'Uncertainty about who held losses spread fear across markets.'),
    q('N', 'reasoning', 'Why were bank capital requirements raised after 2008?', 'More capital absorbs losses before failure', ['Capital guarantees bank profits in every year', 'Capital rules lower house prices', 'Capital replaces deposit insurance'], 'Stronger buffers make banks more resilient to shocks.')
  ]
},
{
  title: 'Crashes and Circuit Breakers', level: 'Applied', minutes: 5,
  objectives: ['Describe sudden market crashes.', 'Explain market-wide circuit breakers.', 'Respond calmly to sharp daily falls.'],
  intro: 'Some crashes happen in a single day. After the October 1987 crash, often called Black Monday, US markets introduced circuit breakers that pause trading during extreme falls, to give investors time to think.',
  sections: [
    {h: 'Sudden crashes', blocks: [
      {p: 'On 19 October 1987, US shares suffered one of the largest one-day falls in history. Automated selling strategies, crowded trades and fear fed on each other. Other sudden drops have followed since, including a brief “flash crash” in 2010 and very fast falls early in the 2020 pandemic. Sudden crashes often happen without obvious news, as selling triggers more selling. Many have been followed by rebounds, but not all, and nobody can tell in the moment which kind is happening. The lesson is not that falls always reverse, but that decisions made during a sudden panic are often poor ones.'},
      {table: {head: ['Level', 'S&P 500 fall from prior close', 'Result'], rows: [['Level 1', '7%', 'Short pause in trading'], ['Level 2', '13%', 'Short pause in trading'], ['Level 3', '20%', 'Trading halted for the rest of the day']]}}
    ]},
    {h: 'Circuit breakers', blocks: [
      {p: '**Market-wide circuit breakers** pause trading across US exchanges when the S&P 500 falls by set amounts from the prior day’s close. A 7% fall (Level 1) or 13% fall (Level 2) pauses trading for a short time, depending on when it happens. A 20% fall (Level 3) halts trading for the rest of the day. Separate **single-stock pauses** limit extreme moves in individual shares. These pauses don’t stop prices falling, but they give people time to absorb news, cancel or rethink orders and let liquidity return. For long-term investors, a halted day is a signal to pause too, not a signal to act.'},
      chk('The S&P 500 closed at 6,000 yesterday. At what level would a Level 1 (7%) pause be triggered?', '5,580', ['5,993', '6,420', '420'], ['That subtracts 7 points, not 7%.', 'That adds 7% instead of subtracting.', 'That is the size of the fall, not the level.'], 'A 7% fall leaves 93%: 6,000 × 0.93 = 5,580.')
    ]}
  ],
  terms: [['Circuit breaker', 'A market-wide trading pause after a large fall.'], ['Single-stock pause', 'A brief halt in one share after an extreme move.'], ['Flash crash', 'A very fast fall and rebound within minutes.']],
  recap: ['Some crashes happen in a day without clear news.', 'Pauses at 7% and 13%; halt for the day at 20%.', 'A halted market is a signal to pause yourself.'],
  sources: [SRC.circuitBreakers, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does a Level 3 circuit breaker do?', 'Halts trading for the rest of the day', ['Pauses trading for just a few seconds', 'Closes the market for a full week', 'Cancels all trades made that day'], 'A 20% fall in the S&P 500 halts trading until the next day.'),
    q('F', 'concept', 'Which fall in the S&P 500 triggers a Level 1 pause?', '7% from the prior close', ['1% from the prior close', '20% from the year’s high', '50% from the all-time high'], 'Level 1 is a 7% fall from the previous day’s close.'),
    c('A', 'The S&P 500 closed at 5,200. At what level would a Level 2 (13%) pause trigger?', 'share', [5200, 87], 'int', [5187, 676, 5876], ok => `A 13% fall leaves 87%: 5,200 × 0.87 = ${ok}.`),
    c('A', 'The S&P 500 closed at 4,800. At what level would a Level 3 (20%) halt trigger?', 'share', [4800, 80], 'int', [4780, 960, 5760], ok => `A 20% fall leaves 80%: 4,800 × 0.80 = ${ok}.`),
    q('A', 'scenario', 'Trading pauses after a 7% fall and you want to sell everything when it reopens. What fits?', 'Use the pause to think, not to rush', ['Sell everything the moment it reopens', 'Buy as much as possible on margin', 'Cancel your long-term plan entirely'], 'Pauses exist to reduce rushed decisions, including yours.'),
    q('A', 'scenario', 'Shares plunge in minutes with no news, then partly recover. What might this be?', 'A flash crash driven by selling pressure', ['A planned market closure announced weeks in advance', 'A new tax on share trades', 'A sure sign of a long recession'], 'Very fast falls can be driven by orders and fear rather than news.'),
    q('N', 'reasoning', 'Why might pausing trading help in a crash?', 'It gives time to absorb news and rethink', ['It guarantees prices will rise once trading restarts', 'It cancels every loss that day', 'It stops all future falls'], 'A pause can calm forced and panicked selling.'),
    q('N', 'reasoning', 'Why are decisions made during sudden crashes often poor?', 'Fear and speed crowd out careful thinking', ['Crashes always reverse within the hour, so nothing matters', 'Brokers block sensible orders', 'Prices are fixed during crashes'], 'Panic pushes people to act before they understand what is happening.')
  ]
},
{
  title: 'Inflation Episodes', level: 'Applied', minutes: 5,
  objectives: ['Describe the 1970s inflation in general terms.', 'Explain how high inflation affected investments.', 'Describe how it was brought down.'],
  intro: 'Not all crises are crashes. In the 1970s, the US went through years of high inflation, which quietly eroded savings and bonds. Bringing it down required painful policy that shaped how central banks act today.',
  sections: [
    {h: 'The Great Inflation', blocks: [
      {p: 'From the late 1960s into the early 1980s, US inflation rose to high levels, a period often called the **Great Inflation**. Oil price shocks in the 1970s played a part, but many economists argue that policy that was too loose for too long allowed inflation expectations to rise, so higher prices fed into wage demands and more price rises. High inflation hurt fixed-rate bonds and cash savings, whose real value shrank. Shares struggled too, as rising rates and uncertain costs weighed on profits. Some real assets, such as commodities, did better for a time.'},
      {table: {head: ['Holding', 'In high inflation (general pattern)'], rows: [['Fixed-rate bonds', 'Real value eroded'], ['Cash', 'Lost buying power if rates lagged'], ['Shares', 'Often struggled'], ['Commodities', 'Often did better for a time']]}}
    ]},
    {h: 'Bringing it down', blocks: [
      {p: 'Around 1979 and the early 1980s, the Federal Reserve tightened policy sharply, pushing interest rates to very high levels. Inflation came down, but the cost was a deep recession with high unemployment. The episode taught central banks the value of **credibility** and **anchored expectations**, discussed in Unit 72: if people trust the central bank to keep inflation low, it is easier to keep it there. For investors, it showed that inflation is a real long-term risk, that diversification across asset types helps, and that inflation-protected bonds, which did not exist in the US at the time, are now one tool against it.'},
      chk('In a fictional example, savings earn 5% while inflation is 9%. Roughly what is the real return?', '−4%', ['14%', '4%', '−9%'], ['That adds inflation.', 'That has the wrong sign.', 'That ignores the interest earned.'], 'Subtract inflation from interest: 5 − 9 = about −4%, a loss in buying power.')
    ]}
  ],
  terms: [['Great Inflation', 'The US high-inflation period from the late 1960s to early 1980s.'], ['Oil shock', 'A sudden jump in oil prices.'], ['Disinflation', 'A fall in the rate of inflation.']],
  recap: ['High inflation eroded bonds and cash.', 'Sharp tightening brought it down, with a recession.', 'Credibility and anchored expectations matter.'],
  sources: [SRC.fed, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is the period of high US inflation from the late 1960s to early 1980s often called?', 'The Great Inflation', ['The Great Depression', 'The Roaring Twenties', 'The Dot-com Bubble'], 'It was a long stretch of high and persistent inflation.'),
    q('F', 'concept', 'What is disinflation?', 'A fall in the rate of inflation', ['Prices falling below zero for a sustained period', 'A rise in the rate of inflation', 'A tax on rising prices'], 'With disinflation, prices still rise, but more slowly than before.'),
    c('A', 'In a fictional example, a bond pays 6% while inflation is 10%. Roughly what is the real return?', 'diff', [6, 10], 'num1', [16, 4, 0.6], ok => `Subtract inflation from the bond’s rate: 6 − 10 = ${ok}% in real terms.`),
    c('A', 'Prices rise 8% a year for 3 years. What does $100 of goods cost after 3 years?', 'fv', [100, 0.08, 3], 'usd2', [124, 108, 300], ok => `Compound the 8% rise three times: 100 × 1.08 × 1.08 × 1.08 = ${ok}.`),
    q('A', 'scenario', 'Inflation is high and rising, and you hold mostly long fixed-rate bonds. What risk does history highlight?', 'Their real value can be eroded', ['They are fully protected from inflation', 'They will rise in line with prices', 'They are insured by the FDIC'], 'Fixed payments lose buying power when inflation is high.'),
    q('A', 'scenario', 'A central bank tightens sharply to fight high inflation. What does history suggest may follow?', 'Lower inflation, possibly with a recession', ['Higher inflation together with faster growth', 'No effect on jobs or prices', 'A guaranteed rise in share prices'], 'Bringing inflation down has often cost output and jobs.'),
    q('N', 'reasoning', 'Why did rising inflation expectations make the 1970s worse?', 'Expected rises fed into wages and prices', ['Expectations have no economic effect on wages at all', 'They lowered interest rates', 'They made oil cheaper'], 'Unanchored expectations helped keep inflation high.'),
    q('N', 'reasoning', 'Why is inflation a real long-term risk for savers?', 'It quietly erodes buying power over time', ['It only affects shares, never savings or cash', 'Savings always grow faster', 'It only happens in wartime'], 'Even moderate inflation compounds into a large loss of value.')
  ]
},
{
  title: 'Recoveries', level: 'Applied', minutes: 5,
  objectives: ['Calculate the gain needed to recover from a fall.', 'Explain why recoveries vary.', 'Describe how regular investing interacts with recoveries.'],
  intro: 'After every major US market crash so far, broad markets have eventually recovered, but how long that took has varied enormously, and some markets elsewhere and many single companies never did.',
  sections: [
    {h: 'The maths of recovery', blocks: [
      {p: 'A fall needs a larger percentage gain to recover: a 50% fall needs a 100% gain to get back. How long a recovery takes depends on how deep the fall was, how fast the economy and profits recover, and where prices started; a crash from very high valuations can take much longer to recover than one from ordinary levels. Dividends help, since reinvested income keeps buying shares at low prices. Inflation matters too: a recovery measured in dollars may take longer when measured in real buying power. Some broad markets outside the US, and many individual shares, have taken decades to recover or never did.'},
      {table: {head: ['Fall', 'Gain needed', 'Fictional years to recover at 7% a year'], rows: [['20%', '25%', 'About 3.3'], ['33%', '50%', 'About 6'], ['50%', '100%', 'About 10.2']]}}
    ]},
    {h: 'Investing through recoveries', blocks: [
      {p: 'Investors who keep adding money regularly during and after a fall buy more shares at low prices, which can shorten the time for their own portfolio to recover. Rebalancing does something similar, moving money from assets that held up into those that fell. Both require keeping going when news is worst. That is easier with an emergency fund, a plan written in advance and a mix of assets suited to your time horizon. A single company or narrow market can fail to recover at all, so diversification across many companies and regions is what makes recovery more likely, though never guaranteed.'},
      chk('A fictional portfolio falls 25%. What percentage gain is needed to recover?', '33.3%', ['25%', '75%', '50%'], ['A smaller base needs a bigger percentage.', 'That is what remains after the fall.', 'That is the gain needed after a 33% fall.'], 'After a 25% fall, 75 must grow back to 100: 25 ÷ 75 = 33.3%.')
    ]}
  ],
  terms: [['Recovery', 'Returning to a previous peak after a fall.'], ['Real recovery', 'Recovery measured after inflation.'], ['Valuation', 'How expensive prices are relative to earnings.']],
  recap: ['Recovery needs a bigger percentage gain.', 'Recovery times vary widely.', 'Regular investing and rebalancing help.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What gain is needed to recover from a 50% fall?', '100%', ['50%', '25%', '150%'], 'Half the value must double to return to the start.'),
    q('F', 'concept', 'Have all markets and companies recovered from past crashes?', 'No; some never did', ['Yes, always within a year', 'Yes, always within five years', 'Yes, every single company'], 'Many companies and some markets never regained their peaks.'),
    c('A', 'A fictional fund falls 40%. What gain is needed to recover?', 'pctChange', [60, 100], 'pct1', [40, 60, 140], ok => `After a 40% fall, 60 must grow back to 100: 40 ÷ 60 = ${ok}.`),
    c('A', 'You invest $500 a month for 18 months during a slump. How much do you invest?', 'product', [500, 18], 'usd', [518, 900, 90000], ok => `Multiply the monthly amount by months: 500 × 18 = ${ok}.`),
    q('A', 'scenario', 'Markets are down sharply and you have a steady job and an emergency fund. What does history suggest?', 'Keep investing regularly as planned', ['Stop investing until prices have fully recovered', 'Sell all to wait for a lower bottom', 'Move all savings into one share'], 'Buying regularly in slumps has often helped portfolios recover sooner.'),
    q('A', 'scenario', 'All your money is in one company whose shares fell 80%. What does history warn?', 'It may never recover', ['It will recover within a year', 'It is sure to double next month', 'Single shares always recover'], 'Single companies can fail; diversification spreads that risk.'),
    q('N', 'reasoning', 'Why can recoveries from high valuations take longer?', 'Prices started far above what profits supported', ['High valuations always recover faster than low ones', 'Valuations don’t affect returns', 'Crashes from highs are always small'], 'Prices may need years of profit growth to justify old peaks.'),
    q('N', 'reasoning', 'Why does diversification make recovery more likely?', 'Not every holding fails or stays down', ['Diversified portfolios never fall in any crash', 'It guarantees a recovery in a year', 'It removes all market risk'], 'Spreading across many firms avoids depending on any single survivor.')
  ]
},
{
  title: 'Safety Nets for Investors', level: 'Applied', minutes: 5,
  objectives: ['Describe FDIC deposit insurance.', 'Describe SIPC protection.', 'Distinguish protection from market losses.'],
  intro: 'Reforms after past crises created safety nets for savers and investors. Knowing exactly what they cover, and what they don’t, helps you protect yourself in the next crisis.',
  sections: [
    {h: 'FDIC and SIPC', blocks: [
      {p: '**FDIC deposit insurance** protects deposits at insured banks, such as checking and savings accounts and certificates of deposit, up to **$250,000 per depositor, per insured bank, per ownership category**, if the bank fails. It does not cover investments such as shares, bonds, mutual funds or annuities, even if bought through a bank. **SIPC** protects customers of a failed member brokerage firm, up to **$500,000**, including up to **$250,000 for cash**, by helping return the securities and cash held for them. SIPC does **not** protect against a fall in the value of your investments; market losses are your risk.'},
      {table: {head: ['Protection', 'Covers', 'Limit', 'Doesn’t cover'], rows: [['FDIC', 'Bank deposits if a bank fails', '$250,000 per depositor, bank, category', 'Shares, bonds, funds'], ['SIPC', 'Securities and cash if a broker fails', '$500,000 incl. $250,000 cash', 'Market losses']]}}
    ]},
    {h: 'Using them wisely', blocks: [
      {p: 'If you hold more than $250,000 in deposits, spreading them across insured banks or ownership categories can keep them covered. Check that your bank is FDIC-insured and your broker is a SIPC member. Remember what history teaches: the biggest risk to most investors in a crisis is not their bank or broker failing, but their own reaction to falling prices, and borrowing that forces them to sell. Safety nets protect against institutions failing; your plan, emergency fund and diversification protect against market falls. Both matter.'},
      chk('You hold $310,000 in one individual savings account at one insured bank. How much is above the FDIC limit?', '$60,000', ['$310,000', '$250,000', '$0'], ['That is the whole balance.', 'That is the insured amount.', 'The balance exceeds the limit.'], 'Subtract the limit: 310,000 − 250,000 = $60,000 above coverage.')
    ]}
  ],
  terms: [['FDIC insurance', 'Protection for bank deposits if a bank fails.'], ['SIPC protection', 'Help returning customer assets if a broker fails.'], ['Ownership category', 'A type of account ownership with separate FDIC coverage.']],
  recap: ['FDIC: $250,000 per depositor, bank, category.', 'SIPC: $500,000, including $250,000 cash.', 'Neither covers market losses.'],
  sources: [SRC.fdic, SRC.notInsured, SRC.sipc, SRC.sipc04],
  quiz: [
    q('F', 'concept', 'What does FDIC insurance cover?', 'Bank deposits if an insured bank fails', ['Shares bought through any bank or bank branch', 'Losses when share prices fall', 'Mutual funds sold at bank branches'], 'FDIC covers deposits, not investment products.'),
    q('F', 'concept', 'What is SIPC’s limit per customer?', '$500,000, including $250,000 for cash', ['$250,000, all of it for shares and none for cash', '$1 million for any losses', 'There is no limit at all'], 'SIPC helps return assets up to these limits if a member broker fails.'),
    c('A', 'You hold $180,000 at Bank A and $140,000 at Bank B, each one individual account. How much is insured in total?', 'sum', [180000, 140000], 'usd', [250000, 500000, 40000], ok => `Each is under $250,000 at a separate bank: 180,000 + 140,000 = ${ok}.`),
    c('A', 'A failed broker held $380,000 of your securities and no cash. How much could SIPC protection cover?', 'diff', [380000, 0], 'usd', [250000, 500000, 120000], ok => `$380,000 is under the $500,000 limit, so ${ok} could be covered.`),
    q('A', 'scenario', 'Your fund held at a SIPC-member broker falls 30% in a crash. Does SIPC cover the loss?', 'No; SIPC doesn’t cover market losses', ['Yes, in full up to the $500,000 limit', 'Yes, but only half of the loss', 'Yes, if you claim within a week'], 'SIPC protects against broker failure, not falling prices.'),
    q('A', 'scenario', 'You have $400,000 in deposits at one bank in one ownership category. What fits?', 'Consider spreading it across insured banks', ['Leave it; all of it is fully covered by the FDIC', 'Move it all into one share', 'Withdraw it all as cash at home'], 'Spreading deposits can keep them within FDIC limits.'),
    q('N', 'reasoning', 'Why are safety nets not enough protection in a crash?', 'They don’t cover falling investment prices', ['They pay out only on weekends and public holidays', 'They cover only foreign banks', 'They were abolished long ago'], 'Market losses are your risk; plans and diversification address them.'),
    q('N', 'reasoning', 'Why did deposit insurance follow the bank runs of the 1930s?', 'Insured savers have less reason to panic', ['It made every bank completely immune to losses', 'It banned withdrawals in crises', 'It guaranteed share prices'], 'Protection removes the fear that turned rumours into runs.')
  ]
},
{
  title: 'Practice: Lessons from History', level: 'Applied', minutes: 5,
  objectives: ['Stress-test a portfolio against fictional crisis scenarios.', 'Check personal safeguards.', 'Write crisis rules in advance.'],
  intro: 'In this practice, you will apply lessons from past crises to your own plan: stress-test a portfolio against fictional scenarios, check your safety nets and write rules for how you will act when the next crisis comes.',
  sections: [
    {h: 'Stress-test the portfolio', blocks: [
      {p: 'Take your TradeQuest practice portfolio, or a sample 60/40 share/bond mix. Apply three **fictional** scenarios inspired by history: a crash where shares fall 35% and high-quality bonds rise 5%; an inflation shock where shares fall 15% and bonds fall 10%; and a bubble burst where one sector you hold falls 70% while the rest of the market falls 20%. Work out the portfolio’s fall in each. Ask: could I live through this without selling? Would I need cash during it? Which scenario hurts most, and why? These are not forecasts, just ways to test whether your plan holds up.'},
      {table: {head: ['Fictional scenario', 'Shares', 'Bonds', '60/40 result'], rows: [['Crash', '−35%', '+5%', '−19%'], ['Inflation shock', '−15%', '−10%', '−13%'], ['Bubble burst', '−20% (sector −70%)', '0%', 'Depends on concentration']]}}
    ]},
    {h: 'Write crisis rules', blocks: [
      {p: 'Check your safeguards: an emergency fund that covers several months of expenses, deposits within FDIC limits, a SIPC-member broker, and no borrowing that could force a sale. Then write three or four **crisis rules** while you are calm, such as: “I won’t sell because of a single day’s fall”; “I will rebalance when bands are breached”; “I will keep investing my monthly amount”; “I won’t use margin.” Keep them with your plan. In a real crisis, you will be tempted to throw them away; history suggests the investors who kept theirs usually did better than those who didn’t.'},
      chk('A 60/40 portfolio faces a fictional crash: shares −35%, bonds +5%. What is the portfolio’s return?', '−19%', ['−35%', '−21%', '−30%'], ['That ignores the bonds.', 'That leaves out the bonds’ gain.', 'That reverses the weights.'], '0.6 × −35 = −21; 0.4 × 5 = +2; total −21 + 2 = −19%.')
    ]}
  ],
  terms: [['Stress test', 'Checking a portfolio against a severe scenario.'], ['Crisis rule', 'A rule written in advance for how to act in a crisis.'], ['Concentration', 'A large share of a portfolio in one area.']],
  recap: ['Stress-test against fictional scenarios.', 'Check emergency fund, limits and borrowing.', 'Write crisis rules while calm.'],
  sources: [SRC.guide, SRC.fdic, SRC.sipc],
  quiz: [
    q('F', 'concept', 'What is a portfolio stress test?', 'Checking it against a severe scenario', ['Measuring how stressed the investor feels', 'Testing a broker’s website speed', 'Counting trades made in a year'], 'Stress tests show whether a plan can survive bad conditions.'),
    q('F', 'concept', 'When should crisis rules be written?', 'While calm, before any crisis', ['During the worst day of a crash', 'Only after selling everything', 'Never, since crises can’t be planned for'], 'Rules written calmly guide you when emotions run high.'),
    c('A', 'A 70/30 portfolio: shares fall 30%, bonds rise 4%. What is the return?', 'weighted', [[[70, -30], [30, 4]]], 'pct1', [-30, -21, -26], ok => `Weight each return: 0.7 × −30 + 0.3 × 4 = ${ok}.`),
    c('A', 'In a fictional shock, a 50/50 portfolio sees shares −15% and bonds −10%. What is the return?', 'weighted', [[[50, -15], [50, -10]]], 'pct1', [-25, -15, -10], ok => `Weight each return: 0.5 × −15 + 0.5 × −10 = ${ok}.`),
    c('A', 'Your expenses are $3,200 a month and you want 6 months in an emergency fund. How much is that?', 'product', [3200, 6], 'usd', [3206, 533, 38400], ok => `Multiply monthly expenses by months: 3,200 × 6 = ${ok}.`),
    q('A', 'scenario', 'A stress test shows a fall you couldn’t bear without selling. What fits?', 'Lower the portfolio’s risk now, while calm', ['Ignore it, since crises are rare and short-lived', 'Add margin to recover faster later', 'Plan to sell at the first big fall'], 'Adjusting risk in advance avoids forced or panicked sales later.'),
    q('N', 'reasoning', 'Why does an inflation shock test a 60/40 portfolio differently from a crash?', 'Shares and bonds can fall together', ['Bonds always rise in price during inflation', 'Shares are immune to inflation', 'Inflation affects only cash'], 'When both fall, the usual cushion from bonds can disappear.'),
    q('N', 'reasoning', 'Why do investors who keep crisis rules tend to do better?', 'They avoid panic selling near the bottom', ['Written rules make market crashes smaller', 'Rules guarantee profits', 'Rule-followers get insurance payouts'], 'Sticking to a plan avoids locking in losses before recoveries.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which feature often appears in the boom before a crisis?', 'Easy credit and rising optimism', ['Falling prices and very tight credit for borrowers', 'Very low trading and caution', 'Steady, unchanged valuations'], 'Booms often bring borrowing and overconfidence.'),
  xc(1, 'A', 'A fictional market falls from 3,000 to 1,950. What is the percentage fall?', 'pctChange', [3000, 1950], 'pct1', [65, 53.8, 10.5], ok => `Divide the change by the start: (1,950 − 3,000) ÷ 3,000 = ${ok}.`),
  x(2, 'F', 'concept', 'What usually drives prices in a bubble?', 'Expectations of further price rises', ['Steady growth in company earnings over many years', 'Falling interest in the asset', 'Government price controls'], 'Buyers pay more because they expect to sell higher.'),
  x(2, 'A', 'scenario', 'One holding has grown far beyond its target weight in a boom. What does history suggest?', 'Rebalance toward the target', ['Add more, since it keeps rising', 'Borrow to buy more of it', 'Sell everything else for it'], 'Rebalancing limits bubble risk without needing to time the top.'),
  x(3, 'F', 'concept', 'Which agency was created in 1934 to oversee securities markets?', 'The SEC', ['The FDIC', 'The Federal Reserve', 'SIPC'], 'The SEC was created to regulate markets and require disclosure.'),
  xc(3, 'A', 'Fictional: $50,000 of shares bought with $10,000 of your own money fall 10%. How much do you lose?', 'share', [50000, 10], 'usd', [1000, 45000, 10000], ok => `The loss is 10% of $50,000: 50,000 × 0.10 = ${ok}.`),
  xc(4, 'A', 'With 5 to 1 leverage, assets fall 8%. Roughly how much does your own money fall?', 'product', [5, 8], 'num1', [8, 13, 1.6], ok => `Multiply the fall by the leverage: 5 × 8 = ${ok}%.`),
  x(4, 'N', 'reasoning', 'Why can forced selling by one fund hurt others?', 'Fire sales lower prices for all holders', ['Forced sales raise prices for every other holder', 'Other funds must buy the assets', 'Prices are fixed during sales'], 'Lower prices hit everyone holding similar assets.'),
  x(5, 'F', 'concept', 'Where did the 2007–2009 financial crisis begin?', 'The US housing and mortgage market', ['The US technology share market and online firms', 'A sudden rise in oil prices', 'A failure of the FDIC'], 'Falling house prices and mortgage defaults sparked the crisis.'),
  x(5, 'N', 'reasoning', 'Why did reliance on short-term funding make firms fragile in 2008?', 'Lenders could refuse to renew loans quickly', ['Short-term loans never actually need repaying', 'Short-term funding is FDIC-insured', 'It made firms immune to losses'], 'When lenders pulled back, firms had to sell assets fast.'),
  xc(6, 'A', 'The S&P 500 closed at 5,500. At what level would a Level 1 (7%) pause trigger?', 'share', [5500, 93], 'int', [5493, 385, 5885], ok => `A 7% fall leaves 93%: 5,500 × 0.93 = ${ok}.`),
  x(6, 'A', 'scenario', 'Trading halts for the day after a 20% fall. What fits for a long-term investor?', 'Pause and review the plan calmly', ['Sell everything at the next open before more falls', 'Borrow to buy at the next open', 'Abandon investing for good'], 'A halt is a signal to pause, not to act in panic.'),
  xc(7, 'A', 'In a fictional example, a bond pays 4% while inflation is 7%. Roughly what is the real return?', 'diff', [4, 7], 'num1', [11, 3, 0.6], ok => `Subtract inflation from the bond’s rate: 4 − 7 = ${ok}% in real terms.`),
  x(7, 'N', 'reasoning', 'Why did bringing down 1970s inflation cause a recession?', 'Sharply higher rates slowed demand and jobs', ['Lower rates caused falling prices and fewer jobs', 'Inflation fell on its own quickly', 'Recessions always follow oil price falls'], 'Tight policy that cools inflation also cools output and hiring.'),
  xc(8, 'A', 'A fictional fund falls 60%. What gain is needed to recover?', 'pctChange', [40, 100], 'pct1', [60, 40, 160], ok => `After a 60% fall, 40 must grow back to 100: 60 ÷ 40 = ${ok}.`),
  x(8, 'F', 'concept', 'What has helped many investors’ portfolios recover sooner after crashes?', 'Continuing to invest and rebalance', ['Selling everything near the bottom', 'Stopping all contributions for years', 'Moving everything into one share'], 'Buying at low prices shortens the path back to the peak.'),
  x(9, 'F', 'concept', 'What does SIPC not protect against?', 'Falls in the value of your investments', ['A SIPC-member broker failing', 'Missing securities after a failure', 'Missing cash up to its limit'], 'SIPC covers broker failure, not market losses.'),
  xc(9, 'A', 'You have $275,000 in one individual account at one insured bank. How much is above the FDIC limit?', 'diff', [275000, 250000], 'usd', [275000, 250000, 525000], ok => `Subtract the limit: 275,000 − 250,000 = ${ok}.`),
  xc(10, 'A', 'A 60/40 portfolio faces shares −25% and bonds +3%. What is the return?', 'weighted', [[[60, -25], [40, 3]]], 'pct1', [-25, -22, -16.2], ok => `Weight each return: 0.6 × −25 + 0.4 × 3 = ${ok}.`),
  x(10, 'N', 'reasoning', 'What is the biggest crisis risk for most investors, according to history?', 'Their own reaction to falling prices', ['Their bank failing overnight and losing their deposits', 'Their broker losing records', 'Circuit breakers stopping trades'], 'Panic selling and forced selling have done more damage than failures.')
];

module.exports = {unit: 72, tier: 'compact', status: 'complete', title: 'Market History and Financial Crises', lessons, exam, sources: SRC};
