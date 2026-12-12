/* Unit 31: Introduction to Fundamental Analysis (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - A stock is a share of ownership in a company; stock prices can rise and fall, and there is no guarantee of
     return (Investor.gov, Stocks FAQs; Introduction to Investing).
   - Financial statements and the 10-K give the information used to judge a business (SEC, Beginners' Guide to
     Financial Statements; Investor.gov, How to Read a 10-K; FINRA, Using Financial Statements).
   Market capitalization (price x shares), enterprise value (market cap + net debt) and margin of safety
   ((value - price) / value) are standard arithmetic definitions. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'intro', 'finStatements', 'read10k', 'finraStatements');

const lessons = [
{
  title: 'What Fundamental Analysis Is', level: 'Foundational', minutes: 6,
  objectives: ['Define fundamental analysis.', 'Tell price apart from value.', 'Say what question it tries to answer.'],
  intro: 'Over the last few units you learned to read a company’s statements and judge its health. Fundamental analysis puts those skills to work on one big question: what is this business really worth?',
  sections: [
    {h: 'Price and value', blocks: [
      {p: '**Fundamental analysis** means judging a company’s worth by studying the business itself: its sales, profits, cash, debt, competitors and managers. The **price** is what the market charges for a share today. The **value** is what the share is worth based on what the business will earn over time.'},
      {p: 'Price and value can differ, sometimes by a lot. Prices move every second on news and moods. Value changes more slowly, as the business itself changes. Fundamental analysts look for gaps between the two.'},
      {table: {head: ['Fictional share', 'Price', 'Your estimate of value', 'Gap'], rows: [['Dalby Foods', '$40', '$50', 'Price below value'], ['Kestrel Air', '$90', '$60', 'Price above value'], ['Mira Labs', '$25', '$25', 'About fair']]}}
    ]},
    {h: 'What it can and cannot do', blocks: [
      {p: 'Fundamental analysis helps you avoid overpaying, understand what you own, and stay calm when prices swing. It does not tell you when a price will move, and your estimate of value can be wrong.'},
      {p: 'Think of it like buying a used car. The asking price is on the window, but you still check the engine, the mileage and the service history before deciding whether the price is fair.'},
      chk('A share trades at $40, and you estimate it is worth $50. What does that suggest?', 'Price may be below value', ['It is overpriced', 'Price equals value', 'It must rise tomorrow'], ['Overpriced means price above value.', '$40 and $50 are not equal.', 'Analysis never tells you when a price will move.'], 'Your estimate puts value above price, but the estimate could be wrong and timing is unknown.')
    ]}
  ],
  terms: [['Fundamental analysis', 'Judging worth by studying the business itself.'], ['Price', 'What the market charges for a share today.'], ['Value', 'What a share is worth based on future earnings.']],
  recap: ['Fundamental analysis studies the business.', 'Price and value can differ.', 'It helps you avoid overpaying, but not with timing.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does fundamental analysis study?', 'The business itself', ['Only the recent price charts', 'Only the news', 'Only the logo'], 'It looks at sales, profits, cash, debt, rivals and managers.'),
    q('F', 'concept', 'How do price and value differ?', 'Price is today’s cost; value is worth', ['They are the same', 'Value changes every second', 'Price never moves'], 'Price is what you pay; value is what the business is worth.'),
    c('A', 'A share trades at $90 and you value it at $60. By how much does price exceed value?', 'diff', [90, 60], 'usd', [150, 60, 1.5], ok => `Subtract value from price: $90 − $60 = ${ok}.`),
    c('A', 'You value a share at $50; it trades at $40. By what percent is price below value?', 'pctOf', [10, 50], 'pct1', [25, 80, 40], ok => `Divide the gap by value: 10 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A share’s price drops 15% on a rumor, but the business is unchanged. What happened to value?', 'Probably little change', ['It fell by exactly 15% as well', 'Doubled', 'Became zero'], 'Value follows the business; a rumor alone moves only the price.'),
    q('A', 'scenario', 'Sam thinks a share is worth $50 and it trades at $70. What might Sam do?', 'Wait or look elsewhere', ['Buy as much as possible', 'Borrow to buy', 'Ignore value'], 'Paying more than estimated value leaves little room for error.'),
    q('N', 'reasoning', 'Why can’t fundamental analysis predict next week’s price?', 'Prices move on moods and news', ['Business value is always zero', 'Statements are secret', 'Prices never change'], 'Short-term moves are driven by news and sentiment, not just value.'),
    q('N', 'reasoning', 'Why does knowing value help in a market drop?', 'You can judge if fear is overdone', ['It stops all losses before they happen', 'It sets the price', 'It ends risk'], 'An estimate of value helps you avoid panicking when prices swing.')
  ]
},
{
  title: 'Top-Down and Bottom-Up', level: 'Foundational', minutes: 6,
  objectives: ['Explain the top-down approach.', 'Explain the bottom-up approach.', 'Know how analysts combine them.'],
  intro: 'There are two common starting points for finding investment ideas. You can start with the big picture and narrow down, or start with a single company and work outward. Most analysts use a bit of both.',
  sections: [
    {h: 'Two starting points', blocks: [
      {p: 'In a **top-down** approach you start with the economy, then choose promising industries, then pick the best companies in them. In a **bottom-up** approach you start with a single company you find interesting and study it closely, paying less attention to the wider economy.'},
      {table: {head: ['Step', 'Top-down', 'Bottom-up'], rows: [['Start', 'Economy and trends', 'One company'], ['Next', 'Industries likely to benefit', 'Its statements and rivals'], ['Finish', 'Best companies in those industries', 'Its industry and economy as a check']]}}
    ]},
    {h: 'Combining both', blocks: [
      {p: 'Each approach has blind spots. Top-down analysts may pick a weak company in a strong industry. Bottom-up analysts may love a great company while missing a downturn that will hit its whole industry.'},
      {p: 'A practical mix: find a company bottom-up, then step back and ask top-down questions. Is its industry growing or shrinking? How sensitive is it to interest rates or recessions? The later units on industries and the economy go deeper into these questions. Writing down both views for each idea helps you spot what you might be missing.'},
      chk('Nia notices her favorite gym chain is always busy and starts studying its reports. Which approach is this?', 'Bottom-up', ['Top-down', 'Technical analysis', 'Index investing'], ['Top-down would start with the economy.', 'Technical analysis studies price charts.', 'Index investing buys a whole market, not one chosen firm.'], 'Starting from one company and studying it closely is bottom-up.')
    ]}
  ],
  terms: [['Top-down', 'Starting with the economy, then industries, then companies.'], ['Bottom-up', 'Starting with one company and studying it closely.'], ['Industry', 'A group of companies that sell similar things.']],
  recap: ['Top-down: economy → industry → company.', 'Bottom-up: start with one company.', 'Mixing both covers each one’s blind spots.'],
  sources: [SRC.intro, SRC.read10k],
  quiz: [
    q('F', 'concept', 'Where does a top-down approach start?', 'The economy', ['One company', 'A price chart', 'A rumor'], 'Top-down moves from the economy to industries to firms.'),
    q('F', 'concept', 'Where does a bottom-up approach start?', 'One company', ['The economy', 'Interest rates', 'All industries'], 'Bottom-up begins with a single business and studies it closely.'),
    c('A', 'You screen 400 firms and keep 6% for deeper study. How many is that?', 'product', [400, 0.06], 'int', [6, 240, 66], ok => `Multiply the firms by the share kept: 400 × 0.06 = ${ok}.`),
    c('A', 'Of 30 firms in a growing industry, you shortlist 9. What share is that?', 'pctOf', [9, 30], 'pct1', [9, 333.3, 70], ok => `Divide the shortlist by the total: 9 ÷ 30 = ${ok}.`),
    q('A', 'scenario', 'Theo expects an aging population to boost health spending, then picks clinic chains. Which approach?', 'Top-down', ['Bottom-up', 'Technical', 'Value investing'], 'He started from a big trend and narrowed down to firms.'),
    q('A', 'scenario', 'A great company sits in an industry about to shrink sharply. Which approach spots that best?', 'Top-down', ['Bottom-up only', 'Neither', 'Charting'], 'Looking at the industry picture reveals threats to every firm in it.'),
    q('N', 'reasoning', 'What is a blind spot of the top-down approach?', 'Picking a weak firm', ['Ignoring the economy', 'Ignoring industries', 'Too few trends'], 'A strong industry can still contain poorly run companies.'),
    q('N', 'reasoning', 'Why combine the two approaches?', 'Each covers the other’s gaps', ['It is required by market rules', 'It removes all risk', 'It sets prices'], 'Company detail and big-picture checks together give a fuller view.')
  ]
},
{
  title: 'Market Value of a Company', level: 'Foundational', minutes: 6,
  objectives: ['Calculate market capitalization.', 'Explain why share price alone misleads.', 'Use market cap to compare company size.'],
  intro: 'A $10 share is not “cheaper” than a $300 share in any useful sense. To know what the market is charging for the whole business, you need to multiply the price by the number of shares.',
  sections: [
    {h: 'Market capitalization', blocks: [
      {p: '**Market capitalization**, or **market cap**, is the share price times the number of shares outstanding. It is what the market says the whole company’s shares are worth today.'},
      {table: {head: ['Fictional firm', 'Share price', 'Shares', 'Market cap'], rows: [['Orrin Tech', '$10', '500M', '$5.0B'], ['Halden Mills', '$300', '10M', '$3.0B'], ['Juno Retail', '$50', '200M', '$10.0B']]}}
    ]},
    {h: 'Why price alone misleads', blocks: [
      {p: 'Orrin’s $10 share looks cheap next to Halden’s $300 share, yet the market values Orrin’s business at more. The price of one share depends on how many shares the company has chosen to issue, so it says nothing about whether the business is cheap.'},
      {p: 'Market cap lets you compare companies of different sizes, and it is the starting point for comparing value with profits or sales. Companies are often grouped by market cap into large, mid and small. Smaller companies tend to swing more in price. Share counts change when firms issue or buy back shares, so use the latest figure from the reports. The cover page of the yearly report and the latest quarterly report both give a recent share count.'},
      chk('A firm has 80M shares at $25 each. What is its market cap?', '$2.0B', ['$105M', '$3.2B', '$320M'], ['$105M adds price and shares.', '$3.2B divides 80M by $25 incorrectly.', '$320M divides shares by price.'], 'Multiply price by shares: $25 × 80M = $2.0 billion.')
    ]}
  ],
  terms: [['Market capitalization', 'Share price times shares outstanding.'], ['Shares outstanding', 'All the shares a company has issued and not bought back.'], ['Large-cap', 'A company with a large market value.']],
  recap: ['Market cap = price × shares.', 'A low share price doesn’t mean a cheap business.', 'Use market cap to compare company size.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How is market cap calculated?', 'Price times shares', ['Total sales minus total costs', 'Price plus shares', 'Debt minus cash'], 'Market cap multiplies the share price by shares outstanding.'),
    q('F', 'concept', 'Does a $10 share mean a cheap company?', 'No, share count matters', ['Yes, a low price is always cheap', 'Only for banks', 'Only on Fridays'], 'Share price depends on how many shares exist.'),
    c('A', 'A firm has 200 million shares at $50. What is its market cap in billions?', 'product', [0.2, 50], 'num1', [250, 4, 1], ok => `Multiply shares by price: 0.2 billion × $50 = $${ok} billion.`),
    c('A', 'Market cap is $6 billion with 300 million shares. What is the share price?', 'ratio', [6000, 300], 'usd', [50, 1800, 2], ok => `Divide market cap by shares: $6,000M ÷ 300M = ${ok}.`),
    q('A', 'scenario', 'Firm A’s share is $300 and Firm B’s is $10. Which business is valued higher?', 'Can’t tell without shares', ['Firm A', 'Firm B', 'They are equal'], 'You need share counts to compare whole-company values.'),
    q('A', 'scenario', 'A firm buys back 10% of its shares and the price is unchanged. What happens to market cap?', 'It falls about 10%', ['It rises about 10%', 'It doubles', 'It stays the same'], 'Fewer shares at the same price means a smaller market cap.'),
    q('N', 'reasoning', 'Why is market cap a better size measure than share price?', 'It values the whole company', ['It leaves out the number of shares', 'It is always larger', 'It sets profits'], 'It accounts for both price and the number of shares.'),
    q('N', 'reasoning', 'Why use the latest share count?', 'Counts change over time', ['Share counts never change at all', 'It is optional', 'It sets taxes'], 'New issues and buybacks change the number of shares.')
  ]
},
{
  title: 'Enterprise Value', level: 'Applied', minutes: 7,
  objectives: ['Calculate enterprise value.', 'Explain why debt and cash matter to a buyer.', 'Compare firms with different debt levels.'],
  intro: 'If you bought a whole company, you would also take on its debts and keep its cash. Enterprise value adjusts market cap for both, giving a fuller price tag for the business.',
  sections: [
    {h: 'Market cap plus net debt', blocks: [
      {p: '**Enterprise value (EV)** is market cap plus debt minus cash. Put simply, it is market cap plus net debt. It estimates what it would cost to buy the whole business, debts included, after using its cash.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Net debt', 'Enterprise value'], rows: [['Corlan Rail', '$4B', '$3B', '$7B'], ['Plume Apps', '$4B', 'Net cash $1B', '$3B']]}}
    ]},
    {h: 'Why it matters', blocks: [
      {p: 'Corlan and Plume have the same market cap, but a buyer of Corlan would also take on $3 billion of debt. A buyer of Plume would gain $1 billion of cash. The two businesses carry very different real price tags.'},
      {p: 'EV is useful for comparing firms with different amounts of debt, and later you will compare EV with operating profit or cash flow. Remember that EV moves with the share price and with debt, so a firm that borrows heavily can see its EV rise even if its market cap does not. Some analysts also add items such as preferred shares; keep to the simple version for now, as it covers most cases.'},
      chk('Market cap is $5B, debt $2B and cash $0.5B. What is EV?', '$6.5B', ['$7.5B', '$3.5B', '$5B'], ['$7.5B forgets to subtract cash.', '$3.5B subtracts debt instead of adding it.', '$5B ignores debt and cash.'], 'EV = market cap + debt − cash: 5 + 2 − 0.5 = $6.5 billion.')
    ]}
  ],
  terms: [['Enterprise value (EV)', 'Market cap plus debt minus cash.'], ['Net debt', 'Debt minus cash.'], ['Takeover price', 'What a buyer pays for the whole company.']],
  recap: ['EV = market cap + net debt.', 'Debt raises EV; cash lowers it.', 'EV helps compare firms with different debt.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'How is enterprise value calculated?', 'Market cap plus net debt', ['Total sales minus total costs', 'Price times sales', 'Cash minus profit'], 'EV adds debt to market cap and subtracts cash.'),
    q('F', 'concept', 'Does cash raise or lower EV?', 'Lowers it', ['Raises it', 'No effect', 'Doubles it'], 'A buyer gets the cash, so it reduces the net price.'),
    c('A', 'Market cap is $4 billion and net debt $3 billion. What is EV in billions?', 'sum', [4, 3], 'int', [1, 12, 3], ok => `Add net debt to market cap: 4 + 3 = $${ok} billion.`),
    c('A', 'Market cap is $4 billion and net cash $1 billion. What is EV in billions?', 'diff', [4, 1], 'int', [5, 4, 1], ok => `Subtract net cash from market cap: 4 − 1 = $${ok} billion.`),
    q('A', 'scenario', 'Two firms have equal market caps; one has big debts. Which has the higher EV?', 'The one with debts', ['The debt-free one has a higher EV', 'They are equal', 'Neither has an EV'], 'Debt adds to the price a buyer must effectively pay.'),
    q('A', 'scenario', 'A firm borrows $2B and holds it as cash. What happens to EV?', 'Little change', ['It rises by $2B', 'It falls by $2B', 'It doubles'], 'Debt and cash rise together, so net debt barely changes.'),
    q('N', 'reasoning', 'Why does a buyer care about the target’s debt?', 'They take it on', ['Debt disappears', 'Debt is a gift', 'It lowers taxes'], 'Buying the company means owning its obligations too.'),
    q('N', 'reasoning', 'Why is EV handy for comparing firms?', 'It adjusts for debt and cash', ['It leaves out all debt and cash', 'It equals sales', 'It sets prices'], 'It puts firms with different finances on a fairer footing.')
  ]
},
{
  title: 'Qualitative Factors', level: 'Applied', minutes: 7,
  objectives: ['Name key qualitative factors.', 'Explain why they matter alongside numbers.', 'Turn qualitative views into questions.'],
  intro: 'Numbers tell you what happened. To judge what will happen, you also need to understand things that are harder to measure: how the company makes money, what protects it from rivals, and who runs it.',
  sections: [
    {h: 'What numbers can’t show', blocks: [
      {p: '**Qualitative factors** are features of a business that are hard to put in a number. Key ones include the business model (how it makes money), competitive advantages (why customers choose it over rivals), management quality, brand strength, and risks such as new laws or new technology.'},
      {table: {head: ['Factor', 'Question to ask'], rows: [['Business model', 'Is it simple and does it earn repeat sales?'], ['Competitive advantage', 'Why can’t rivals copy it easily?'], ['Management', 'Do leaders keep promises and use cash well?'], ['Risks', 'What could seriously hurt this business?']]}}
    ]},
    {h: 'Turning views into checks', blocks: [
      {p: 'Qualitative views should show up in the numbers over time. A strong brand should support steady margins. Loyal customers should mean repeat sales. If a company claims an advantage but its margins keep falling, be skeptical of the claim.'},
      {p: 'The yearly report helps here: the business section explains the model, the risk factors list threats, and management’s discussion explains results. Later units cover competitive advantages and industries in depth. For now, aim to describe in two sentences how a company makes money and why customers keep coming back.'},
      chk('A firm claims a strong brand, but its margins have fallen for five years. What is fair?', 'Question the claim', ['Accept it fully', 'Ignore margins', 'Assume fraud'], ['Falling margins don’t fit a strong brand.', 'Margins are a key check on brand power.', 'Weak results aren’t proof of fraud.'], 'Qualitative claims should show up in the numbers; when they don’t, ask why.')
    ]}
  ],
  terms: [['Qualitative factor', 'A feature of a business that is hard to measure in numbers.'], ['Business model', 'How a company makes money.'], ['Competitive advantage', 'Why customers choose a company over its rivals.']],
  recap: ['Qualitative factors include model, advantage, management and risks.', 'Good qualities should show up in the numbers.', 'Describe how a firm makes money in two sentences.'],
  sources: [SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which is a qualitative factor?', 'Management quality', ['Net income for the year', 'Share count', 'Cash balance'], 'Management quality is important but hard to put in a number.'),
    q('F', 'concept', 'Where are a firm’s main risks listed?', 'Risk factors in the 10-K', ['In the logo and brand guide', 'The share price', 'A coupon'], 'The yearly report has a section describing key risks.'),
    c('A', 'Repeat customers bring $72 million of $90 million in sales. What share is repeat sales?', 'pctOf', [72, 90], 'pct1', [18, 125, 72], ok => `Divide repeat sales by total sales: 72 ÷ 90 = ${ok}.`),
    c('A', 'A brand’s margin fell from 30% to 21%. By how many percentage points?', 'diff', [30, 21], 'num1', [51, 30, 0.7], ok => `Subtract: 30 − 21 = ${ok} percentage points.`),
    q('A', 'scenario', 'A new law could ban a firm’s main product. Which factor is this?', 'A key risk', ['A competitive advantage', 'A dividend', 'A strength'], 'Rules that threaten the core product are a serious risk.'),
    q('A', 'scenario', 'Customers keep buying a firm’s software for years and rarely switch. What does that suggest?', 'A real advantage', ['No advantage of any kind', 'Weak management', 'High debt'], 'Loyal customers who rarely switch point to an advantage.'),
    q('N', 'reasoning', 'Why can’t numbers alone predict a firm’s future?', 'They show the past', ['They are always wrong', 'They are secret', 'They ignore cash'], 'Past results don’t capture new rivals, laws or technology.'),
    q('N', 'reasoning', 'Why check qualitative claims against numbers?', 'Real strengths show in results', ['Numbers are optional in research', 'Claims are always true', 'It sets prices'], 'If an advantage is real, margins and repeat sales should reflect it.')
  ]
},
{
  title: 'Quantitative Factors', level: 'Applied', minutes: 7,
  objectives: ['List the key numbers to check.', 'Use growth, margins and returns together.', 'Spot when numbers disagree.'],
  intro: 'With the qualitative picture in place, turn to the numbers. A handful of measures, read together over several years, show whether a business is growing, profitable and using its money well.',
  sections: [
    {h: 'Four core measures', blocks: [
      {p: '**Quantitative factors** are measurable results. Four core ones are: sales growth (is the business getting bigger?), operating margin (how much of each sale is profit?), return on equity (how well it uses owners’ money?), and free cash flow (how much cash is left after investment?).'},
      {table: {head: ['Fictional firm: Brook Outdoor', 'Year 1', 'Year 2', 'Year 3'], rows: [['Sales', '$400M', '$440M', '$484M'], ['Operating margin', '12%', '13%', '14%'], ['Return on equity', '15%', '16%', '17%'], ['Free cash flow', '$30M', '$36M', '$42M']]}}
    ]},
    {h: 'Reading them together', blocks: [
      {p: 'Brook’s measures all point the same way: steady growth, rising margins, better returns and growing cash. When the numbers agree like this, you can be more confident in the story.'},
      {p: 'Trouble often shows when numbers disagree. Fast sales growth with falling margins may mean the firm is buying growth with discounts. Rising profit with shrinking free cash flow may mean profits aren’t turning into cash. Look at trends over several years, not just one, and compare with similar firms. Three to five years is usually enough to see a clear pattern.'},
      chk('Brook’s sales went from $400M to $440M. What was the growth?', '10%', ['40%', '9.1%', '1.1%'], ['40% is the dollar change, not the percent.', '9.1% divides by the later year.', '1.1% is the ratio, not the growth.'], 'Percent change: (440 − 400) ÷ 400 = 10% sales growth.')
    ]}
  ],
  terms: [['Quantitative factor', 'A measurable result, such as growth or margin.'], ['Operating margin', 'Operating profit as a share of sales.'], ['Free cash flow', 'Operating cash flow minus capital spending.']],
  recap: ['Check growth, margin, return on equity and free cash flow.', 'Numbers that agree build confidence.', 'Numbers that disagree point to questions.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does operating margin show?', 'Profit per dollar of sales', ['Total debt owed to all lenders', 'Share count', 'Tax paid'], 'It is operating profit as a share of sales.'),
    q('F', 'concept', 'What does free cash flow show?', 'Cash left after investment', ['Total sales for the whole year', 'Number of staff', 'Share price'], 'It is operating cash flow minus capital spending.'),
    c('A', 'Sales grew from $440 million to $484 million. What is the percent growth?', 'pctChange', [440, 484], 'pct1', [44, 9.1, 110], ok => `Change ÷ starting value: (484 − 440) ÷ 440 = ${ok}.`),
    c('A', 'Operating profit is $67.76 million on sales of $484 million. What is the margin?', 'margin', [67.76, 484], 'pct1', [7.1, 67.8, 1.4], ok => `Divide profit by sales: 67.76 ÷ 484 = ${ok}.`),
    q('A', 'scenario', 'Sales grow 30% but margins fall from 15% to 8%. What might be happening?', 'Buying growth with discounts', ['Perfect financial health overall', 'Lower debt', 'Rising prices'], 'Growth with shrinking margins can mean heavy discounting.'),
    q('A', 'scenario', 'Profit rises each year but free cash flow keeps falling. What should you check?', 'Whether profit becomes cash', ['The logo and brand colors', 'The CEO’s car', 'Nothing'], 'A widening gap suggests profits aren’t turning into cash.'),
    q('N', 'reasoning', 'Why read several measures together?', 'They confirm or question the story', ['One is always enough', 'They never agree', 'They set prices'], 'Agreement builds confidence; disagreement raises questions.'),
    q('N', 'reasoning', 'Why look at several years, not one?', 'Trends beat one-off results', ['Looking at one year is not allowed', 'Years are identical', 'It hides growth'], 'A single year can be distorted by one-off events.')
  ]
},
{
  title: 'Comparing with Peers', level: 'Applied', minutes: 7,
  objectives: ['Choose a sensible peer group.', 'Compare a firm with its peers.', 'Avoid unfair comparisons.'],
  intro: 'A 10% profit margin is excellent for a grocery chain and weak for a software firm. Numbers mean much more when you compare a company with similar businesses.',
  sections: [
    {h: 'Choosing peers', blocks: [
      {p: 'A **peer group** is a set of companies that sell similar things to similar customers. Good peers face similar costs and risks, so their numbers are comparable. The yearly report often names main competitors, which is a good place to start.'},
      {table: {head: ['Fictional grocers', 'Sales growth', 'Operating margin', 'Return on equity'], rows: [['Fenwick Foods', '6%', '4.5%', '18%'], ['Peer A', '4%', '3.0%', '12%'], ['Peer B', '5%', '3.5%', '14%'], ['Peer average', '5%', '3.7%', '14.7%']]}}
    ]},
    {h: 'Making fair comparisons', blocks: [
      {p: 'Fenwick beats its peers on every measure, which suggests it is well run or has some advantage. Next ask why: better locations, stronger buying power, or a one-off boost?'},
      {p: 'Avoid comparing businesses with very different models, such as a grocer with a software maker; their normal margins are worlds apart. Also check that peers use the same year-end and similar accounting. A company that beats peers year after year is more convincing than one that leads for a single year. Three to five peers are usually enough; more can blur the picture if some are poor matches.'},
      chk('Fenwick’s margin is 4.5% and the peer average 3.7%. By how many percentage points does it lead?', '0.8 points', ['8.2 points', '1.2 points', '0.08 points'], ['8.2 adds the two margins.', '1.2 is the ratio, not the gap.', '0.08 moves the decimal point.'], 'Subtract the peer average: 4.5 − 3.7 = 0.8 percentage points.')
    ]}
  ],
  terms: [['Peer group', 'Companies that sell similar things to similar customers.'], ['Peer average', 'The average of a measure across a peer group.'], ['Benchmarking', 'Comparing a firm’s results with peers.']],
  recap: ['Pick peers with similar products and customers.', 'Compare growth, margins and returns side by side.', 'Ask why a firm leads, and whether it lasts.'],
  sources: [SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What makes a good peer?', 'Similar products and customers', ['The same CEO name', 'Same share price', 'Being based in the same city'], 'Peers should face similar costs, customers and risks.'),
    q('F', 'concept', 'Where can you find a firm’s main competitors?', 'Its yearly report', ['In the firm’s logo design', 'A weather report', 'Its share price'], 'The 10-K business section often names key rivals.'),
    c('A', 'Peer margins are 3.0%, 3.5% and 4.5%. What is the average?', 'weighted', [[[1, 3.0], [1, 3.5], [1, 4.5]]], 'num1', [11, 3.5, 4.5], ok => `Add and divide by three: (3.0 + 3.5 + 4.5) ÷ 3 = ${ok}%.`),
    c('A', 'A firm’s ROE is 18%; the peer average is 14.7%. By how many points does it lead?', 'diff', [18, 14.7], 'num1', [32.7, 1.2, 14.7], ok => `Subtract: 18 − 14.7 = ${ok} percentage points.`),
    q('A', 'scenario', 'Kai compares a grocer’s 4% margin with a software firm’s 30%. What is wrong?', 'Different business models', ['Nothing at all, it is fair', 'Wrong currency used', 'Wrong year only'], 'Grocers and software firms have very different normal margins.'),
    q('A', 'scenario', 'A firm led its peers for one year after a one-off sale. How convincing is that?', 'Not very', ['Extremely', 'Proof of an advantage', 'Proof of fraud'], 'A single year boosted by a one-off doesn’t show a lasting edge.'),
    q('N', 'reasoning', 'Why do numbers mean more next to peers?', 'Normal levels vary by industry', ['Numbers are always equal', 'Peers set prices', 'It hides risk'], 'What counts as good depends on the type of business.'),
    q('N', 'reasoning', 'Why is beating peers for years more convincing?', 'It suggests a lasting edge', ['The number of years doesn’t matter', 'Peers report less often', 'It lowers taxes'], 'Repeated outperformance points to a real advantage.')
  ]
},
{
  title: 'Margin of Safety', level: 'Analytical', minutes: 7,
  objectives: ['Define margin of safety.', 'Calculate it from value and price.', 'Explain why it protects investors.'],
  intro: 'Every estimate of value is uncertain. A margin of safety is a cushion: buying only when the price is comfortably below your estimate, so that being somewhat wrong does not mean losing money.',
  sections: [
    {h: 'The cushion', blocks: [
      {p: '**Margin of safety** is how far the price sits below your estimate of value, as a share of that value. If you think a share is worth $100 and it costs $75, your margin of safety is 25%.'},
      {table: {head: ['Fictional share', 'Your value', 'Price', 'Margin of safety'], rows: [['Dalby Foods', '$100', '$75', '25%'], ['Tessel Energy', '$80', '$72', '10%'], ['Kestrel Air', '$60', '$90', 'None (price above value)']]}}
    ]},
    {h: 'Why the cushion matters', blocks: [
      {p: 'Your estimate depends on guesses about growth, margins and risk. If your value for Dalby is 20% too high, its true value is $80, and you still paid less at $75. With Tessel, the same error would mean you overpaid.'},
      {p: 'Uncertain businesses deserve bigger cushions. A steady utility might justify a small margin; a young, fast-changing tech firm needs a large one. A margin of safety does not guarantee a profit, because value estimates can be badly wrong and prices can stay low for a long time, but it tilts the odds in your favor. Many careful investors simply wait until a price offers the cushion they want.'},
      chk('You value a share at $120, and it trades at $90. What is the margin of safety?', '25%', ['33.3%', '30%', '75%'], ['33.3% divides the gap by price, not value.', '30% is the dollar gap.', '75% is price as a share of value.'], 'Divide the gap by value: (120 − 90) ÷ 120 = 25%.')
    ]}
  ],
  terms: [['Margin of safety', 'How far price is below estimated value, as a share of value.'], ['Estimate of value', 'Your best guess of what a share is worth.'], ['Cushion', 'Room to be wrong without losing money.']],
  recap: ['Margin of safety = (value − price) ÷ value.', 'It protects you when your estimate is wrong.', 'More uncertain firms need bigger cushions.'],
  sources: [SRC.stocks, SRC.intro],
  quiz: [
    q('F', 'concept', 'What is a margin of safety?', 'Price well below value', ['A safety deposit box at a bank', 'A loan limit', 'A tax credit'], 'It is the cushion between price and estimated value.'),
    q('F', 'concept', 'Does a margin of safety guarantee a profit?', 'No, it improves the odds', ['Yes, it always guarantees one', 'Only for banks', 'Only in a boom'], 'Estimates can be wrong and prices can stay low.'),
    c('A', 'You value a share at $80; it trades at $72. What is the margin of safety?', 'pctOf', [8, 80], 'pct1', [11.1, 8, 90], ok => `Divide the gap by value: 8 ÷ 80 = ${ok}.`),
    c('A', 'You value a share at $50 and want a 30% margin of safety. What is the most you’d pay?', 'product', [50, 0.7], 'usd', [15, 65, 20], ok => `Multiply value by 70%: $50 × 0.7 = ${ok}, leaving a 30% cushion.`),
    q('A', 'scenario', 'A young tech firm is very uncertain. How big a margin of safety should you want?', 'Larger than usual', ['None at all', 'Smaller than usual', 'Exactly 1%'], 'More uncertainty calls for a bigger cushion.'),
    q('A', 'scenario', 'Your estimate is $60 and the price is $90. What should you conclude?', 'No margin of safety', ['A margin of about 33%', 'A 50% margin', 'A great bargain'], 'Price above value means there is no cushion at all.'),
    q('N', 'reasoning', 'Why does a margin of safety protect you?', 'It allows for estimate errors', ['It stops the price from ever dropping', 'It sets the price', 'It removes taxes'], 'Even if your estimate is too high, you may still have paid less.'),
    q('N', 'reasoning', 'Why might a steady utility need a smaller cushion?', 'Its future is more predictable', ['It never has risk', 'It has no debt', 'It pays no tax'], 'More predictable results mean smaller likely estimate errors.')
  ]
},
{
  title: 'Limits of Fundamental Analysis', level: 'Analytical', minutes: 7,
  objectives: ['Explain why markets are hard to beat.', 'List common mistakes in fundamental analysis.', 'Use the method with humility.'],
  intro: 'Fundamental analysis is powerful, but it is not magic. Millions of investors study the same companies, and the future is uncertain. Knowing the limits keeps you realistic and helps you avoid common mistakes.',
  sections: [
    {h: 'Why it is hard', blocks: [
      {p: 'Many professional analysts study large companies closely, so a lot of public information is already reflected in prices. This idea is often called market **efficiency**. Finding real gaps between price and value is possible but difficult, especially for well-known firms.'},
      {p: 'The future also surprises everyone. New rivals, new technology, recessions and scandals can change a company’s value quickly. No amount of careful reading can remove that uncertainty.'}
    ]},
    {h: 'Common mistakes', blocks: [
      {p: 'Watch out for: falling in love with a company and ignoring bad news, assuming recent growth will last forever, relying on a single number, trusting adjusted figures without checking them, and confusing a great company with a great investment. A wonderful business can still be a poor buy at too high a price.'},
      {table: {head: ['Mistake', 'Better habit'], rows: [['Loving the company', 'Write down what would change your mind'], ['Extending recent growth forever', 'Assume growth slows over time'], ['One number tells all', 'Check several measures together'], ['Great company = great buy', 'Always compare price with value']]}},
      chk('A great company trades far above your estimate of its value. What is the right view?', 'Great firm, poor buy now', ['Buy at any price', 'It must be undervalued', 'Value doesn’t matter'], ['Price still matters for a great firm.', 'Price above value means not undervalued.', 'Value is central to the method.'], 'A wonderful business can be a poor investment if you pay too much for it.')
    ]}
  ],
  terms: [['Market efficiency', 'The idea that prices already reflect much public information.'], ['Confirmation bias', 'Favoring information that supports what you already believe.'], ['Humility', 'Accepting that your estimates may be wrong.']],
  recap: ['Prices already reflect much public information.', 'The future can change value quickly.', 'Avoid loving a stock or extending growth forever.'],
  sources: [SRC.intro, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does market efficiency suggest?', 'Prices reflect much public news', ['Prices are always wrong', 'Nobody studies firms', 'Prices never move'], 'Many analysts already study public information.'),
    q('F', 'concept', 'What is confirmation bias?', 'Favoring what you believe', ['Checking all views fairly', 'A tax rule', 'A type of bond'], 'People tend to seek facts that support their existing views.'),
    c('A', 'A firm grew 40% last year. If growth halves each year, what is it two years later?', 'product', [40, 0.25], 'pct1', [20, 40, 80], ok => `Halve the growth rate twice: 40% × 0.5 × 0.5 = ${ok}.`),
    c('A', 'You value a share at $100 but it trades at $160. By what percent does price exceed value?', 'pctChange', [100, 160], 'pct1', [37.5, 160, 6], ok => `Change ÷ value: (160 − 100) ÷ 100 = ${ok}.`),
    q('A', 'scenario', 'Lena ignores three warning signs because she loves a brand. What mistake is this?', 'Confirmation bias', ['Using a margin of safety', 'Peer comparison', 'Good discipline'], 'She’s filtering out facts that conflict with her view.'),
    q('A', 'scenario', 'A famous firm is studied by dozens of analysts. How easy is finding a big gap?', 'Usually hard', ['Very easy', 'Guaranteed', 'Impossible to try'], 'Heavy coverage means much is already priced in.'),
    q('N', 'reasoning', 'Why assume growth slows over time?', 'Fast growth rarely lasts', ['Growth always rises over time', 'It lowers taxes', 'It is required'], 'As firms get bigger, high growth rates usually fade.'),
    q('N', 'reasoning', 'Why write down what would change your mind?', 'It guards against bias', ['It sets the price you will pay', 'It removes risk', 'It is a tax form'], 'Clear exit conditions help you react to bad news honestly.')
  ]
},
{
  title: 'A Simple Research Process', level: 'Analytical', minutes: 7,
  objectives: ['Follow a step-by-step research process.', 'Apply it to a fictional company.', 'Write a short research note.'],
  intro: 'Bring the unit together with a repeatable process. Following the same steps each time keeps your research thorough and makes it easier to compare ideas fairly.',
  sections: [
    {h: 'Six steps', blocks: [
      {p: 'A simple process: 1) Describe how the business makes money. 2) Check financial health. 3) Review growth, margins, returns and cash flow over several years. 4) Compare with peers. 5) Estimate a rough value and the margin of safety. 6) List the main risks and what would change your mind.'},
      {table: {head: ['Step (fictional: Brook Outdoor)', 'Finding'], rows: [['Business', 'Sells outdoor gear; strong repeat customers'], ['Health', 'Net debt about 1 year of cash flow'], ['Results', 'Sales +10% a year; margins rising'], ['Peers', 'Above average on margin and returns'], ['Value', 'Estimate $60; price $48'], ['Risks', 'Weather, fashion, a new online rival']]}}
    ]},
    {h: 'Writing the note', blocks: [
      {p: 'A short **research note** sums it up: “Brook is a healthy, growing gear retailer that beats its peers. At $48 against my $60 estimate, the margin of safety is 20%. The main risk is a new online rival; I would reconsider if margins fall for two years in a row.”'},
      {p: 'Keep notes short, specific and dated. Later, compare what happened with what you wrote. Over time this record shows where your judgment is good and where it needs work, which is how analysts improve. Remember that in TradeQuest your trades are simulated, so you can practice this process without risking real money.'},
      chk('Brook’s estimated value is $60 and price $48. What is the margin of safety?', '20%', ['25%', '12%', '80%'], ['25% divides the gap by price.', '12% is the dollar gap.', '80% is price as a share of value.'], 'Divide the gap by value: (60 − 48) ÷ 60 = 20%.')
    ]}
  ],
  terms: [['Research process', 'A repeatable set of steps for studying a company.'], ['Research note', 'A short, dated summary of your view and reasons.'], ['Exit condition', 'What would make you change your mind.']],
  recap: ['Six steps: business, health, results, peers, value, risks.', 'Write a short, dated note.', 'Review notes later to improve.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is the first research step here?', 'Describe how it makes money', ['Buy the shares', 'Check the chart', 'Ask a friend'], 'Understanding the business comes before the numbers.'),
    q('F', 'concept', 'Why date your research notes?', 'To compare with what happens', ['To pay taxes', 'To set prices', 'To hide them'], 'Dated notes let you check your judgment later.'),
    c('A', 'You estimate value at $75 and the price is $60. What is the margin of safety?', 'pctOf', [15, 75], 'pct1', [25, 15, 80], ok => `Divide the gap by value: 15 ÷ 75 = ${ok}.`),
    c('A', 'Net debt is $90 million and yearly operating cash flow $90 million. How many years to repay?', 'ratio', [90, 90], 'num1', [0, 180, 90], ok => `Divide net debt by cash flow: 90 ÷ 90 = ${ok} years.`),
    q('A', 'scenario', 'Your note says you’d rethink if margins fall two years running. They do. What now?', 'Revisit your view', ['Ignore it and hold on', 'Buy more at once', 'Delete the note'], 'Exit conditions only help if you act on them.'),
    q('A', 'scenario', 'A firm looks great, but you can’t explain how it makes money. What should you do?', 'Keep researching or pass', ['Buy anyway', 'Borrow to buy', 'Skip all steps'], 'If you can’t describe the business, you can’t judge its value.'),
    q('N', 'reasoning', 'Why follow the same steps every time?', 'It keeps research fair', ['It is required by law', 'It sets prices', 'It removes risk'], 'A routine stops you skipping steps for ideas you like.'),
    q('N', 'reasoning', 'Why list risks even for a company you like?', 'To see what could go wrong', ['Risks are rare', 'It lowers taxes', 'It raises sales'], 'Naming risks keeps your view balanced and honest.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is the core question of fundamental analysis?', 'What is the business worth?', ['What is the logo?', 'What will happen tomorrow?', 'Who is the CEO’s friend?'], 'It estimates value from the business’s future earnings.'),
  x(1, 'N', 'reasoning', 'Why can price and value differ?', 'Prices react to moods and news', ['They never differ', 'Value changes every second', 'Prices are fixed'], 'Prices swing quickly; value changes as the business does.'),
  x(2, 'A', 'scenario', 'Ari studies trends in electric cars, then picks battery makers. Which approach?', 'Top-down', ['Bottom-up', 'Technical', 'Value investing'], 'He moved from a big trend to an industry to companies.'),
  x(2, 'N', 'reasoning', 'What is a blind spot of a purely bottom-up approach?', 'Missing industry-wide trouble', ['Ignoring the company', 'Too much detail', 'Ignoring statements'], 'A great firm can still be hurt by a downturn across its industry.'),
  xc(3, 'A', 'A firm has 50 million shares at $40. What is its market cap in millions?', 'product', [50, 40], 'int', [90, 1.25, 200], ok => `Multiply shares by price: 50 × $40 = $${ok} million.`),
  x(3, 'F', 'concept', 'Why does a low share price not mean a cheap firm?', 'Share counts differ', ['Prices are fake', 'Shares are free', 'Value is fixed'], 'You need price times shares to know what the business costs.'),
  xc(4, 'A', 'Market cap is $8 billion, debt $3 billion, cash $1 billion. What is EV in billions?', 'sum', [8, 3, -1], 'int', [12, 6, 4], ok => `Add debt and subtract cash: 8 + 3 − 1 = $${ok} billion of EV.`),
  x(4, 'F', 'concept', 'What does enterprise value add to market cap?', 'Net debt', ['Sales', 'Dividends', 'Taxes'], 'EV adds debt and subtracts cash to price the whole business.'),
  x(5, 'A', 'scenario', 'A firm says customers love it, but repeat sales keep falling. What is fair?', 'Doubt the claim', ['Accept the claim as true', 'Ignore sales', 'Assume fraud'], 'Real loyalty should show up as steady repeat sales.'),
  x(5, 'N', 'reasoning', 'Why do qualitative factors matter?', 'They shape future results', ['They replace numbers', 'They set prices', 'They are always measurable'], 'Advantages, managers and risks drive what future numbers will be.'),
  xc(6, 'A', 'Free cash flow rose from $30 million to $42 million. What is the percent change?', 'pctChange', [30, 42], 'pct1', [12, 28.6, 140], ok => `Change ÷ starting value: (42 − 30) ÷ 30 = ${ok}.`),
  x(6, 'N', 'reasoning', 'What might fast sales growth with falling margins mean?', 'Growth bought with discounts', ['Perfect health', 'Lower costs', 'Higher prices'], 'Cutting prices can lift sales while squeezing profit.'),
  x(7, 'F', 'concept', 'What is a peer group?', 'Similar businesses to compare', ['A board committee', 'A type of fund', 'A tax bracket'], 'Peers sell similar things to similar customers.'),
  x(7, 'A', 'scenario', 'A software firm’s 25% margin is compared with a grocer’s 3%. Is that fair?', 'No, models differ', ['Yes, it is always fair', 'Only in winter', 'Only for banks'], 'Normal margins vary hugely between industries.'),
  xc(8, 'A', 'You value a share at $40; it trades at $30. What is the margin of safety?', 'pctOf', [10, 40], 'pct1', [33.3, 10, 75], ok => `Divide the gap by value: 10 ÷ 40 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why do uncertain firms need a bigger margin of safety?', 'Estimates may be far off', ['They never fail', 'They pay no tax', 'Prices are fixed'], 'More uncertainty means larger possible errors in value.'),
  x(9, 'F', 'concept', 'Why are well-known firms hard to find bargains in?', 'Many analysts study them', ['They have no shares', 'Prices are secret', 'They never report'], 'Heavy coverage means much is already reflected in the price.'),
  x(9, 'A', 'scenario', 'An investor assumes 40% growth will continue for 20 years. What mistake is this?', 'Extending growth forever', ['Margin of safety', 'Peer comparison', 'Good humility'], 'Very high growth rates usually fade as firms grow.'),
  x(10, 'A', 'scenario', 'Your note says you’d rethink if a new rival wins share. It does. What now?', 'Revisit your view', ['Ignore it and hold on', 'Buy more at once', 'Delete the note'], 'Acting on your own exit conditions keeps research honest.'),
  x(10, 'N', 'reasoning', 'Why keep dated research notes?', 'To learn from past calls', ['To pay taxes', 'To set prices', 'To hide mistakes'], 'Comparing notes with results shows how to improve.')
];

module.exports = {unit: 30, tier: 'compact', status: 'complete', title: 'Introduction to Fundamental Analysis', lessons, exam, sources: SRC};
