/* Unit 79: Professional Investment Research (compact tier, plain-language standard). Advanced block (76–80).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Form 10-K is the annual report filed with the SEC, with sections on the business, risk factors, MD&A and audited
     financial statements; companies also file quarterly 10-Qs and current reports on Form 8-K; filings are free on
     EDGAR (Investor.gov, How to Read a 10-K).
   - Financial statements: balance sheet, income statement, cash flow statement (SEC, Beginners' Guide to Financial
     Statements; FINRA, Using Financial Statements to Evaluate Investment Opportunities).
   - The SEC's role in requiring disclosure (Investor.gov, The Role of the SEC); proxy statements and shareholder
     voting (Investor.gov, Shareholder Voting).
   - Risk and return (Investor.gov, Risk and return).
   Research process, thesis writing, bias checks, analyst ratings and conflicts are taught as standard practice;
   all companies, prices and figures are fictional and no real company is analysed or rated. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('read10k', 'finStatements', 'finraStatements', 'secRole', 'voting', 'risk');

const lessons = [
{
  title: 'The Research Process', level: 'Foundational', minutes: 5,
  objectives: ['Describe a repeatable research process.', 'Explain why process beats tips.', 'Set the question before gathering facts.'],
  intro: 'Professional analysts follow a repeatable process: define the question, gather primary sources, analyse, form a view, test it and write it down. This unit walks through that process using fictional companies.',
  sections: [
    {h: 'Steps of a research process', blocks: [
      {p: 'Good research starts with a clear **question**, such as “Is this company’s profit likely to keep growing, and is the share price reasonable for that?” Next comes **gathering evidence**, starting with **primary sources**: the company’s own filings, which it is legally required to make accurate, rather than opinions about them. Then **analysis**: reading the business description, checking the financial statements and comparing with peers. From this comes a **view**, written as a short thesis, followed by a **test**: what would prove the view wrong? Finally, the analyst **records** the work and sets points to review it. The same steps apply whether you study a company, a fund or an industry, and they protect you from acting on tips and headlines.'},
      {table: {head: ['Step', 'What you do', 'Output'], rows: [['1. Question', 'Decide what you need to know', 'One clear question'], ['2. Evidence', 'Read primary sources first', 'Notes and figures'], ['3. Analysis', 'Check business, numbers, peers', 'Key findings'], ['4. View', 'Write a short thesis', 'A clear position'], ['5. Test', 'List what would prove it wrong', 'Warning signs'], ['6. Record', 'Save notes and review dates', 'A research file']]}}
    ]},
    {h: 'Process over prediction', blocks: [
      {p: 'No process can predict share prices reliably. The point of research is to understand what you own, judge whether the price already reflects reasonable expectations, and know in advance what would change your mind. Professional analysts are often wrong, but a written process lets them learn from mistakes instead of repeating them. For most individual investors, broad index funds remain the core, and company research is a learning exercise or a small satellite. TradeQuest practice companies are fictional, so use their profiles and simulated prices to practise the process, not to forecast real markets. Practice by writing one research question for a fictional company before reading anything about it.'},
      chk('A research file lists 6 steps and you have finished 4. What share of the process is done?', '66.7%', ['40%', '33.3%', '150%'], ['That is a guess, not 4 ÷ 6.', 'That is the share still to do.', 'That divides 6 by 4 instead.'], 'Divide finished steps by the total: 4 ÷ 6 ≈ 66.7% of the process is complete.')
    ]}
  ],
  terms: [['Primary source', 'Original documents, such as a company’s own filings.'], ['Research question', 'The specific question research aims to answer.'], ['Research file', 'Saved notes, figures and decisions about an investment.']],
  recap: ['Start with a clear question.', 'Use primary sources first.', 'Write down what would prove you wrong.'],
  sources: [SRC.read10k, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is the first step in a research process?', 'Define a clear question', ['Buy shares before reading anything', 'Read social media posts about it', 'Pick a target price at random'], 'A clear question guides what evidence to gather.'),
    q('F', 'concept', 'Which is a primary source for company research?', 'The company’s own SEC filings', ['A stranger’s post about the shares', 'A news headline about the sector', 'A friend’s opinion over dinner'], 'Primary sources are original documents the company must file.'),
    c('A', 'You read 3 of a company’s last 5 annual reports. What share have you read?', 'pctOf', [3, 5], 'pct1', [35, 40, 167], ok => `Divide reports read by the total: 3 ÷ 5 = ${ok}.`),
    c('A', 'You spend 2 hours on filings and 6 on news. What share of time went to filings?', 'pctOf', [2, 8], 'pct1', [33.3, 75, 20], ok => `Divide filing time by total time: 2 ÷ 8 = ${ok}.`),
    q('A', 'scenario', 'A tip says a share will “double soon.” What does the process suggest?', 'Start from a question and primary sources', ['Buy now and check the filings later', 'Trust the tip if it is shared widely', 'Ask the tipster for a second tip'], 'Process replaces tips with evidence you can check.'),
    q('A', 'scenario', 'Your research view seems strong. What is the next step in the process?', 'List what would prove it wrong', ['Stop research since the view is set', 'Buy as much as possible right away', 'Ignore any evidence that disagrees'], 'Testing the view guards against overconfidence.'),
    q('N', 'reasoning', 'Why do analysts write down their research process and views?', 'So they can learn from their mistakes', ['Regulators publish all private notes', 'Written views are always correct', 'Writing raises share prices'], 'A record shows what went right or wrong later.'),
    q('N', 'reasoning', 'Why can’t research reliably predict share prices?', 'Prices react to news no one knows yet', ['Research is banned for individuals', 'Share prices never change at all', 'Filings are always inaccurate'], 'Future events and expectations drive prices unpredictably.')
  ]
},
{
  title: 'Reading Company Filings', level: 'Foundational', minutes: 5,
  objectives: ['Name the main SEC filings.', 'Find the key sections of a 10-K.', 'Know where filings are published.'],
  intro: 'Public companies in the US must file regular reports with the SEC. These filings are the starting point for serious research because they are detailed, standardised and free to read.',
  sections: [
    {h: 'The main filings', blocks: [
      {p: 'The **Form 10-K** is a company’s annual report to the SEC. It includes a description of the **business**, the main **risk factors**, **management’s discussion and analysis (MD&A)** of results, and **audited financial statements**. The **Form 10-Q** is filed for each of the first three quarters, with unaudited financial statements and updates. The **Form 8-K** reports major events as they happen, such as a change of leadership, a large acquisition or results announcements. The **proxy statement** is sent ahead of shareholder meetings and covers matters to be voted on, including board elections and executive pay. All of these are free on the SEC’s EDGAR database, and many companies also post them on their investor relations websites.'},
      {table: {head: ['Filing', 'How often', 'Key contents'], rows: [['10-K', 'Yearly', 'Business, risks, MD&A, audited statements'], ['10-Q', 'Quarterly (three a year)', 'Unaudited statements, updates'], ['8-K', 'When major events occur', 'Leadership changes, deals, results'], ['Proxy statement', 'Before shareholder meetings', 'Votes, board, executive pay']]}}
    ]},
    {h: 'Reading a 10-K efficiently', blocks: [
      {p: 'A 10-K can run to hundreds of pages, so read it in a deliberate order. Start with the **business** section to understand what the company sells, to whom, and how it makes money. Next read **risk factors**, noting the few that seem most serious rather than every one. Then read **MD&A**, where management explains results, trends and plans in its own words. Finally, turn to the **financial statements and notes**, checking revenue, profit, cash flow and debt. Compare this year’s 10-K with last year’s: new risk factors or changed wording often signal what has changed. Practice by opening a fictional company’s 10-K summary and writing one sentence for each of these four sections.'},
      chk('A company files one 10-K and three 10-Qs a year. How many reports is that over 3 years?', '12', ['4', '9', '15'], ['That counts only one year.', 'That leaves out the yearly 10-Ks.', 'That adds an extra report each year.'], 'Each year has 1 + 3 = 4 reports; over 3 years that is 4 × 3 = 12 reports.')
    ]}
  ],
  terms: [['Form 10-K', 'A company’s annual report filed with the SEC.'], ['Form 8-K', 'A report of major events filed as they happen.'], ['EDGAR', 'The SEC’s free database of company filings.']],
  recap: ['10-K yearly, 10-Q quarterly, 8-K for events.', 'Read business, risks, MD&A, then statements.', 'Compare with last year’s filing.'],
  sources: [SRC.read10k, SRC.voting],
  quiz: [
    q('F', 'concept', 'Which filing reports major company events as they happen?', 'Form 8-K', ['Form 10-K, filed once a year', 'The proxy statement before meetings', 'A press release from a news site'], 'An 8-K is filed promptly after significant events.'),
    q('F', 'concept', 'Where can investors read SEC filings for free?', 'The SEC’s EDGAR database', ['Only in paid research reports', 'Only at the company’s head office', 'Only through a stockbroker’s branch'], 'EDGAR holds public company filings at no cost.'),
    c('A', 'A 10-K has 240 pages; financial statements and notes take 90. What share is that?', 'pctOf', [90, 240], 'pct1', [90, 62.5, 266.7], ok => `Divide statement pages by the total: 90 ÷ 240 = ${ok}.`),
    c('A', 'Risk factors grew from 24 items to 30 in a year. What is the percentage increase?', 'pctChange', [24, 30], 'pct1', [6, 20, 30], ok => `Divide the change by the start: 6 ÷ 24 = ${ok}.`),
    q('A', 'scenario', 'You want management’s own explanation of a year’s results. Which section fits?', 'MD&A in the 10-K', ['The cover page of the 10-K', 'The list of company directors', 'The signature page at the end'], 'MD&A is where management explains results and trends.'),
    q('A', 'scenario', 'A new risk factor appears in this year’s 10-K. What should you do?', 'Note it and find out what changed', ['Ignore it, since risk lists are boilerplate', 'Sell all shares at once without reading', 'Assume it was added by mistake'], 'New or changed risks often signal real changes in the business.'),
    q('N', 'reasoning', 'Why read the business section before the financial statements?', 'Numbers make sense once you know the business', ['The statements are not audited', 'Business sections contain all the numbers', 'Regulators require that reading order'], 'Knowing how a firm earns money explains what its figures mean.'),
    q('N', 'reasoning', 'Why is comparing this year’s 10-K with last year’s useful?', 'Changes reveal what is new', ['Filings never change between years', 'Old filings are always more accurate', 'It doubles the length of the research'], 'Changed wording and new items highlight shifts in the business.')
  ]
},
{
  title: 'Understanding the Business', level: 'Applied', minutes: 5,
  objectives: ['Describe how a company makes money.', 'Identify customers, products and costs.', 'Check revenue concentration.'],
  intro: 'Before looking at valuation, an analyst must be able to explain the business simply. If you cannot say how a company makes money, you cannot judge whether its profits will last.',
  sections: [
    {h: 'How the company makes money', blocks: [
      {p: 'Start with a few plain questions. What does the company sell, and to whom? How does it charge: one-off sales, subscriptions, fees or interest? What are its main costs, such as materials, wages or research? Which products or regions bring in most revenue and most profit? The 10-K business section and segment information in the notes answer most of these. Write a two-sentence summary in your own words; if it takes a page, you do not understand the business yet. In a fictional example: “BrightCart sells grocery delivery subscriptions to households in three countries. Most revenue comes from monthly fees, and its largest costs are drivers and warehouses.”'},
      {table: {head: ['Question', 'Where to look'], rows: [['What does it sell?', '10-K business section'], ['Who are the customers?', 'Business section, segment notes'], ['How does it charge?', 'Revenue notes, MD&A'], ['What are the main costs?', 'Income statement, MD&A'], ['Which parts earn most?', 'Segment information']]}}
    ]},
    {h: 'Concentration and dependence', blocks: [
      {p: 'Many risks hide in **concentration**. If one customer provides a large share of revenue, losing it could hurt badly; companies often disclose customers above a set share of sales. Dependence on one product, one supplier, one region or one key person creates similar risks. In a fictional example, a parts maker earns $120 million of its $300 million revenue from a single car manufacturer, which is 40%. That does not make it a bad investment, but it should feature prominently in your risk list and your thesis. Practice by finding, for a fictional company, its largest customer, product and region as shares of revenue, then asking how the business would cope if each one shrank by half.'},
      chk('A firm earns $120 million of its $300 million revenue from one customer. What share is that?', '40%', ['30%', '60%', '250%'], ['That is a guess, not 120 ÷ 300.', 'That is the share from other customers.', 'That divides 300 by 120 instead.'], 'Divide that customer’s revenue by the total: 120 ÷ 300 = 40% of revenue.')
    ]}
  ],
  terms: [['Business model', 'How a company makes money from what it sells.'], ['Segment', 'A part of a business reported separately.'], ['Customer concentration', 'Reliance on a few customers for much of revenue.']],
  recap: ['Explain the business in two sentences.', 'Find where revenue and profit come from.', 'Check customer, product and supplier concentration.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does a company’s business model describe?', 'How it makes money', ['The colours used in its logo', 'Where its board meetings are held', 'The price of its shares today'], 'The business model explains products, customers and charging.'),
    q('F', 'concept', 'What does segment information show in a 10-K?', 'Results for separate parts of the business', ['The names of all shareholders', 'Daily share price movements', 'Tax rates in every country'], 'Segments show which parts earn the revenue and profit.'),
    c('A', 'One product brings in $45 million of $180 million revenue. What share is that?', 'pctOf', [45, 180], 'pct1', [45, 75, 400], ok => `Divide product revenue by the total: 45 ÷ 180 = ${ok}.`),
    c('A', 'A firm loses a customer worth 30% of its $200 million revenue. How much revenue is lost?', 'share', [200, 30], 'num1', [30, 140, 6.7], ok => `Take 30% of revenue: 200 × 0.30 = ${ok} million lost.`),
    q('A', 'scenario', 'Your summary of a company’s business runs to two pages. What does this suggest?', 'You don’t understand it simply yet', ['The company must be a great investment', 'Longer summaries are always better', 'The 10-K must be missing pages'], 'If you can’t explain it briefly, keep researching before deciding.'),
    q('A', 'scenario', 'A firm relies on one supplier for a key part. Where should this go?', 'In your list of main risks', ['Nowhere, since suppliers never fail', 'Only in the company’s marketing notes', 'In the valuation as extra profit'], 'Dependence on one supplier is a concentration risk.'),
    q('N', 'reasoning', 'Why does heavy customer concentration raise risk?', 'Losing one customer could hit revenue hard', ['Big customers always pay more each year', 'Concentration guarantees steady sales', 'Regulators protect large customers'], 'Reliance on few customers makes revenue fragile.'),
    q('N', 'reasoning', 'Why understand a business before judging its share price?', 'Price only makes sense against the business', ['Share prices ignore the business entirely', 'Businesses never change over time', 'Understanding always raises the price'], 'You can’t judge value without knowing what earns the profit.')
  ]
},
{
  title: 'Checking the Numbers', level: 'Applied', minutes: 6,
  objectives: ['Track revenue growth and margins.', 'Compare profit with cash flow.', 'Check debt against earnings.'],
  intro: 'Financial statements show whether a company’s story is supported by results. A few simple checks across several years reveal growth, profitability, cash generation and financial strength.',
  sections: [
    {h: 'Growth and margins', blocks: [
      {p: 'Look at at least three to five years of results, not just the latest. **Revenue growth** shows whether sales are expanding. **Operating margin**, operating profit divided by revenue, shows how much of each dollar of sales becomes profit from the core business. Rising margins can signal pricing power or efficiency; falling margins can signal competition or rising costs. In a fictional example, revenue grows from $400 million to $460 million, a 15% rise, while operating profit grows from $60 million to $55 million, so the margin falls from 15% to about 12%. The sales story looks good, but profitability has weakened, which deserves an explanation in MD&A.'},
      {table: {head: ['Fictional company', 'Year 1', 'Year 2'], rows: [['Revenue', '$400m', '$460m'], ['Operating profit', '$60m', '$55m'], ['Operating margin', '15.0%', '12.0%'], ['Operating cash flow', '$70m', '$40m']]}}
    ]},
    {h: 'Cash flow and debt', blocks: [
      {p: 'Profit includes estimates and timing choices; cash is harder to disguise. Compare **net income** with **operating cash flow** over several years. If profits rise while cash flow falls, ask why: customers may be paying more slowly, or inventory may be piling up. **Free cash flow**, operating cash flow minus capital spending, shows the cash available for dividends, buybacks or paying debt. Check debt too: total debt compared with yearly operating profit or cash flow shows how many years of earnings would be needed to repay it. In a fictional example, debt of $300 million against operating profit of $60 million is five years’ worth. Practice by running these checks on a fictional company’s statements.'},
      chk('Operating cash flow is $90 million and capital spending $35 million. What is free cash flow?', '$55 million', ['$125 million', '$35 million', '$90 million'], ['That adds instead of subtracting.', 'That is the capital spending alone.', 'That forgets capital spending.'], 'Subtract capital spending from operating cash flow: 90 − 35 = $55 million free cash flow.')
    ]}
  ],
  terms: [['Operating margin', 'Operating profit as a share of revenue.'], ['Free cash flow', 'Operating cash flow minus capital spending.'], ['Debt to earnings', 'How many years of profit would repay debt.']],
  recap: ['Look at several years, not one.', 'Check margins and cash, not just sales.', 'Compare debt with earnings.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'When checking the numbers, how is operating margin found?', 'Operating profit divided by revenue', ['Revenue divided by number of staff', 'Debt divided by the share price', 'Cash divided by total assets'], 'It shows how much of each sales dollar becomes core profit.'),
    q('F', 'concept', 'In a research check, what does free cash flow measure?', 'Operating cash flow minus capital spending', ['Revenue minus all taxes paid', 'Cash held in the company’s bank', 'Dividends paid to shareholders'], 'It is cash left after investing in the business.'),
    c('A', 'Revenue is $250 million and operating profit $30 million. What is the operating margin?', 'pctOf', [30, 250], 'pct1', [30, 8.3, 25], ok => `Divide operating profit by revenue: 30 ÷ 250 = ${ok}.`),
    c('A', 'Debt is $420 million and yearly operating profit $70 million. How many years of profit is that?', 'ratio', [420, 70], 'num1', [490, 350, 0.2], ok => `Divide debt by yearly profit: 420 ÷ 70 = ${ok} years.`),
    q('A', 'scenario', 'Profits rose three years running while operating cash flow fell. What fits?', 'Find out why cash is lagging', ['Ignore cash since profit is what counts', 'Assume the cash flow figures are wrong', 'Treat it as proof of strong growth'], 'A gap between profit and cash can signal problems.'),
    q('A', 'scenario', 'Revenue grew 15% but the operating margin fell from 15% to 12%. What should you check?', 'Why costs rose faster than sales', ['Nothing, since sales growth is enough', 'Whether the logo changed this year', 'How many shareholders voted last year'], 'Falling margins call for an explanation in MD&A.'),
    q('N', 'reasoning', 'Why look at several years of results rather than one?', 'One year can be unusual', ['Older years are always more accurate', 'Rules forbid using one year', 'Results never change between years'], 'Trends across years show what is lasting.'),
    q('N', 'reasoning', 'Why is cash flow harder to disguise than profit?', 'Profit includes estimates and timing', ['Cash flow is not audited at all', 'Profit is always overstated by law', 'Cash never changes between years'], 'Cash either arrived or it didn’t; profit involves judgement.')
  ]
},
{
  title: 'Valuation in Context', level: 'Applied', minutes: 5,
  objectives: ['Use simple valuation ratios in research.', 'Compare with peers and history.', 'Link valuation to expectations.'],
  intro: 'A good company can be a poor investment if its share price already assumes too much. Valuation asks what expectations are built into the price, and whether they seem reasonable.',
  sections: [
    {h: 'Ratios and comparisons', blocks: [
      {p: 'Earlier units introduced the **price-to-earnings (P/E) ratio**, earnings yield and other measures. In research, these ratios are most useful as comparisons: with the company’s own history, with close peers, and with the broad market. A fictional company trading at 30 times earnings while peers trade at 18 must grow faster, be more profitable or be less risky to justify the premium. Other ratios help for different businesses: **price-to-sales** for firms with little profit, **price-to-book** for banks, and **free cash flow yield**, free cash flow divided by market value, for mature companies. No single ratio is enough, and every ratio depends on the quality of the numbers behind it.'},
      {table: {head: ['Ratio', 'Formula', 'Often used for'], rows: [['P/E', 'Price ÷ earnings per share', 'Profitable companies'], ['Price-to-sales', 'Market value ÷ revenue', 'Low-profit or young firms'], ['Price-to-book', 'Market value ÷ book value', 'Banks, insurers'], ['FCF yield', 'Free cash flow ÷ market value', 'Mature, cash-rich firms']]}}
    ]},
    {h: 'What the price expects', blocks: [
      {p: 'Another way to think about valuation is to ask what the price implies. A high valuation usually implies strong growth for many years; a low one may imply decline. The useful question is not “is this company good?” but “is it better than the price assumes?” Write down the growth and margins the price seems to expect, then compare them with what the company has actually achieved and what peers manage. If the expectations look stretched, the risk of disappointment is high, even for an excellent business. In a fictional example, a company with $50 million of free cash flow and a $1 billion market value has a 5% free cash flow yield. Practice by comparing that yield with peers.'},
      chk('A company has $50 million of free cash flow and a $1 billion market value. What is its FCF yield?', '5%', ['20%', '0.5%', '50%'], ['That divides value by cash flow instead.', 'That is ten times too small.', 'That is ten times too large.'], 'Divide free cash flow by market value: 50 ÷ 1,000 = 5% free cash flow yield.')
    ]}
  ],
  terms: [['Valuation', 'Judging whether a price is reasonable for an asset.'], ['Price-to-sales', 'Market value divided by yearly revenue.'], ['Free cash flow yield', 'Free cash flow divided by market value.']],
  recap: ['Compare ratios with peers and history.', 'Use ratios that fit the business type.', 'Ask what the price already expects.'],
  sources: [SRC.finraStatements, SRC.risk],
  quiz: [
    q('F', 'concept', 'In research, what makes valuation ratios most useful?', 'Comparing with peers and history', ['Looking at one ratio on its own', 'Ignoring the company’s industry', 'Using only the highest ratio found'], 'Ratios gain meaning when set against fair comparisons.'),
    q('F', 'concept', 'Which ratio suits a young firm with little profit?', 'Price-to-sales', ['P/E, since profit is the key', 'Dividend yield on its shares', 'Price-to-book for every firm'], 'Revenue-based ratios work when earnings are small or negative.'),
    c('A', 'A firm has a $2 billion market value and $800 million revenue. What is its price-to-sales ratio?', 'ratio', [2000, 800], 'num1', [0.4, 1.6, 8], ok => `Divide market value by revenue: 2,000 ÷ 800 = ${ok}.`),
    c('A', 'Free cash flow is $36 million and market value $600 million. What is the FCF yield?', 'pctOf', [36, 600], 'pct1', [16.7, 0.6, 36], ok => `Divide free cash flow by market value: 36 ÷ 600 = ${ok}.`),
    q('A', 'scenario', 'A great company trades far above its peers. What is the key research question?', 'Is it better than the price assumes?', ['Is it a famous brand people know?', 'Did the share price rise this week?', 'Do analysts on TV like the shares?'], 'A strong business can still disappoint if the price expects too much.'),
    q('A', 'scenario', 'A bank trades at half its book value. What should you investigate?', 'Why the market doubts its assets', ['Nothing; it must be a sure bargain', 'Whether the bank changed its logo', 'How many branches it opened this year'], 'A deep discount may reflect real worries about loans or earnings.'),
    q('N', 'reasoning', 'Why can an excellent company be a poor investment?', 'Its price may already expect too much', ['Excellent firms never grow profits', 'Good companies are banned from paying dividends', 'Quality always lowers share prices'], 'Returns depend on results compared with expectations in the price.'),
    q('N', 'reasoning', 'Why use more than one valuation ratio?', 'Each ratio misses something', ['Regulators require exactly three ratios', 'One ratio always gives the same answer', 'More ratios guarantee higher returns'], 'Different ratios capture earnings, sales, assets and cash.')
  ]
},
{
  title: 'Competition and Management', level: 'Applied', minutes: 5,
  objectives: ['Assess competitive advantages.', 'Judge management using evidence.', 'Read incentives in the proxy statement.'],
  intro: 'Numbers show what happened; competition and management help explain whether it can continue. This lesson covers how analysts judge a company’s position and the people running it.',
  sections: [
    {h: 'Competitive position', blocks: [
      {p: 'A company that earns high returns attracts competitors, so analysts look for lasting **competitive advantages**, sometimes called **moats**. Common examples include strong brands, network effects where a product becomes more useful as more people use it, high switching costs for customers, low production costs and patents or licences. Evidence of an advantage shows up in the numbers: steady or rising margins, high returns on capital over many years and stable market share despite competition. Claims of an advantage in a presentation are not evidence on their own. Also study the industry: how many competitors there are, how easily new ones can enter, and how much power customers and suppliers have over prices.'},
      {table: {head: ['Advantage', 'Example (generic)', 'Evidence to look for'], rows: [['Brand', 'Customers pay more for a name', 'Higher margins than peers'], ['Network effect', 'More users make it more useful', 'Growing, sticky user base'], ['Switching costs', 'Hard to change provider', 'High customer retention'], ['Low cost', 'Cheapest producer at scale', 'Margins hold in price wars']]}}
    ]},
    {h: 'Judging management', blocks: [
      {p: 'Management quality is judged by **record and incentives**, not charisma. Compare what leaders said in past annual reports with what actually happened. Check how they spend cash: sensible investment, reasonable acquisitions and returning spare cash can indicate discipline, while costly deals and rising debt may not. The **proxy statement** shows executive pay and what it rewards. Pay tied mainly to short-term share price or revenue growth may encourage risky behaviour; pay tied to long-term returns on capital is generally better aligned with shareholders. In a fictional example, a chief executive receives $8 million, of which $6 million depends on three-year return targets, or 75%. Practice by reading a fictional pay summary and noting what it rewards.'},
      chk('An executive earns $8 million; $6 million depends on three-year targets. What share is that?', '75%', ['60%', '25%', '133%'], ['That is a guess, not 6 ÷ 8.', 'That is the share not tied to targets.', 'That divides 8 by 6 instead.'], 'Divide target-linked pay by total pay: 6 ÷ 8 = 75% tied to three-year targets.')
    ]}
  ],
  terms: [['Competitive advantage', 'A lasting edge that protects a firm’s profits.'], ['Switching costs', 'The cost or effort for customers to change provider.'], ['Capital allocation', 'How management chooses to use the company’s cash.']],
  recap: ['Look for advantages in the numbers.', 'Judge leaders by record and incentives.', 'Read pay details in the proxy.'],
  sources: [SRC.voting, SRC.read10k],
  quiz: [
    q('F', 'concept', 'When judging competition, what is a network effect?', 'A product gets more useful as users grow', ['A company owns many office buildings', 'Staff work in many different cities', 'A firm advertises on many websites'], 'More users make the product more valuable to each user.'),
    q('F', 'concept', 'In company research, where do you find executive pay details?', 'The proxy statement', ['The company’s social media pages', 'The 8-K for every product launch', 'The front page of the website'], 'Proxy statements describe pay ahead of shareholder votes.'),
    c('A', 'A firm keeps 1,710 of its 1,800 customers each year. What is its retention rate?', 'pctOf', [1710, 1800], 'pct1', [5, 90, 105.3], ok => `Divide customers kept by the total: 1,710 ÷ 1,800 = ${ok}.`),
    c('A', 'Margins were 22% versus a peer average of 14%. By how many points is the firm ahead?', 'diff', [22, 14], 'num1', [36, 14, 1.6], ok => `Subtract the peer margin: 22 − 14 = ${ok} points ahead.`),
    q('A', 'scenario', 'A presentation claims a “huge moat” but margins have fallen for five years. What fits?', 'Trust the numbers over the claim', ['Trust the claim since managers know best', 'Ignore margins when a moat is claimed', 'Assume margins will jump next year'], 'Real advantages show up in steady margins and returns.'),
    q('A', 'scenario', 'Executive bonuses depend only on this year’s revenue growth. What is the concern?', 'It may reward risky short-term growth', ['It guarantees long-term profits', 'Revenue can never be pushed up unwisely', 'Pay design has no effect on decisions'], 'Short-term targets can encourage growth at any cost.'),
    q('N', 'reasoning', 'Why do high returns attract competitors?', 'Others want a share of the profits', ['Regulators force firms to compete', 'High returns lower entry costs to zero', 'Competitors are paid to enter markets'], 'Without an advantage, competition tends to erode high returns.'),
    q('N', 'reasoning', 'Why compare past management promises with results?', 'It tests whether leaders deliver', ['Promises are always kept by law', 'Past results never matter for firms', 'It raises the company’s share price'], 'A record of meeting goals is evidence of reliable leadership.')
  ]
},
{
  title: 'Building an Investment Thesis', level: 'Applied', minutes: 5,
  objectives: ['Write a short, testable thesis.', 'Include key drivers and risks.', 'Set review triggers.'],
  intro: 'A thesis turns research into a clear, testable view. Writing it in a few sentences forces you to decide what really matters and what would change your mind.',
  sections: [
    {h: 'What a thesis contains', blocks: [
      {p: 'An **investment thesis** states why an investment may do well, in a few plain sentences. A good thesis names the **key drivers**, the two or three things that must go right; the **valuation view**, whether the price seems reasonable for those drivers; the **main risks**; and **review triggers**, specific facts that would show the thesis is wrong. In a fictional example: “BrightCart can grow subscribers about 10% a year as it enters two new cities, while delivery costs per order fall. At a 4% free cash flow yield the price looks reasonable. Main risk: a larger rival cutting prices. Review if subscriber growth falls below 5% for two quarters or margins fall below 8%.”'},
      {table: {head: ['Thesis part', 'Fictional example'], rows: [['Key drivers', 'Subscriber growth; falling delivery costs'], ['Valuation view', '4% FCF yield looks reasonable'], ['Main risk', 'Rival price cuts'], ['Review triggers', 'Growth < 5% for two quarters; margin < 8%']]}}
    ]},
    {h: 'Making it testable', blocks: [
      {p: 'Vague theses cannot be proven wrong, so they never teach you anything. “It is a great company with a bright future” is not testable; “subscribers will grow at least 8% a year” is. Use numbers you can check in future filings. Decide in advance how much of a portfolio the idea deserves, usually a small amount for a single company, and what you will do if a trigger is hit: review, reduce or sell. Keep the thesis with your research file and revisit it when new 10-Qs and 10-Ks arrive. In a fictional check, subscriber growth comes in at 4% and 3% for two quarters, hitting the trigger. Practice by writing a thesis for a fictional TradeQuest company in under 100 words.'},
      chk('A thesis trigger is subscriber growth below 5% for two quarters. Growth is 6%, then 4%. Is it hit?', 'No, only one quarter is below 5%', ['Yes, because one quarter fell below 5%', 'Yes, because growth slowed at all', 'No, because growth is still positive'], ['The trigger needs two quarters below 5%.', 'Slowing alone does not meet the trigger.', 'Positive growth can still hit the trigger.'], 'Only the second quarter (4%) is below 5%, so the two-quarter trigger is not yet met.')
    ]}
  ],
  terms: [['Investment thesis', 'A short, testable reason for holding an investment.'], ['Key driver', 'A factor that must go right for the thesis to work.'], ['Review trigger', 'A set fact that prompts you to reconsider.']],
  recap: ['State drivers, valuation and risks briefly.', 'Use numbers you can check later.', 'Set triggers and actions in advance.'],
  sources: [SRC.read10k, SRC.risk],
  quiz: [
    q('F', 'concept', 'What makes an investment thesis testable?', 'It uses checkable facts and numbers', ['It uses as many adjectives as possible', 'It avoids any mention of risks', 'It predicts an exact share price'], 'Specific, measurable claims can be checked in later filings.'),
    q('F', 'concept', 'In a thesis, what is a review trigger?', 'A set fact that prompts reconsideration', ['A reminder to buy more each month', 'A broker alert for every price move', 'A rule that bans selling the shares'], 'Triggers decide in advance when to rethink the view.'),
    c('A', 'A thesis expects 8% subscriber growth from 50,000 subscribers. How many next year?', 'product', [50000, 1.08], 'int', [50800, 58000, 46000], ok => `Grow by 8%: 50,000 × 1.08 = ${ok} subscribers expected.`),
    c('A', 'A single-company idea gets 3% of a $40,000 portfolio. How many dollars is that?', 'share', [40000, 3], 'usd', [120, 12000, 3000], ok => `Take 3% of the portfolio: 40,000 × 0.03 = ${ok}.`),
    q('A', 'scenario', 'Your thesis says “great company, bright future.” What should you change?', 'Add specific, checkable drivers', ['Add more praise for the managers', 'Remove the risks to keep it short', 'Predict next month’s share price'], 'Vague statements can never be proven right or wrong.'),
    q('A', 'scenario', 'A review trigger is hit. What does your plan say to do?', 'Follow the action set in advance', ['Ignore it since you still like the shares', 'Change the trigger so it is not hit', 'Buy much more to average down'], 'Deciding actions in advance prevents excuses later.'),
    q('N', 'reasoning', 'Why do vague theses teach investors little?', 'They can never be shown to be wrong', ['Vague theses are always correct', 'Regulators reject vague theses', 'They contain too many numbers'], 'Without testable claims, you can’t learn from outcomes.'),
    q('N', 'reasoning', 'Why decide position size as part of the thesis?', 'It limits harm if the thesis fails', ['Size has no effect on losses', 'Larger sizes guarantee success', 'Brokers set size for every idea'], 'Planning size in advance keeps one mistake from being costly.')
  ]
},
{
  title: 'Bias and Checking Your Work', level: 'Applied', minutes: 5,
  objectives: ['Recognise common research biases.', 'Use base rates and pre-mortems.', 'Seek out disagreeing evidence.'],
  intro: 'The biggest risk in research is often the researcher. This lesson shows how biases creep in and the simple habits professionals use to check their own work.',
  sections: [
    {h: 'Biases in research', blocks: [
      {p: 'Once you like an idea, it is natural to notice evidence that supports it and skip evidence that does not; earlier units called this **confirmation bias**. **Anchoring** ties your view to the first number you saw, such as a past share price. **Overconfidence** makes forecasts too precise. **Narrative bias** lets a good story outweigh weak numbers. The **sunk cost** trap keeps you defending a view because of the hours already spent. These biases affect professionals too, which is why investment firms use review meetings and devil’s advocates. You cannot remove biases, but you can design your process to catch them before they cost money.'},
      {table: {head: ['Bias', 'How it shows up', 'Check'], rows: [['Confirmation', 'Reading only supportive news', 'Write the bear case'], ['Anchoring', 'Fixating on an old price', 'Start from fresh evidence'], ['Overconfidence', 'Very precise forecasts', 'Use ranges'], ['Narrative', 'Great story, weak numbers', 'Check the statements'], ['Sunk cost', 'Defending past work', 'Ask: would I buy it today?']]}}
    ]},
    {h: 'Habits that help', blocks: [
      {p: 'Three habits catch many mistakes. First, write the **bear case**: the strongest argument against your idea, as a sceptic would put it. Second, use **base rates**: before forecasting fast growth, ask how often companies of this size have actually achieved it. Third, run a **pre-mortem**: imagine it is three years later and the investment has failed, then list the most likely reasons. Adding these reasons to your risk list and triggers makes the thesis stronger. In a fictional base-rate check, only 6 of 60 similar companies grew sales 20% a year for five years, which is 10%, so a forecast that assumes it should be treated with caution. Practice by writing a bear case for a fictional idea you like.'},
      chk('Only 6 of 60 similar firms grew 20% a year for five years. What is the base rate?', '10%', ['6%', '20%', '90%'], ['That uses the count as a percentage.', 'That uses the growth rate instead.', 'That is the share that did not.'], 'Divide successes by the group: 6 ÷ 60 = 10% base rate for that growth.')
    ]}
  ],
  terms: [['Bear case', 'The strongest argument against an investment.'], ['Base rate', 'How often an outcome happens in a comparable group.'], ['Pre-mortem', 'Imagining a failure in advance to find its likely causes.']],
  recap: ['Biases affect everyone, including professionals.', 'Write the bear case and check base rates.', 'Run a pre-mortem before deciding.'],
  sources: [SRC.risk, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'In research, what is a bear case?', 'The strongest argument against an idea', ['The best possible outcome for the shares', 'A report on companies that sell bears', 'A forecast that prices will always rise'], 'Writing the bear case tests the idea against a sceptic.'),
    q('F', 'concept', 'What is a pre-mortem in investment research?', 'Imagining failure to find likely causes', ['Reviewing a company after it closes', 'Checking prices before markets open', 'Reading last year’s annual report'], 'Pre-mortems surface risks before money is committed.'),
    c('A', 'Of 80 similar start-up launches, 12 reached profit in three years. What is the base rate?', 'pctOf', [12, 80], 'pct1', [12, 85, 6.7], ok => `Divide successes by the group: 12 ÷ 80 = ${ok}.`),
    c('A', 'You list 10 news items; 8 support your idea and 2 oppose it. What share opposes it?', 'pctOf', [2, 10], 'pct1', [80, 2, 25], ok => `Divide opposing items by the total: 2 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'You keep a losing idea because you spent weeks researching it. Which bias is this?', 'Sunk cost', ['Base-rate thinking about the idea', 'A careful and objective pre-mortem', 'Writing a thorough bear case'], 'Past effort shouldn’t decide whether to keep holding.'),
    q('A', 'scenario', 'You judge a share cheap because it once traded much higher. Which bias may be at work?', 'Anchoring', ['Base-rate checking against peers', 'A sound valuation based on cash flow', 'Writing a careful bear case first'], 'An old price is not evidence of today’s value.'),
    q('N', 'reasoning', 'Why do investment firms use devil’s advocates?', 'To catch biases in a team’s view', ['To guarantee every idea is approved', 'To make research take less time', 'Because regulators require arguments'], 'A designated sceptic challenges views before money is at risk.'),
    q('N', 'reasoning', 'Why ask “would I buy it today?” about a holding?', 'It cuts past effort out of the decision', ['It guarantees a profitable answer', 'It removes the need for research', 'It locks in the original thesis'], 'The question focuses on current evidence, not sunk costs.')
  ]
},
{
  title: 'Analyst Ratings and Conflicts', level: 'Applied', minutes: 5,
  objectives: ['Read analyst ratings and price targets.', 'Recognise conflicts of interest.', 'Use outside research critically.'],
  intro: 'Professional research reports and ratings are widely quoted. They can be useful inputs, but they come with limits and potential conflicts that every reader should understand.',
  sections: [
    {h: 'Ratings and targets', blocks: [
      {p: 'Analysts at brokerage firms publish reports with **ratings**, such as buy, hold or sell, and **price targets**, their estimate of where a share might trade in about a year. Reports can be valuable for their research on the industry and company, but the headline rating is the least useful part. Ratings have historically leaned toward buy, and price targets are often revised to follow the share price rather than lead it. Different analysts frequently disagree widely. When you read a report, focus on the reasoning and evidence: the assumptions behind the forecast, the risks discussed, and whether those assumptions look realistic compared with the company’s record and the filings you have read yourself.'},
      {table: {head: ['Part of a report', 'Usefulness', 'Caution'], rows: [['Industry analysis', 'Often high', 'Check the sources'], ['Financial model', 'Useful for assumptions', 'Small changes swing results'], ['Rating', 'Low on its own', 'Leans toward buy'], ['Price target', 'Low on its own', 'Often follows the price']]}}
    ]},
    {h: 'Conflicts of interest', blocks: [
      {p: 'A **conflict of interest** arises when the person giving research benefits from a particular conclusion. A brokerage may earn fees from a company it covers, such as for helping it sell shares, which can create pressure for favourable ratings. Rules require research reports to disclose such conflicts, so read the disclosures section. Paid promotions, newsletters with undisclosed payments and influencers who own the shares they praise are further examples. In a fictional example, 18 of 20 analysts rate a share a buy, or 90%, which tells you little on its own about future returns. Treat outside research as one input to your own process, never as a substitute for it. Practice by reading a fictional report’s disclosures section first.'},
      chk('18 of 20 analysts rate a share a buy. What share of analysts is that?', '90%', ['18%', '10%', '111%'], ['That uses the count as a percentage.', 'That is the share not rating it a buy.', 'That divides 20 by 18 instead.'], 'Divide buy ratings by the total: 18 ÷ 20 = 90% of analysts rate it a buy.')
    ]}
  ],
  terms: [['Analyst rating', 'A research firm’s buy, hold or sell view.'], ['Price target', 'An analyst’s estimate of a future share price.'], ['Conflict of interest', 'A benefit that could bias someone’s advice.']],
  recap: ['Read the reasoning, not just the rating.', 'Ratings lean toward buy.', 'Check disclosures for conflicts.'],
  sources: [SRC.secRole, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is an analyst’s price target?', 'An estimate of a future share price', ['A guaranteed price for next year', 'The price the company must pay', 'The lowest price allowed by rules'], 'Targets are estimates, often for about a year ahead.'),
    q('F', 'concept', 'Which part of an analyst report is usually least useful alone?', 'The headline rating', ['The industry analysis section', 'The assumptions behind the model', 'The discussion of key risks'], 'Ratings lean toward buy; the reasoning is more informative.'),
    c('A', 'A share trades at $40 and the price target is $46. What gain does the target imply?', 'pctChange', [40, 46], 'pct1', [6, 46, 13], ok => `Divide the gap by the price: 6 ÷ 40 = ${ok}.`),
    c('A', 'Price targets from five analysts are $30, $34, $38, $42 and $56. What is the average?', 'sum', [8, 32], 'usd', [38, 56, 26], ok => `Add them and divide by five: 200 ÷ 5 = ${ok}.`),
    q('A', 'scenario', 'A broker that helped a company sell shares rates it a strong buy. What fits?', 'Note the possible conflict', ['Treat the rating as fully independent', 'Assume conflicts can’t exist in research', 'Buy at once since the broker knows best'], 'Fees from the company can create pressure for favourable views.'),
    q('A', 'scenario', 'An influencer praises a share without saying they own it. What is the concern?', 'An undisclosed conflict of interest', ['Influencers are always independent', 'Owning shares makes advice more accurate', 'No concern, since praise is free'], 'Owners benefit if others buy, which can bias their views.'),
    q('N', 'reasoning', 'Why do price targets often follow share prices?', 'Analysts revise after prices move', ['Targets are set by the stock exchange', 'Prices are set to match targets', 'Targets never change once published'], 'Targets frequently adjust to recent moves rather than predicting them.'),
    q('N', 'reasoning', 'Why read the reasoning in a report rather than the rating?', 'Assumptions can be checked against facts', ['Ratings are always more accurate', 'Reasoning is never included in reports', 'Ratings are hidden from readers'], 'You can test assumptions against filings and the company’s record.')
  ]
},
{
  title: 'A Fictional Research Report', level: 'Applied', minutes: 6,
  objectives: ['Combine the unit into one report.', 'Present evidence, thesis and risks clearly.', 'Separate facts from judgement.'],
  intro: 'This lesson brings the research process together into a one-page report on a fictional company. Writing reports like this is the best way to practise thinking as a professional analyst.',
  sections: [
    {h: 'Structure of the report', blocks: [
      {p: 'A one-page research report has six parts. **Summary**: the question and your view in two sentences. **Business**: how the company makes money and its concentration risks. **Numbers**: several years of revenue growth, margins, free cash flow and debt. **Valuation**: two or three ratios compared with peers and history. **Thesis and risks**: key drivers, the bear case and base rates. **Triggers and actions**: what would make you review, and what you would do. Label each statement as fact, from filings, or judgement, your opinion. Cite the filing and page for key facts. This structure keeps the report honest and makes it easy to review when new results arrive.'},
      {table: {head: ['Section', 'Fictional example: BrightCart'], rows: [['Summary', 'Can subscriptions keep growing profitably? Cautiously yes.'], ['Business', 'Grocery subscriptions; top city 35% of revenue'], ['Numbers', 'Revenue +12% a year; margin 9%; FCF positive'], ['Valuation', 'FCF yield 4% vs peers 5%'], ['Risks', 'Rival price cuts; one-city concentration'], ['Triggers', 'Growth < 5% for two quarters; margin < 8%']]}}
    ]},
    {h: 'Facts, judgement and humility', blocks: [
      {p: 'The most useful reports separate what is known from what is guessed. “Revenue grew 12% last year (10-K)” is a fact; “growth should continue” is a judgement, and should come with reasons and a range. State your confidence honestly, and include what you do not know. Even excellent research produces wrong calls, so position size and diversification still matter. In TradeQuest, practice companies are fictional and prices are simulated, so treat your report as training in method, not a prediction. In a fictional example, BrightCart’s largest city brings $70 million of $200 million revenue, or 35%. Practice by writing a one-page report on a TradeQuest practice company using this structure, then scheduling a review date.'},
      chk('BrightCart’s largest city brings $70 million of $200 million revenue. What share is that?', '35%', ['70%', '65%', '28.6%'], ['That uses the dollar figure as a percentage.', 'That is the share from all other cities.', 'That divides 200 by 70, then misreads it.'], 'Divide the city’s revenue by the total: 70 ÷ 200 = 35% from one city.')
    ]}
  ],
  terms: [['Research report', 'A structured write-up of evidence, thesis and risks.'], ['Fact vs judgement', 'What filings show vs what you believe.'], ['Citation', 'A note of where a fact came from.']],
  recap: ['Use a six-part, one-page structure.', 'Label facts and judgements, and cite sources.', 'Stay humble: size positions modestly.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which statement in a research report is a fact?', '“Revenue grew 12% last year (10-K)”', ['“Growth should continue for years”', '“The shares look like a bargain”', '“Management seems very capable”'], 'Facts come from filings and can be checked.'),
    q('F', 'concept', 'Why cite the filing for key facts in a report?', 'So readers can check them', ['To make the report look longer', 'Because citations raise share prices', 'To hide where the facts came from'], 'Citations let anyone verify the evidence.'),
    c('A', 'Revenue grew from $160 million to $200 million. What is the growth rate?', 'pctChange', [160, 200], 'pct1', [40, 20, 125], ok => `Divide the change by the start: 40 ÷ 160 = ${ok}.`),
    c('A', 'Operating profit is $18 million on $200 million revenue. What is the margin?', 'pctOf', [18, 200], 'pct1', [18, 11.1, 0.9], ok => `Divide operating profit by revenue: 18 ÷ 200 = ${ok}.`),
    q('A', 'scenario', 'Your report says “growth will continue” with no reasons. What should you add?', 'Reasons and a range for the judgement', ['A stronger adjective such as “surely”', 'A higher price target to stand out', 'Nothing, since judgement needs no support'], 'Judgements should come with evidence and honest uncertainty.'),
    q('A', 'scenario', 'Your research is thorough and you feel very sure. How big should the position be?', 'Still modest, since research can be wrong', ['As large as possible given the confidence', 'Your whole portfolio in this one share', 'Bigger than your largest index fund'], 'Even good research is often wrong, so sizing still matters.'),
    q('N', 'reasoning', 'Why label facts and judgements separately?', 'It shows which parts can be checked', ['Judgements are banned from reports', 'Facts are always less important', 'It makes reports harder to read'], 'Readers can verify facts and weigh judgements on their reasons.'),
    q('N', 'reasoning', 'Why is a TradeQuest research report training, not prediction?', 'Practice companies and prices are fictional', ['TradeQuest prices copy real markets', 'Reports are graded on future returns', 'Fictional firms file real 10-Ks'], 'Simulated markets teach method without forecasting real outcomes.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Why start research with primary sources?', 'They are the company’s own required filings', ['They are always shorter to read', 'They contain share price forecasts', 'They are written by independent bloggers'], 'Filings are original, required documents rather than opinions.'),
  x(1, 'N', 'reasoning', 'Why does a written research process help investors?', 'It turns mistakes into lessons', ['It guarantees profitable picks', 'It removes all investment risk', 'It replaces the need for diversification'], 'A record of process and views makes learning possible.'),
  xc(2, 'A', 'A 10-K lists 40 risk factors, up from 32 last year. What is the percentage increase?', 'pctChange', [32, 40], 'pct1', [8, 20, 40], ok => `Divide the change by the start: 8 ÷ 32 = ${ok}.`),
  x(2, 'F', 'concept', 'Which filing contains a company’s audited yearly financial statements?', 'Form 10-K', ['Form 8-K for each event', 'Form 10-Q each quarter', 'A press release on results day'], 'The annual 10-K includes audited statements.'),
  x(3, 'F', 'concept', 'What should you be able to do before judging a company’s price?', 'Explain how it makes money', ['Name every board member', 'Recite last week’s share prices', 'List all its office addresses'], 'Understanding the business comes before valuation.'),
  xc(3, 'A', 'One customer brings $56 million of $160 million revenue. What share is that?', 'pctOf', [56, 160], 'pct1', [56, 65, 285.7], ok => `Divide that customer’s revenue by the total: 56 ÷ 160 = ${ok}.`),
  xc(4, 'A', 'Operating cash flow is $120 million and capital spending $45 million. What is free cash flow?', 'diff', [120, 45], 'num1', [165, 45, 120], ok => `Subtract capital spending: 120 − 45 = ${ok} million.`),
  x(4, 'N', 'reasoning', 'Why worry when profits rise but operating cash flow falls?', 'Profit may not be turning into cash', ['Cash flow never matters to investors', 'Rising profits always mean more cash', 'Cash flow is not reported by firms'], 'A widening gap can signal slow payments or rising inventory.'),
  x(5, 'F', 'concept', 'What does a valuation ask about a share price?', 'What expectations it already reflects', ['Whether the logo is well known', 'How many people own the shares', 'Which exchange the shares trade on'], 'Valuation compares the price with reasonable expectations.'),
  xc(5, 'A', 'Free cash flow is $45 million and market value $900 million. What is the FCF yield?', 'pctOf', [45, 900], 'pct1', [20, 45, 0.5], ok => `Divide free cash flow by market value: 45 ÷ 900 = ${ok}.`),
  x(6, 'A', 'scenario', 'A firm claims a strong moat but its margins trail peers. What fits?', 'Doubt the claim until numbers support it', ['Accept the claim from management', 'Ignore margins entirely', 'Assume peers report wrongly'], 'Real advantages usually show in margins and returns.'),
  xc(6, 'A', 'An executive earns $5 million; $1 million is tied to long-term targets. What share is that?', 'pctOf', [1, 5], 'pct1', [80, 5, 50], ok => `Divide target-linked pay by total pay: 1 ÷ 5 = ${ok}.`),
  xc(7, 'A', 'A thesis expects 6% growth from $300 million revenue. What revenue is expected next year?', 'product', [300, 1.06], 'num1', [306, 360, 294], ok => `Grow last year’s revenue by 6%: 300 × 1.06 = ${ok} million expected.`),
  x(7, 'N', 'reasoning', 'Why set a thesis’s review triggers before buying?', 'It prevents excuses after the fact', ['Triggers guarantee profits', 'They are required by every broker', 'They stop prices from falling'], 'Deciding in advance keeps judgement honest when news arrives.'),
  x(8, 'F', 'concept', 'What is a base rate in research?', 'How often an outcome occurs in similar cases', ['The interest rate set by the Fed', 'The lowest share price this year', 'A fee charged by research firms'], 'Base rates ground forecasts in what has actually happened.'),
  xc(8, 'A', 'Of 50 similar firms, 5 doubled sales in three years. What is the base rate?', 'pctOf', [5, 50], 'pct1', [5, 90, 50], ok => `Divide successes by the group: 5 ÷ 50 = ${ok}.`),
  x(9, 'F', 'concept', 'Where in an analyst report are conflicts of interest shown?', 'In the disclosures section', ['On the front-page rating only', 'In the share price chart', 'They are never disclosed'], 'Rules require research reports to disclose conflicts.'),
  xc(9, 'A', 'A share trades at $50 and the target is $44. What change does the target imply?', 'pctChange', [50, 44], 'pct1', [-6, 12, -13.6], ok => `Divide the gap by the price: −6 ÷ 50 = ${ok}.`),
  xc(10, 'A', 'Revenue grew from $250 million to $280 million. What is the growth rate?', 'pctChange', [250, 280], 'pct1', [30, 10.7, 112], ok => `Divide the change by the start: 30 ÷ 250 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why keep a single-company position modest even after good research?', 'Even good research is often wrong', ['Good research removes all risk', 'Larger positions lower risk', 'Brokers require small positions'], 'Sizing protects against the errors research cannot rule out.')
];

module.exports = {unit: 78, tier: 'compact', status: 'complete', title: 'Professional Investment Research', lessons, exam, sources: SRC};
