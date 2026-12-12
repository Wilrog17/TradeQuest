/* Unit 29: Management, Leadership, and Corporate Governance (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - Shareholders elect the board of directors, usually voting by proxy; companies send proxy materials before the
     shareholder meeting (Investor.gov, Shareholder Voting).
   - The SEC requires public companies to disclose meaningful financial and other information, and oversees insiders'
     reporting; it does not judge the merits of an investment (Investor.gov, The Role of the SEC; SEC, What We Do).
   - The 10-K describes the business, risks and management's discussion and includes audited statements
     (Investor.gov, How to Read a 10-K).
   General governance practice (board committees, independent directors, advisory say-on-pay votes, insider trade
   reports, related-party disclosures, dual-class shares) is described in plain terms without exact deadlines or
   listing-rule citations. All people and companies are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('voting', 'secRole', 'secMission', 'read10k');

const lessons = [
{
  title: 'Who Runs a Company', level: 'Foundational', minutes: 6,
  objectives: ['Name the three main groups in a company.', 'Explain what each group does.', 'Describe how they hold each other to account.'],
  intro: 'When you buy a share, you become a part-owner, but you do not run the business. Understanding who does, and who watches them, helps you judge whether your money is in good hands.',
  sections: [
    {h: 'Owners, board and managers', blocks: [
      {p: 'A public company has three main groups. **Shareholders** own it. The **board of directors** is elected by shareholders to oversee the company on their behalf. **Management**, led by the **chief executive officer (CEO)**, runs the business day to day.'},
      {p: 'The board hires, pays and, if needed, replaces the CEO. It approves big decisions such as large purchases, the dividend and the overall plan. Managers make the everyday choices: what to sell, whom to hire, how to compete.'},
      {table: {head: ['Group', 'Main job', 'Answers to'], rows: [['Shareholders', 'Own the company, elect the board', 'Themselves'], ['Board of directors', 'Oversee management, approve big decisions', 'Shareholders'], ['Management (CEO and team)', 'Run the business day to day', 'The board']]}}
    ]},
    {h: 'Why the structure matters', blocks: [
      {p: 'Owners and managers can want different things. A manager might prefer a bigger salary or an exciting but risky purchase. Owners want long-term value. This gap is sometimes called the **agent problem**: managers act as agents for owners but may not always act in their interest.'},
      {p: '**Corporate governance** is the set of rules and practices that keeps managers working for owners. Good governance does not guarantee success, but weak governance makes costly mistakes more likely.'},
      chk('Who hires and can replace the CEO?', 'The board of directors', ['Individual shareholders', 'The company’s suppliers', 'The CEO alone'], ['Shareholders elect the board, which then hires the CEO.', 'Suppliers have no say in who leads the company.', 'The CEO answers to the board, not to themselves.'], 'The board oversees management, including hiring and firing the CEO.')
    ]}
  ],
  terms: [['Board of directors', 'People elected by shareholders to oversee the company.'], ['Chief executive officer (CEO)', 'The top manager who runs the company.'], ['Corporate governance', 'Rules and practices that keep managers working for owners.']],
  recap: ['Shareholders elect the board; the board oversees managers.', 'Managers run the business day to day.', 'Governance helps keep managers working for owners.'],
  sources: [SRC.voting],
  quiz: [
    q('F', 'concept', 'Who elects the board of directors?', 'Shareholders', ['The CEO and top team', 'Customers', 'Suppliers'], 'Shareholders vote to elect directors who represent them.'),
    q('F', 'concept', 'What is corporate governance?', 'Rules keeping managers accountable', ['A tax charged on company profits each year', 'A sales strategy', 'A type of loan'], 'Governance covers how a company is directed and held to account.'),
    c('A', 'A board has 12 directors, and 9 are independent. What share is independent?', 'pctOf', [9, 12], 'pct1', [9, 133.3, 25], ok => `Divide independent directors by the total: 9 ÷ 12 = ${ok}.`),
    c('A', 'You own 2,000 of a firm’s 4,000,000 shares. What share of the votes do you hold?', 'pctOf', [2000, 4000000], 'pct3', [0.5, 2, 0.005], ok => `Divide your shares by all shares: 2,000 ÷ 4,000,000 = ${ok}.`),
    q('A', 'scenario', 'A CEO wants to buy a rival for a huge sum. Who must usually approve it?', 'The board', ['One customer', 'The newest employee', 'A supplier'], 'Big decisions like major purchases need board approval.'),
    q('A', 'scenario', 'A manager pushes for a flashy deal that mainly raises their own status. What is that an example of?', 'The agent problem', ['Good governance at work', 'A dividend', 'A stock split'], 'Managers may act in their own interest rather than the owners’.'),
    q('N', 'reasoning', 'Why do owners need a board between them and managers?', 'Owners can’t watch daily', ['Boards run the stores each day', 'Managers own the firm', 'Laws ban owners'], 'Thousands of owners rely on the board to oversee managers for them.'),
    q('N', 'reasoning', 'Does strong governance guarantee good returns?', 'No, but it lowers some risks', ['Yes, it always guarantees them', 'Only for banks', 'Only in good years'], 'Good oversight reduces costly mistakes but can’t remove business risk.')
  ]
},
{
  title: 'The Board and Independence', level: 'Foundational', minutes: 6,
  objectives: ['Explain what an independent director is.', 'Say why independence matters.', 'Spot signs of a weak board.'],
  intro: 'A board is only useful if it is willing to question management. Directors with close ties to the CEO may find that hard. That is why investors pay attention to who sits on the board.',
  sections: [
    {h: 'Independent and inside directors', blocks: [
      {p: 'An **inside director** works for the company, such as the CEO. An **independent director** has no job at the company and no close business or family ties to it. Independent directors are better placed to challenge managers, because their own pay and position do not depend on keeping them happy.'},
      {p: 'Major U.S. stock exchanges generally require most directors of listed companies to be independent. Some boards also split the jobs of **chair** (who leads the board) and CEO, so the person running the company is not also leading the group that oversees them.'},
      {table: {head: ['Director', 'Works at the firm?', 'Close ties to it?', 'Independent?'], rows: [['The chief financial officer', 'Yes', 'Yes', 'No'], ['The chair’s daughter', 'No', 'Family tie', 'No'], ['A partner at the firm’s law office', 'No', 'Business tie', 'No'], ['A former professor with no links', 'No', 'No', 'Yes']]}}
    ]},
    {h: 'What a strong board looks like', blocks: [
      {p: 'Signs of a strong board include a clear majority of independent directors, a range of relevant skills such as finance and the company’s industry, regular attendance, and a willingness to replace leaders who fail.'},
      {p: 'Warning signs include directors who have served for decades with no fresh faces, directors with business deals with the company, very poor meeting attendance, or a board that keeps approving large pay rises while results fall. You can find directors’ backgrounds in the materials companies send before the yearly shareholder meeting.'},
      chk('Which director is most likely independent?', 'A retired banker with no ties', ['The CEO’s brother', 'The company’s top lawyer', 'A major supplier’s owner'], ['A close family tie to the CEO is not independent.', 'An employee is an inside director.', 'A business relationship can create a conflict.'], 'Someone with no job, family or business ties can judge managers freely.')
    ]}
  ],
  terms: [['Independent director', 'A director with no job or close ties at the company.'], ['Inside director', 'A director who also works at the company.'], ['Board chair', 'The person who leads the board.']],
  recap: ['Independent directors can challenge managers more freely.', 'Most directors at listed firms are generally independent.', 'Watch for stale, conflicted or passive boards.'],
  sources: [SRC.voting, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is an inside director?', 'A director who works there', ['A director with no ties to the firm', 'A shareholder', 'An auditor'], 'Inside directors are also employees, such as the CEO.'),
    q('F', 'concept', 'What does the board chair do?', 'Leads the board', ['Runs the factory', 'Audits the books', 'Sets tax rates'], 'The chair runs board meetings and leads its work.'),
    c('A', 'A board has 10 members; 3 work for the company. What share is independent, if the rest are?', 'pctOf', [7, 10], 'pct1', [30, 3, 10], ok => `Seven of ten are independent: 7 ÷ 10 = ${ok}.`),
    c('A', 'Four of a board’s 11 directors have served over 20 years. What share is that?', 'pctOf', [4, 11], 'pct1', [40, 7, 27.5], ok => `Divide long-serving directors by the total: 4 ÷ 11 = ${ok}.`),
    q('A', 'scenario', 'The CEO is also the board chair. What concern might investors raise?', 'Less independent oversight', ['Lower taxes for the company each year', 'Higher sales', 'More dividends'], 'One person leading both roles can weaken the board’s check on managers.'),
    q('A', 'scenario', 'A director’s firm sells $20M a year of supplies to the company. Is that director independent?', 'Probably not', ['Yes, clearly', 'Only on weekends', 'Only if unpaid'], 'A large business relationship can create a conflict of interest.'),
    q('N', 'reasoning', 'Why does director independence matter to shareholders?', 'They can challenge managers', ['They run the daily operations', 'They set the share price', 'They pay all taxes'], 'Directors without ties can push back when managers go wrong.'),
    q('N', 'reasoning', 'Why can a board with no new members in decades be a concern?', 'It may stop questioning', ['Such a board is not legal', 'It has no directors', 'It pays no dividend'], 'Long-settled boards can grow too comfortable with management.')
  ]
},
{
  title: 'Board Committees', level: 'Foundational', minutes: 6,
  objectives: ['Name the main board committees.', 'Explain what each committee does.', 'Know why the audit committee matters to investors.'],
  intro: 'A board does much of its detailed work through small committees. Three are found at almost every public company, and each one protects shareholders in a different way.',
  sections: [
    {h: 'Three key committees', blocks: [
      {p: 'The **audit committee** oversees the company’s financial reporting and works with the outside auditor that checks the yearly accounts. The **compensation committee** sets pay for the CEO and other top managers. The **nominating** or **governance committee** finds and proposes new directors and reviews how the board works.'},
      {table: {head: ['Committee', 'Main job', 'Why it matters to you'], rows: [['Audit', 'Oversees the accounts and the auditor', 'Trustworthy numbers'], ['Compensation', 'Sets top managers’ pay', 'Pay that rewards owners’ goals'], ['Nominating/governance', 'Chooses new directors', 'A capable, independent board']]}}
    ]},
    {h: 'The audit committee in focus', blocks: [
      {p: 'Every number you read in the financial statements passes through the audit committee’s oversight. Its members are independent directors, and at least one usually has a strong finance background.'},
      {p: 'Warning signs include changing auditors often, especially after a disagreement, or a late annual report. Companies disclose a change of auditor, and the reasons can be telling. If you cannot trust the numbers, ratios and trends built on them mean very little. That is why many careful investors read the auditor’s opinion and any note about a change of auditor before looking at a single ratio.'},
      chk('Which committee works with the outside auditor?', 'Audit', ['Compensation', 'Nominating', 'Marketing'], ['The compensation committee sets executive pay.', 'The nominating committee finds new directors.', 'Marketing is not a board committee.'], 'The audit committee oversees reporting and the outside auditor.')
    ]}
  ],
  terms: [['Audit committee', 'Board committee that oversees financial reporting and the auditor.'], ['Compensation committee', 'Board committee that sets top managers’ pay.'], ['Outside auditor', 'An independent firm that checks the yearly accounts.']],
  recap: ['Audit, compensation and nominating committees are standard.', 'The audit committee protects the reliability of the numbers.', 'Frequent auditor changes deserve a closer look.'],
  sources: [SRC.read10k, SRC.secRole],
  quiz: [
    q('F', 'concept', 'What does the compensation committee set?', 'Top managers’ pay', ['Prices for the products', 'Tax rates', 'Interest rates'], 'It decides pay for the CEO and other senior leaders.'),
    q('F', 'concept', 'What does the nominating committee do?', 'Finds new directors', ['Checks the accounts', 'Sells products', 'Repays debt'], 'It proposes candidates for the board and reviews its work.'),
    c('A', 'The audit committee has 4 members; all are independent. What share is independent?', 'pctOf', [4, 4], 'pct1', [75, 25, 400], ok => `Divide independent members by all members: 4 ÷ 4 = ${ok}.`),
    c('A', 'A firm changed auditors 3 times in 6 years. On average, how many years per auditor?', 'ratio', [6, 3], 'num1', [3, 18, 0.5], ok => `Divide years by auditors: 6 ÷ 3 = ${ok} years each.`),
    q('A', 'scenario', 'A company drops its auditor right after a disagreement. What should Hana do?', 'Read the disclosure closely', ['Ignore it, auditor changes are routine', 'Buy more at once', 'Assume fraud'], 'An auditor change after a dispute is a reason to read the details.'),
    q('A', 'scenario', 'A firm files its annual report very late. What might that signal?', 'Possible reporting problems', ['Sales that are booming this year', 'Lower taxes', 'A new logo'], 'Late filings can mean trouble closing the books or with the audit.'),
    q('N', 'reasoning', 'Why does the audit committee matter so much to investors?', 'Analysis needs reliable numbers', ['It sets the share price each day', 'It sells products', 'It pays dividends'], 'Every ratio and trend depends on trustworthy financial statements.'),
    q('N', 'reasoning', 'Why are frequent auditor changes a warning sign?', 'They may hide disputes', ['Auditors work for free', 'They raise sales', 'They are required'], 'Changing auditors often can mean the company dislikes their findings.')
  ]
},
{
  title: 'Executive Pay and Incentives', level: 'Applied', minutes: 7,
  objectives: ['Name the main parts of executive pay.', 'Explain how pay can line up with owners’ goals.', 'Spot pay that rewards the wrong things.'],
  intro: 'How top managers are paid shapes what they focus on. Pay tied to long-term results can push leaders to build lasting value. Pay tied to the wrong measures can push them to chase short-term numbers.',
  sections: [
    {h: 'The parts of a pay package', blocks: [
      {p: 'A CEO’s pay usually has several parts. A **base salary** is paid regardless of results. A yearly **cash bonus** depends on hitting targets, such as profit or sales. **Stock awards** and **stock options** give shares, or the right to buy shares, often over several years.'},
      {table: {head: ['Pay part (fictional)', 'Amount', 'Depends on results?'], rows: [['Base salary', '$1.0M', 'No'], ['Cash bonus', '$2.0M', 'Yes, this year'], ['Stock awards', '$7.0M', 'Yes, over 3–4 years'], ['Total', '$10.0M', '']]}}
    ]},
    {h: 'Good and bad incentives', blocks: [
      {p: 'Pay lines up with owners when a large part depends on long-term results that matter, such as return on capital, cash flow or total shareholder return over several years. Leaders then gain when owners gain.'},
      {p: 'Pay can mislead when it rewards size rather than value, such as revenue growth bought with expensive purchases, or when targets are lowered after a bad year so bonuses still pay out. Each year, companies publish their top executives’ pay in the materials sent before the shareholder meeting, and in many cases shareholders get an advisory vote on it.'},
      chk('In the table, what share of the CEO’s pay depends on results?', '90%', ['10%', '70%', '20%'], ['10% is the fixed base salary share.', '70% counts only the stock awards.', '20% counts only the cash bonus.'], 'Bonus plus stock is $9M of $10M, or 90%.')
    ]}
  ],
  terms: [['Base salary', 'Fixed pay that does not depend on results.'], ['Stock award', 'Shares given to an executive, often over several years.'], ['Pay for performance', 'Pay that rises and falls with results.']],
  recap: ['Pay has salary, bonus and stock parts.', 'Long-term, results-based pay lines up with owners.', 'Watch for pay that rewards size or moving targets.'],
  sources: [SRC.voting, SRC.secRole],
  quiz: [
    q('F', 'concept', 'Which part of pay does not depend on results?', 'Base salary', ['Cash bonus', 'Stock awards', 'Stock options'], 'Salary is fixed; the other parts depend on targets or the share price.'),
    q('F', 'concept', 'Why are stock awards often spread over several years?', 'To reward long-term results', ['To lower the firm’s tax bill each year', 'To hide pay', 'To raise prices'], 'Spreading awards ties pay to how the company does over time.'),
    c('A', 'Salary is $1.0M, bonus $2.0M and stock awards $7.0M. What is total pay in millions?', 'sum', [1, 2, 7], 'num1', [9, 3, 8], ok => `Add the parts: 1 + 2 + 7 = ${ok} million.`),
    c('A', 'Total pay is $10 million, of which $9 million depends on results. What share is that?', 'pctOf', [9, 10], 'pct1', [10, 1.1, 19], ok => `Divide results-based pay by total pay: 9 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'A bonus is paid for revenue growth, and the CEO buys costly rivals. What risk is this?', 'Paying for size, not value', ['No risk at all, growth is good', 'Lower taxes', 'A stock split'], 'Buying revenue can raise pay while hurting owners’ returns.'),
    q('A', 'scenario', 'Bonus targets were lowered after a bad year so bonuses still paid. What does that suggest?', 'Weak pay discipline', ['Strong governance by the board', 'Higher profits', 'Lower debt'], 'Moving the goalposts breaks the link between pay and results.'),
    q('N', 'reasoning', 'Why can pay tied to a single yearly profit target cause problems?', 'It can encourage short-termism', ['It is not allowed under the law', 'It always helps', 'It lowers sales'], 'Managers might cut useful long-term spending to hit this year’s number.'),
    q('N', 'reasoning', 'Why do owners like pay linked to multi-year returns?', 'Leaders gain when owners gain', ['It costs the company nothing at all', 'It removes risk', 'It ends audits'], 'Shared long-term goals line up managers’ interests with owners’.')
  ]
},
{
  title: 'Reading the Proxy Statement', level: 'Applied', minutes: 7,
  objectives: ['Explain what a proxy statement contains.', 'Find pay, director and vote details in it.', 'Use it to judge governance.'],
  intro: 'Before each yearly meeting, companies send shareholders a document packed with useful details about the board, executive pay and the decisions up for a vote. Few investors read it, but it can tell you a lot.',
  sections: [
    {h: 'What is inside', blocks: [
      {p: 'The **proxy statement** is the document sent before the shareholder meeting so owners can vote, in person or by proxy. It usually includes the directors standing for election and their backgrounds, the board’s committees, a detailed table of top executives’ pay, any shareholder proposals, and deals between the company and its insiders.'},
      {table: {head: ['Section', 'What to look for'], rows: [['Director biographies', 'Skills, independence, time on the board'], ['Executive pay tables', 'How much depends on long-term results'], ['Shareholder proposals', 'What other owners are asking for'], ['Related-party transactions', 'Deals between the company and insiders']]}}
    ]},
    {h: 'Using it well', blocks: [
      {p: 'You do not need to read every page. Start with the pay summary: is most pay tied to long-term results? Then scan the directors: are most independent and experienced? Finally, look at related-party deals and shareholder proposals for anything surprising.'},
      {p: 'Voting is part of ownership. Even with a small stake, you can vote on directors and other items. Many investors simply follow the board’s recommendations, but reading the proxy first lets you make your own choice.'},
      chk('Where would you find the CEO’s detailed pay?', 'The proxy statement', ['The cash flow statement', 'The company logo', 'A product ad'], ['The cash flow statement shows cash, not individual pay.', 'A logo carries no financial information.', 'Ads describe products, not pay.'], 'The proxy statement includes detailed pay tables for top executives.')
    ]}
  ],
  terms: [['Proxy statement', 'The document sent before a shareholder meeting to support voting.'], ['Shareholder proposal', 'An item put forward by shareholders for a vote.'], ['Related-party transaction', 'A deal between the company and its insiders or their families.']],
  recap: ['The proxy covers directors, pay, proposals and insider deals.', 'Start with pay, then directors, then insider deals.', 'Reading it helps you vote as an informed owner.'],
  sources: [SRC.voting, SRC.read10k],
  quiz: [
    q('F', 'concept', 'When do shareholders receive the proxy statement?', 'Before the yearly meeting', ['After a stock split is announced', 'With each paycheck', 'Only at listing'], 'It arrives ahead of the meeting so owners can vote.'),
    q('F', 'concept', 'What is a related-party transaction?', 'A deal with insiders', ['A sale to unrelated customers', 'A tax payment', 'A bank deposit'], 'It is a deal between the company and its insiders or their families.'),
    c('A', 'Of $12 million in CEO pay, $3 million is salary. What share is fixed?', 'pctOf', [3, 12], 'pct1', [75, 4, 36], ok => `Divide salary by total pay: 3 ÷ 12 = ${ok}.`),
    c('A', 'A proposal won 46 million of 80 million votes cast. What share is that?', 'pctOf', [46, 80], 'pct1', [42.5, 34, 174], ok => `Divide votes for by votes cast: 46 ÷ 80 = ${ok}.`),
    q('A', 'scenario', 'The company rents offices from the CEO’s family. Where would this show?', 'Related-party transactions', ['Revenue', 'Inventory', 'Product reviews on its website'], 'Deals with insiders’ families are disclosed as related-party transactions.'),
    q('A', 'scenario', 'Many shareholders back a proposal for an independent chair. What does that show?', 'Owner concern about oversight', ['Record sales during the last year', 'Lower taxes', 'A new product'], 'Proposals reveal what other owners want changed.'),
    q('N', 'reasoning', 'Why start with the pay summary?', 'Pay shows what leaders chase', ['It is the shortest part of the proxy', 'It sets the share price', 'It lists products'], 'Incentives shape decisions, so pay reveals priorities.'),
    q('N', 'reasoning', 'Why can related-party deals worry investors?', 'Insiders may benefit unfairly', ['They are always against the law', 'They raise sales', 'They cut taxes'], 'Deals with insiders may not be on fair terms for owners.')
  ]
},
{
  title: 'Insider Buying and Selling', level: 'Applied', minutes: 6,
  objectives: ['Explain what insider trades are.', 'Read insider buying and selling sensibly.', 'Know that insider trades are publicly reported.'],
  intro: 'Directors and top managers often own shares in their own company, and they sometimes buy or sell. These trades are reported publicly, and investors watch them for clues, but they need careful reading.',
  sections: [
    {h: 'Reported trades', blocks: [
      {p: 'An **insider**, for this purpose, is a director, a top officer, or a very large shareholder. Insiders may legally buy and sell their company’s shares, but they must report those trades to the SEC, and the reports are public. Trading on important information the public does not have, called **illegal insider trading**, is against the law.'},
      {p: 'Because the reports are public, anyone can see when a CEO buys or sells. Websites and the SEC’s own database show them.'}
    ]},
    {h: 'Reading the signals', blocks: [
      {p: 'Insider **buying** can be a meaningful sign. People usually buy with their own money only when they expect the shares to do well. Several insiders buying at once is a stronger signal than one.'},
      {p: 'Insider **selling** is harder to read. Managers sell for many ordinary reasons: paying taxes on stock awards, buying a house, or spreading their savings. Many sell on a pre-set schedule. Heavy selling by many insiders at once, especially just before bad news, deserves more attention.'},
      {table: {head: ['Insider trade', 'How to read it'], rows: [['Several insiders buy with their own money', 'A stronger positive sign'], ['One insider buys', 'A weaker positive sign'], ['A sale to pay tax on a stock award', 'Routine; usually not worrying'], ['Sales on a pre-set schedule', 'Planned in advance; less telling'], ['Heavy selling by many just before bad news', 'Deserves more attention']]}},
      chk('A CEO sells 5% of her shares to pay tax on a stock award. How worrying is this?', 'Not very', ['Extremely', 'It proves fraud', 'It means bankruptcy'], ['Selling to pay tax on awards is routine.', 'A small, explained sale is not evidence of fraud.', 'One sale says nothing about bankruptcy.'], 'Insiders sell for ordinary reasons; a small, explained sale is common.')
    ]}
  ],
  terms: [['Insider', 'A director, top officer or very large shareholder.'], ['Illegal insider trading', 'Trading on important information the public doesn’t have.'], ['Pre-set trading plan', 'A schedule set in advance for an insider’s sales.']],
  recap: ['Insider trades are reported publicly.', 'Buying, especially by several insiders, can be a good sign.', 'Selling has many ordinary reasons; watch for heavy, clustered sales.'],
  sources: [SRC.secRole, SRC.secMission],
  quiz: [
    q('F', 'concept', 'Who counts as an insider here?', 'Directors and top officers', ['Any customer of the firm', 'Any employee at all', 'Any supplier'], 'Directors, senior officers and very large holders report their trades.'),
    q('F', 'concept', 'Are insider trades kept secret?', 'No, they are reported', ['Yes, they are always kept private', 'Only for banks', 'Only if small'], 'Insiders must report trades to the SEC, and the reports are public.'),
    c('A', 'A CEO holds 400,000 shares and sells 20,000. What share of her holding is that?', 'pctOf', [20000, 400000], 'pct1', [20, 0.5, 50], ok => `Divide shares sold by shares held: 20,000 ÷ 400,000 = ${ok}.`),
    c('A', 'A director buys 10,000 shares at $25 each. How much did she spend?', 'product', [10000, 25], 'usd', [2500, 400, 25000], ok => `Multiply shares by price: 10,000 × $25 = ${ok}.`),
    q('A', 'scenario', 'Four directors buy shares with their own money in one month. What might it suggest?', 'They expect the shares to rise', ['They are required to by law', 'They expect a crash', 'Nothing at all'], 'Several insiders buying is a stronger sign of confidence.'),
    q('A', 'scenario', 'A manager trades on secret news of a coming takeover. What is that?', 'Illegal insider trading', ['A normal and legal trade', 'A stock award', 'A dividend'], 'Trading on important non-public information breaks the law.'),
    q('N', 'reasoning', 'Why is insider selling harder to read than buying?', 'People sell for many reasons', ['Selling by insiders is not allowed', 'Selling is never reported', 'Selling is always bad news'], 'Taxes, homes and diversification all lead to ordinary sales.'),
    q('N', 'reasoning', 'Why is heavy selling by many insiders more notable?', 'It may reflect shared doubts', ['It is always routine and meaningless', 'It raises dividends', 'It lowers taxes'], 'Many insiders cutting holdings at once can signal concern.')
  ]
},
{
  title: 'How Management Uses Cash', level: 'Applied', minutes: 7,
  objectives: ['List the main uses of a company’s cash.', 'Judge whether cash is used wisely.', 'Spot poor capital allocation.'],
  intro: 'One of management’s most important jobs is deciding what to do with the cash the business produces. Those choices, repeated over years, can matter as much as how well the business itself runs.',
  sections: [
    {h: 'The main choices', blocks: [
      {p: '**Capital allocation** means deciding how to use the company’s money. The main choices are to reinvest in the business (new products, stores, equipment), buy other companies, repay debt, pay dividends, or buy back shares.'},
      {table: {head: ['Choice', 'Makes sense when…'], rows: [['Reinvest', 'Projects earn more than the cost of the money'], ['Buy a company', 'The price is fair and the fit is clear'], ['Repay debt', 'Debt is high or expensive'], ['Pay dividends', 'There is more cash than good projects'], ['Buy back shares', 'Shares are priced below their worth']]}}
    ]},
    {h: 'Judging the choices', blocks: [
      {p: 'Good allocators put money where it earns the best return for owners. Over time, you can see this in steady or rising returns on capital, sensible debt levels and purchases that work out.'},
      {p: 'Warning signs include a string of expensive purchases followed by large write-downs, buybacks at very high prices funded by debt, or growing the company for its own sake while returns fall. Management’s discussion in the yearly report and past results let you check whether earlier promises came true.'},
      chk('A firm buys back shares at record-high prices using borrowed money. What is the concern?', 'It may overpay with debt', ['Taxes fall', 'Sales rise', 'Nothing at all'], ['Buybacks do not lower the tax rate.', 'Buying back shares does not raise sales.', 'Paying high prices with debt adds risk.'], 'Buybacks help owners only at sensible prices; borrowing to overpay adds risk.')
    ]}
  ],
  terms: [['Capital allocation', 'Deciding how a company uses its money.'], ['Return on capital', 'Profit earned on the money invested in the business.'], ['Write-down', 'Cutting the value of an asset, often after overpaying.']],
  recap: ['Cash can be reinvested, used for purchases, repay debt or return to owners.', 'Good allocation earns more than the money costs.', 'Watch for write-downs, debt-funded buybacks and growth for its own sake.'],
  sources: [SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is capital allocation?', 'Deciding how to use money', ['Counting how many staff to hire', 'Filing taxes', 'Designing products'], 'It is management’s choice of where the company’s cash goes.'),
    q('F', 'concept', 'When does a dividend make most sense?', 'Cash exceeds good projects', ['When debt is already very high', 'Sales are falling fast', 'Cash is short'], 'Returning cash suits firms with more money than good uses.'),
    c('A', 'A project costs $50 million and earns $6 million a year. What is the yearly return?', 'pctOf', [6, 50], 'pct1', [8.3, 6, 44], ok => `Divide yearly earnings by cost: 6 ÷ 50 = ${ok}.`),
    c('A', 'A firm paid $800 million for a rival and later wrote down $300 million. What share was written down?', 'pctOf', [300, 800], 'pct1', [26.7, 62.5, 500], ok => `Divide the write-down by the price: 300 ÷ 800 = ${ok}.`),
    q('A', 'scenario', 'A firm with heavy, costly debt has spare cash. What may be the best use?', 'Repay debt', ['Buy a yacht', 'Raise pay only', 'Hold it forever'], 'Paying down expensive debt can lower risk and interest costs.'),
    q('A', 'scenario', 'A string of acquisitions ended in big write-downs. What does it suggest?', 'Poor capital allocation', ['Strong capital allocation skills', 'Lower taxes', 'More customers'], 'Repeated write-downs mean the company overpaid.'),
    q('N', 'reasoning', 'Why can capital allocation matter as much as daily operations?', 'It compounds over years', ['It is only a one-off decision', 'It ignores cash', 'It sets prices'], 'Good or bad choices repeat and build up over time.'),
    q('N', 'reasoning', 'Why are buybacks at very high prices poor value?', 'Owners pay too much', ['They are not allowed by law', 'They raise taxes', 'They cut sales'], 'Buying shares above their worth uses owners’ cash badly.')
  ]
},
{
  title: 'Judging Management', level: 'Analytical', minutes: 7,
  objectives: ['Use track record to judge leaders.', 'Compare promises with results.', 'Recognize clear and honest communication.'],
  intro: 'You cannot meet a company’s managers over coffee, but you can study what they said and what happened next. Over several years, that comparison tells you a lot about whom you are trusting with your money.',
  sections: [
    {h: 'Promises versus results', blocks: [
      {p: 'Each year, managers set out plans and goals in the yearly report, in **earnings calls** (calls where managers discuss results with analysts), and in presentations. Write down a few specific promises, then check them a year or two later.'},
      {table: {head: ['Promise (fictional)', 'Made in', 'Result'], rows: [['Cut costs by $50M', 'Year 1', '$48M cut by Year 2'], ['Open 40 stores', 'Year 1', '22 opened'], ['Reduce debt to $200M', 'Year 1', 'Debt rose to $260M']]}}
    ]},
    {h: 'Signs of trustworthy leadership', blocks: [
      {p: 'Trustworthy managers explain bad news plainly, admit mistakes and say what they will change. They use consistent measures year to year, rather than switching to whichever looks best. Their goals are specific enough to check.'},
      {p: 'Warning signs include constantly blaming outside factors, changing the main measure every year, promising big things with few details, and heavy use of “adjusted” figures that leave out real costs. One missed goal is normal; a pattern of missed goals with shifting excuses is not.'},
      chk('A firm hit 1 of 3 key goals and debt rose instead of falling. What is a fair view?', 'Mixed record, check excuses', ['Flawless record', 'Proven fraud', 'Nothing to learn'], ['Two of three goals were missed.', 'Missing goals is not proof of fraud.', 'Promises compared with results are very informative.'], 'Missing most goals calls for checking whether managers explain why honestly.')
    ]}
  ],
  terms: [['Track record', 'How past promises compare with what happened.'], ['Earnings call', 'A call where managers discuss results with analysts.'], ['Consistent measures', 'Using the same key figures each year.']],
  recap: ['Compare specific promises with later results.', 'Trust plain explanations and consistent measures.', 'Watch for shifting measures and repeated excuses.'],
  sources: [SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is an earnings call?', 'Managers discussing results', ['A tax audit by the government', 'A product launch', 'A board election'], 'Managers present results and answer analysts’ questions.'),
    q('F', 'concept', 'Why write down specific promises?', 'To check them later', ['To file the firm’s taxes', 'To set prices', 'To hire staff'], 'Specific goals can be compared with what actually happened.'),
    c('A', 'Managers promised 40 new stores and opened 22. What share of the goal was met?', 'pctOf', [22, 40], 'pct1', [45, 18, 181.8], ok => `Divide stores opened by the goal: 22 ÷ 40 = ${ok}.`),
    c('A', 'Managers promised $50 million of cost cuts and achieved $48 million. What share was met?', 'pctOf', [48, 50], 'pct1', [104.2, 2, 98], ok => `Divide the cuts achieved by the goal: 48 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A CEO changes the main performance measure every year. What might that suggest?', 'Picking flattering numbers', ['Excellent honesty with owners', 'Lower taxes', 'Higher dividends'], 'Switching measures can hide weak results.'),
    q('A', 'scenario', 'Managers say plainly a product failed and explain what they’ll change. What does that show?', 'Honest communication', ['Hidden fraud in the accounts', 'Weak governance', 'Nothing useful'], 'Admitting mistakes clearly is a sign of trustworthy leadership.'),
    q('N', 'reasoning', 'Why is one missed goal less worrying than a pattern?', 'Patterns show habits', ['One miss is against the rules', 'Goals never matter', 'Misses are never disclosed'], 'Repeated misses with new excuses reveal how managers operate.'),
    q('N', 'reasoning', 'Why can heavy use of adjusted figures be a warning?', 'Real costs may be left out', ['They are always required', 'They raise sales', 'They cut debt'], 'Adjusted figures can paint a rosier picture than the full accounts.')
  ]
},
{
  title: 'Governance Red Flags', level: 'Analytical', minutes: 7,
  objectives: ['List common governance red flags.', 'Explain dual-class shares.', 'Decide when a red flag needs more research.'],
  intro: 'Some warning signs about how a company is run show up long before problems reach the income statement. Knowing the common ones helps you ask the right questions early.',
  sections: [
    {h: 'Common red flags', blocks: [
      {p: 'Watch for: large deals between the company and insiders, frequent auditor changes or late reports, a board packed with the CEO’s friends, pay that rises while results fall, and repeated restatements, which means correcting previously reported numbers.'},
      {p: 'Another feature to understand is **dual-class shares**. Some companies issue two kinds of shares with different voting power, so founders can control the company while owning a minority of its value. This can let founders plan for the long term, but it also means ordinary shareholders have little say.'},
      {table: {head: ['Fictional dual-class firm', 'Shares', 'Votes per share', 'Total votes'], rows: [['Class A (public)', '90M', '1', '90M'], ['Class B (founders)', '10M', '10', '100M']]}}
    ]},
    {h: 'From red flag to research', blocks: [
      {p: 'In the table, founders own 10% of the shares but hold over half the votes. Whether that is acceptable depends on how they have used their control.'},
      {p: 'No single red flag proves wrongdoing. But each one is a reason to read the notes, the proxy statement and past reports more closely. Several red flags together, especially around the accounts, are a strong reason for caution. It is fine to pass on a company simply because you cannot trust how it is run.'},
      chk('Founders hold 10M shares with 10 votes each; the public holds 90M with 1 vote each. Who controls the vote?', 'The founders', ['The public', 'It is split evenly', 'The auditor'], ['The public has 90M votes, fewer than 100M.', '100M versus 90M is not even.', 'Auditors do not vote shares.'], 'Founders have 100M votes against the public’s 90M.')
    ]}
  ],
  terms: [['Dual-class shares', 'Share classes with different voting power.'], ['Restatement', 'Correcting financial results already reported.'], ['Red flag', 'A warning sign that calls for more research.']],
  recap: ['Insider deals, auditor changes and restatements are red flags.', 'Dual-class shares can give founders control with a minority stake.', 'Several red flags together call for caution.'],
  sources: [SRC.voting, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a restatement?', 'Correcting past results', ['A new product launch by the firm', 'A dividend raise', 'A stock split'], 'A restatement fixes financial numbers that were reported before.'),
    q('F', 'concept', 'What are dual-class shares?', 'Classes with different votes', ['Shares listed in two countries', 'Shares and bonds', 'Two share prices'], 'Different classes carry different voting power.'),
    c('A', 'Founders hold 10M shares with 10 votes each. How many votes do they have, in millions?', 'product', [10, 10], 'num1', [20, 1, 10], ok => `Multiply shares by votes per share: 10 × 10 = ${ok} million.`),
    c('A', 'Founders have 100M votes and the public 90M. What share of votes do founders hold?', 'pctOf', [100, 190], 'pct1', [62.6, 47.4, 111.1], ok => `Divide founder votes by all votes: 100 ÷ 190 = ${ok}.`),
    q('A', 'scenario', 'A company restated its profits three years in a row. What should Theo do?', 'Treat the numbers with caution', ['Trust them fully', 'Ignore it', 'Buy more at once'], 'Repeated restatements question the reliability of the accounts.'),
    q('A', 'scenario', 'A founder controls 60% of votes with 10% of shares. What do public owners lose?', 'Much of their say', ['All their dividends', 'Their shares', 'Nothing at all'], 'With little voting power, public owners can’t easily change decisions.'),
    q('N', 'reasoning', 'Why might investors accept dual-class shares?', 'Founders may plan long term', ['They always raise the returns', 'They remove all risk', 'They are required'], 'Control can protect long-term plans, if founders use it well.'),
    q('N', 'reasoning', 'Why do red flags around the accounts matter most?', 'All analysis relies on them', ['They set the share price', 'They raise sales', 'They lower debt'], 'If the numbers can’t be trusted, every ratio built on them fails.')
  ]
},
{
  title: 'A Management and Governance Checklist', level: 'Analytical', minutes: 7,
  objectives: ['Build a short governance checklist.', 'Apply it to a fictional company.', 'Write a balanced verdict.'],
  intro: 'Bring the unit together with a simple checklist. A few yes-or-no questions, answered from the proxy statement and yearly report, give you a quick, fair view of how well a company is run.',
  sections: [
    {h: 'Eight questions', blocks: [
      {p: 'Ask: Are most directors independent? Is there an independent chair or lead director? Is most executive pay tied to long-term results? Have past promises mostly been kept? Are related-party deals small or absent? Has the auditor been stable, with no restatements? Do insiders own meaningful shares? Does each share carry an equal vote?'},
      {table: {head: ['Question (fictional firm: Ridgeback Co.)', 'Answer'], rows: [['Most directors independent?', 'Yes'], ['Independent chair or lead director?', 'Yes'], ['Pay mostly long-term?', 'No'], ['Past promises mostly kept?', 'Yes'], ['Related-party deals small?', 'Yes'], ['Stable auditor, no restatements?', 'Yes'], ['Insiders own meaningful shares?', 'Yes'], ['Equal votes per share?', 'Yes']]}}
    ]},
    {h: 'From checklist to verdict', blocks: [
      {p: 'Ridgeback scores 7 of 8. Its one weak spot is pay: most of it comes from yearly bonuses rather than long-term awards, which could push managers toward short-term targets.'},
      {p: 'A balanced verdict: Ridgeback appears well governed, with an independent board, honest reporting and insiders who own shares; its pay design is worth watching. A checklist does not tell you whether the shares are a good buy. It tells you whether you can trust the people and the numbers, which is the starting point for everything else.'},
      chk('Ridgeback answers “yes” to 7 of 8 questions. What share is that?', '87.5%', ['70%', '78%', '8%'], ['70% would be 5.6 of 8.', '78% is not 7 divided by 8.', '8% confuses the count with the share.'], 'Divide the yes answers by the questions: 7 ÷ 8 = 87.5%.')
    ]}
  ],
  terms: [['Governance checklist', 'Short yes-or-no questions on how a company is run.'], ['Lead independent director', 'An independent director who leads when the chair is not independent.'], ['Skin in the game', 'Insiders owning meaningful shares themselves.']],
  recap: ['Eight questions cover board, pay, record, deals, audit, ownership and votes.', 'Answer them from the proxy and yearly report.', 'Good governance builds trust, but isn’t a buy signal on its own.'],
  sources: [SRC.voting, SRC.read10k, SRC.secRole],
  quiz: [
    q('F', 'concept', 'Where do most checklist answers come from?', 'The proxy and yearly report', ['Social media', 'Product reviews', 'Stock charts'], 'These documents cover directors, pay, deals and audits.'),
    q('F', 'concept', 'What does “skin in the game” mean here?', 'Insiders own real shares', ['Managers play team sports', 'The firm owns a gym', 'Directors are unpaid workers'], 'Leaders who own shares gain and lose with other owners.'),
    c('A', 'A firm scores 7 of 8 on the checklist. What share is that?', 'pctOf', [7, 8], 'pct1', [70, 8, 78], ok => `Divide the score by the questions: 7 ÷ 8 = ${ok}.`),
    c('A', 'A firm scores 3 of 8 on the checklist. What share is that?', 'pctOf', [3, 8], 'pct1', [30, 266.7, 62.5], ok => `Divide the score by the questions: 3 ÷ 8 = ${ok}.`),
    q('A', 'scenario', 'A firm scores well, but pay is mostly yearly bonuses. What is fair to note?', 'Pay design is a weak spot', ['It is badly run', 'It is fraudulent', 'Nothing at all'], 'Short-term pay can push managers toward short-term targets.'),
    q('A', 'scenario', 'A firm scores 2 of 8, including restatements. What is a sensible response?', 'Be very cautious', ['Buy more at once', 'Ignore the checklist', 'Assume it’s perfect'], 'Many governance problems, especially in the accounts, call for caution.'),
    q('N', 'reasoning', 'Does a high governance score mean the shares are a good buy?', 'No, price matters too', ['Yes, it always means a good buy', 'Only for banks', 'Only in a boom'], 'Governance builds trust, but value depends on price and prospects.'),
    q('N', 'reasoning', 'Why start research with governance?', 'Trust underpins the numbers', ['It is the only factor', 'It sets the price', 'It removes risk'], 'If you can’t trust the people or the numbers, other analysis is weak.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Who runs the company day to day?', 'Management', ['Shareholders', 'The auditor', 'Customers'], 'Managers led by the CEO handle daily decisions.'),
  x(1, 'N', 'reasoning', 'What is the agent problem?', 'Managers may not serve owners', ['Too many customers', 'Low interest rates', 'High taxes'], 'Managers act for owners but may follow their own interests.'),
  xc(2, 'A', 'A board has 9 members and 6 are independent. What share is independent?', 'pctOf', [6, 9], 'pct1', [6, 150, 33.3], ok => `Divide independent directors by the total: 6 ÷ 9 = ${ok}.`),
  x(2, 'A', 'scenario', 'The CEO’s cousin sits on the audit committee. What is the concern?', 'Weak independence', ['Higher sales', 'Lower taxes', 'Better products'], 'A family tie makes it harder to judge the CEO’s reporting freely.'),
  x(3, 'F', 'concept', 'Which committee oversees the outside auditor?', 'The audit committee', ['The compensation committee', 'The nominating committee', 'The sales team'], 'The audit committee oversees reporting and the auditor.'),
  x(3, 'N', 'reasoning', 'Why might a late annual report worry investors?', 'It may signal reporting trouble', ['It means more profit', 'It is always routine', 'It raises dividends'], 'Delays can point to problems closing the books or with the audit.'),
  xc(4, 'A', 'Salary is $1.5M, bonus $1.5M and stock $9M. What share of pay is stock?', 'pctOf', [9, 12], 'pct1', [9, 25, 133.3], ok => `Divide stock by total pay: 9 ÷ 12 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why can paying for revenue growth hurt owners?', 'It rewards size over value', ['It always helps', 'It lowers taxes', 'It cuts debt'], 'Growth bought at high prices can lower returns while raising pay.'),
  x(5, 'F', 'concept', 'What does the proxy statement help owners do?', 'Vote at the meeting', ['File taxes', 'Buy products', 'Open accounts'], 'It gives the information needed to vote on directors and proposals.'),
  xc(5, 'A', 'A director got 30 million of 120 million votes cast against them. What share is that?', 'pctOf', [30, 120], 'pct1', [30, 400, 75], ok => `Divide votes against by votes cast: 30 ÷ 120 = ${ok}.`),
  x(6, 'A', 'scenario', 'Several directors buy shares after a price drop. How might investors read it?', 'Insider confidence', ['Certain disaster', 'Required by law', 'A tax trick'], 'Insiders buying with their own money suggests they see value.'),
  x(6, 'F', 'concept', 'What makes insider trading illegal?', 'Using non-public information', ['Any trade by a director', 'Buying on weekends', 'Selling at a loss'], 'Insiders may trade, but not on important information the public lacks.'),
  xc(7, 'A', 'A $200 million purchase later needed a $120 million write-down. What share was lost?', 'pctOf', [120, 200], 'pct1', [40, 166.7, 80], ok => `Divide the write-down by the price: 120 ÷ 200 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why are debt-funded buybacks at high prices risky?', 'They add debt and overpay', ['They lower taxes', 'They raise sales', 'They remove debt'], 'Owners bear more debt for shares bought above their worth.'),
  xc(8, 'A', 'Managers met 3 of 5 published goals. What share is that?', 'pctOf', [3, 5], 'pct1', [35, 166.7, 15], ok => `Divide goals met by goals set: 3 ÷ 5 = ${ok}.`),
  x(8, 'A', 'scenario', 'Managers blame the weather for misses every year. What does that suggest?', 'A pattern of excuses', ['Strong honesty', 'Better results', 'Lower costs'], 'Repeated outside excuses can hide management problems.'),
  x(9, 'F', 'concept', 'What can dual-class shares give founders?', 'Control with a minority stake', ['Lower taxes', 'Free shares', 'No voting rights'], 'Extra votes per share let founders control with fewer shares.'),
  x(9, 'N', 'reasoning', 'Why are repeated restatements a serious red flag?', 'Reported numbers were wrong', ['They raise profit', 'They are routine', 'They lower debt'], 'Correcting past results again and again undermines trust in the accounts.'),
  x(10, 'A', 'scenario', 'A firm passes most governance checks, but its shares look expensive. What follows?', 'Good governance, price still matters', ['Buy at any price', 'Sell at once', 'Ignore both'], 'Trust in management does not make every price a good one.'),
  x(10, 'N', 'reasoning', 'Why is a governance checklist a starting point?', 'It shows if you can trust the firm', ['It sets the price', 'It replaces analysis', 'It guarantees returns'], 'Trust in people and numbers comes before deeper analysis.')
];

module.exports = {unit: 28, tier: 'compact', status: 'complete', title: 'Management, Leadership, and Corporate Governance', lessons, exam, sources: SRC};
