/* Unit 13: Understanding Stocks (compact tier).
   Facts checked 2026-12-10:
   - Buyers on or after the ex-dividend date do not receive the declared dividend; for ordinary cash dividends under the
     T+1 settlement cycle the ex-date is generally the record date (Investor.gov ex-dividend glossary; NYSE).
   - Shareholders usually vote to elect directors, often by proxy (Investor.gov, Shareholder Voting).
   - Preferred stock usually has priority over common stock for dividends and in liquidation and often has no
     voting rights (Investor.gov glossary).
   - A stock split raises the number of shares without changing the company's total market value (Investor.gov).
   Companies, prices and returns in examples are fictional. Past returns do not guarantee future results. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'preferred', 'voting', 'exDividend', 'exDateNyse', 'stockSplits', 'risk', 'alloc', 'intro', 'compound');

const lessons = [
{
  title: 'What Owning a Share Means', level: 'Foundational', minutes: 8,
  objectives: ['Explain what a share of stock represents.', 'Describe limited liability.', 'Explain shareholders’ claim on profits.'],
  intro: 'Buying a share makes you a part-owner of a company. That ownership brings a claim on future profits and some say in how the company is run, but it also means sharing in the company’s risks and its ups and downs.',
  sections: [
    {h: 'A slice of a business', blocks: [
      {p: 'A **share of stock** is a unit of ownership in a corporation. If a company has 10 million shares and you own 10,000, you own 0.1% of it. Shareholders own what is left after the company pays its suppliers, workers, lenders and taxes: a **residual claim** on its profits and assets. When the business grows more valuable, shares tend to rise; when it struggles, they tend to fall.'},
      {p: 'Stock ownership comes with **limited liability**: the most you can lose is what you paid for your shares. If the company fails, its creditors cannot come after your house or savings. That protection is one reason millions of people can invest in businesses they do not run.'}
    ]},
    {h: 'Owners last in line', blocks: [
      {p: 'Because shareholders are paid only after everyone else, stocks are riskier than the company’s bonds. In a bankruptcy, lenders and bondholders are paid first, and shareholders often receive nothing. In exchange for that risk, shareholders keep all of the upside if the business does well. This trade-off, higher risk for higher potential reward, sits at the heart of stock investing.'},
      {table: {head: ['Who is paid', 'Order in bankruptcy', 'Upside if the firm thrives'], rows: [['Secured lenders', 'First', 'Interest only'], ['Bondholders', 'Before shareholders', 'Interest only'], ['Preferred shareholders', 'Before common', 'Usually fixed dividends'], ['Common shareholders', 'Last', 'Unlimited growth in value']]}},
      chk('Ana owns $2,000 of shares in a company that goes bankrupt with large debts. What is the most she can lose?', '$2,000', ['Her whole net worth', 'Twice her investment', 'The company’s debts'], ['Limited liability protects her other assets.', 'Losses cannot exceed what she paid.', 'Creditors cannot claim shareholders’ personal assets.'], 'Limited liability caps her loss at the amount she invested, $2,000.')
    ]}
  ],
  terms: [['Share', 'A unit of ownership in a corporation.'], ['Residual claim', 'Owners’ right to what remains after others are paid.'], ['Limited liability', 'Shareholders can lose no more than they invested.']],
  recap: ['A share is a slice of ownership.', 'Shareholders are paid last but keep the upside.', 'Limited liability caps losses at the amount invested.'],
  sources: [SRC.stocks, SRC.intro],
  quiz: [
    q('F', 'concept', 'What does a share of stock represent?', 'Part ownership', ['A loan to the firm', 'A savings deposit', 'A tax credit'], 'A share is a unit of ownership in the company.'),
    q('F', 'concept', 'In a bankruptcy, who is usually paid last?', 'Common shareholders', ['Bondholders of the company', 'Secured lenders', 'Employees’ wages'], 'Common shareholders have the residual claim and come after all creditors.'),
    c('A', 'A company has 40,000,000 shares and you own 20,000. What percent do you own?', 'pctOf', [20000, 40000000], 'pct2', [0.5, 2, 20], ok => `Divide your shares by the total: 20,000 ÷ 40,000,000 = ${ok}.`),
    q('A', 'scenario', 'A company you own shares in is sued for more than it is worth. Can creditors take your car?', 'No', ['Yes, always', 'Only if you voted', 'Only if shares fell'], 'Limited liability protects shareholders’ personal assets.'),
    q('A', 'scenario', 'A firm’s profits triple over five years. Who gains most from the extra value?', 'Its shareholders', ['Its bondholders and lenders', 'Its landlord', 'Its bank'], 'Lenders get fixed interest; owners keep the added value.'),
    q('A', 'scenario', 'Why do investors usually expect higher returns from a firm’s stock than its bonds?', 'Stocks carry more risk', ['Stocks are insured by the government', 'Bonds never pay', 'Stocks have fixed pay'], 'Being paid last means more risk, so investors expect more reward.'),
    q('N', 'reasoning', 'Why does limited liability help companies raise money?', 'Investors’ losses are capped', ['It removes all risk for investors', 'It guarantees dividends', 'It lowers taxes'], 'Knowing they can lose only what they invest makes people more willing to buy shares.'),
    q('N', 'reasoning', 'Why is a residual claim both risky and attractive?', 'Last paid, all upside', ['First paid, fixed upside', 'No risk, no reward', 'Guaranteed returns'], 'Owners bear losses first but keep all extra value when the firm does well.')
  ]
},
{
  title: 'Common and Preferred Stock', level: 'Foundational', minutes: 8,
  objectives: ['Compare common and preferred stock.', 'Explain dividend priority.', 'Describe who usually holds each type.'],
  intro: 'Not all shares are alike. Most investors buy common stock, but many companies also issue preferred stock, which behaves partly like a stock and partly like a bond. Knowing the difference helps you read what you own.',
  sections: [
    {h: 'Two classes of ownership', blocks: [
      {p: '**Common stock** is the standard form of ownership. Common shareholders usually vote on directors and major decisions, may receive dividends if the board declares them, and benefit most if the company grows. **Preferred stock** usually pays a set dividend that must be paid before any common dividend, and preferred holders are paid before common holders if the company is liquidated. In exchange, preferred shareholders usually have no voting rights and limited upside.'},
      {table: {head: ['Feature', 'Common stock', 'Preferred stock'], rows: [['Voting rights', 'Usually yes', 'Usually no'], ['Dividends', 'Variable, not guaranteed', 'Usually fixed, paid before common'], ['Claim in liquidation', 'Last', 'Before common, after debt'], ['Growth potential', 'Higher', 'Limited']]}}
    ]},
    {h: 'Choosing between them', blocks: [
      {p: 'Because its dividend is fixed, preferred stock often moves with interest rates more like a bond. Some preferred shares are **cumulative**: missed dividends build up and must be paid before common holders get anything. Many companies also have more than one class of common stock with different voting power, so check what rights your shares carry. For most individual investors, common stock, often held through funds, is the main way to own companies.'},
      chk('A company skips its common dividend but pays its preferred dividend. Is that allowed?', 'Yes, preferred comes first', ['No, both must stop', 'No, common comes first', 'Only with SEC approval'], ['Preferred dividends can continue while common dividends stop.', 'Common dividends rank behind preferred ones.', 'Dividend decisions belong to the board, not the SEC.'], 'Preferred dividends have priority, so they can be paid while common dividends are skipped.')
    ]}
  ],
  terms: [['Common stock', 'Standard ownership shares, usually with voting rights.'], ['Preferred stock', 'Shares with priority for dividends and in liquidation, usually without votes.'], ['Cumulative preferred', 'Preferred stock whose missed dividends must be made up first.']],
  recap: ['Common: votes and growth; paid last.', 'Preferred: fixed dividends with priority; usually no vote.', 'Preferred often behaves partly like a bond.'],
  sources: [SRC.preferred, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which stock type usually carries voting rights?', 'Common', ['Preferred', 'Neither', 'Both always'], 'Common shareholders usually vote on directors and major matters.'),
    q('F', 'concept', 'Which stock type usually gets dividends first?', 'Preferred', ['Common', 'Neither', 'Whichever is older'], 'Preferred dividends must be paid before any common dividend.'),
    c('A', 'A preferred share with $50 par pays a 6% dividend. What is the yearly dividend?', 'share', [50, 6], 'usd2', [0.06, 6, 30], ok => `Multiply par by the rate: 6% × 50 = ${ok} a year.`),
    q('A', 'scenario', 'Dev wants the most growth potential from a company’s success. Which shares fit?', 'Common stock', ['Preferred stock', 'A savings account', 'A CD'], 'Common holders keep the upside; preferred dividends are usually fixed.'),
    q('A', 'scenario', 'A cumulative preferred skipped $4 of dividends. What must happen before common holders get a dividend?', 'The $4 is paid', ['Nothing', 'Common gets paid first', 'The preferred is canceled'], 'Missed cumulative dividends must be made up before common dividends.'),
    q('A', 'scenario', 'Interest rates rise sharply. Which is likely to fall more like a bond?', 'Preferred stock', ['Cash', 'A savings account', 'A checking account'], 'Fixed dividends make preferred prices sensitive to rates, like bonds.'),
    q('N', 'reasoning', 'Why do preferred holders usually give up voting rights?', 'They get payment priority', ['Voting is not allowed for them by law', 'They own more shares', 'They pay no tax'], 'Priority on dividends and in liquidation is traded for less control.'),
    q('N', 'reasoning', 'Why check which class of common stock you own?', 'Voting rights can differ', ['All classes are exactly the same', 'Classes set taxes', 'Classes pay interest'], 'Some companies give different classes very different voting power.')
  ]
},
{
  title: 'Shareholder Rights and Voting', level: 'Foundational', minutes: 8,
  objectives: ['List common shareholder rights.', 'Explain proxy voting.', 'Describe the board’s role.'],
  intro: 'Owning shares gives you a voice, even if a small one. Shareholders elect the board of directors, vote on major changes and receive information about the company. Knowing how to use these rights is part of being an owner.',
  sections: [
    {h: 'What shareholders can do', blocks: [
      {p: 'Shareholders of common stock usually have the right to vote on the **board of directors**, which oversees management, sets major policies and decides on dividends. They may also vote on mergers, changes to the company’s charter and executive pay (“say on pay”). Shareholders receive annual reports and proxy materials and can sell their shares. Voting is usually one vote per share, so large holders have more influence.'},
      {p: 'Most shareholders vote by **proxy** rather than attending the annual meeting: they authorize someone to cast their votes according to their instructions. If you hold shares through a broker, you receive a voting instruction form and the broker submits your vote. The **proxy statement** explains each item up for a vote.'}
    ]},
    {h: 'Why it matters', blocks: [
      {p: 'Directors are supposed to act in shareholders’ interests, but owners have to watch. Reading the proxy statement shows how executives are paid, who sits on the board and what conflicts may exist. Large institutional investors, such as funds, cast many votes and can push for change. Even small shareholders contribute when they vote.'},
      {table: {head: ['Right', 'What it gives you'], rows: [['Vote for directors', 'A say in who oversees management'], ['Vote on major changes', 'A voice on mergers and charter changes'], ['Receive information', 'Annual reports and proxy statements'], ['Sell shares', 'An exit if you disagree']]}},
      chk('Jo cannot attend the annual meeting. How can she still vote her shares?', 'By proxy', ['She cannot vote', 'By calling the SEC', 'By selling first'], ['Proxy voting exists for shareholders who cannot attend.', 'The SEC does not collect shareholder votes.', 'Selling gives up her vote rather than using it.'], 'A proxy lets someone cast her votes as she instructs without attending.')
    ]}
  ],
  terms: [['Board of directors', 'The group elected by shareholders to oversee management.'], ['Proxy', 'Authorization for someone to vote your shares as you instruct.'], ['Proxy statement', 'A document explaining items up for shareholder vote.']],
  recap: ['Shareholders elect the board and vote on major changes.', 'Most voting happens by proxy.', 'The proxy statement explains pay, board members and proposals.'],
  sources: [SRC.voting, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Who do common shareholders usually elect?', 'The board of directors', ['The CEO directly, each year', 'The SEC commissioners', 'The auditors’ staff'], 'Shareholders elect the directors, who then oversee management.'),
    q('F', 'concept', 'Which document explains the items in a shareholder vote?', 'The proxy statement', ['A W-2', 'A bank statement', 'A trade confirmation'], 'The proxy statement describes proposals, board nominees and executive pay.'),
    q('F', 'concept', 'How many votes does a common share usually carry?', 'One', ['Ten', 'None', 'It varies by day'], 'Voting is usually one vote per share, though some classes differ.'),
    c('A', 'Ravi owns 1,500 shares of a company with 3,000,000 voting shares. What percent of the vote is his?', 'pctOf', [1500, 3000000], 'pct2', [0.5, 1.5, 2], ok => `Divide his shares by the total: 1,500 ÷ 3,000,000 = ${ok}.`),
    q('A', 'scenario', 'Mia holds shares through her broker. How does she usually vote?', 'Voting instruction form', ['Mailing cash to the company', 'Calling the exchange', 'She cannot vote'], 'Brokers send instruction forms and submit votes for their customers.'),
    q('A', 'scenario', 'A shareholder strongly disagrees with the board but cannot win a vote. What option remains?', 'Sell the shares', ['Sue the SEC', 'Stop paying taxes', 'Seize the company'], 'Owners can always exit by selling their shares.'),
    q('N', 'reasoning', 'Why do large funds have so much voting influence?', 'They hold many shares', ['They get two votes for each share', 'They write laws', 'They own boards'], 'One vote per share means large holdings carry many votes.'),
    q('N', 'reasoning', 'Why read the executive pay section of a proxy?', 'To judge pay incentives', ['It sets your dividend', 'It is your tax bill', 'It lists your trades'], 'Pay design shows whether managers are rewarded for creating value for owners.')
  ]
},
{
  title: 'How Stocks Make Money: Total Return', level: 'Analytical', minutes: 9,
  objectives: ['Separate price return and dividend return.', 'Calculate total return.', 'Explain why reinvesting dividends matters.'],
  intro: 'A stock can reward you in two ways: its price can rise and it can pay dividends. Looking at only one of them gives an incomplete picture. Total return combines both and is the fairest way to compare investments.',
  sections: [
    {h: 'Two sources of return', blocks: [
      {p: '**Price return** (capital gain or loss) is the change in the share price. **Dividend return** is the cash paid out per share. **Total return** adds them: (ending price − starting price + dividends) ÷ starting price. A stock with a modest price gain but steady dividends can beat one with a bigger price move and no dividends.'},
      {calc: {title: 'Worked example: total return for one year (fictional)', given: ['Buy at $50. One year later the price is $54, and $2 of dividends were paid.'], steps: ['Price gain: 54 − 50 = $4.', 'Total gain: 4 + 2 = $6.', 'Total return: 6 ÷ 50 = 12%.'], result: 'Price return was 8%; dividends added 4%; total return was 12%.'}}
    ]},
    {h: 'Reinvesting dividends', blocks: [
      {p: 'Many investors **reinvest dividends**, using each payment to buy more shares, often automatically through a dividend reinvestment plan. Those extra shares then earn their own dividends and price gains, so reinvesting puts compounding to work. Over long periods, reinvested dividends have been a large part of stock market returns. Gains and dividends are taxed differently in taxable accounts, a topic for a later unit.'},
      chk('A stock bought at $40 is $38 a year later after paying $3 in dividends. What is the total return?', '2.5%', ['−5%', '7.5%', '0%'], ['−5% counts only the price change and ignores dividends.', '7.5% counts only the dividends and ignores the price fall.', 'The $3 dividend more than offsets the $2 drop.'], 'Total gain is −2 + 3 = $1, and 1 ÷ 40 = 2.5%.')
    ]}
  ],
  terms: [['Price return', 'The gain or loss from a change in share price.'], ['Total return', 'Price change plus dividends, as a percent of the starting price.'], ['Dividend reinvestment', 'Using dividends to buy more shares.']],
  recap: ['Total return = price change + dividends.', 'Compare investments on total return, not price alone.', 'Reinvested dividends compound over time.'],
  sources: [SRC.stocks, SRC.compound],
  quiz: [
    q('F', 'concept', 'Which two parts make up a stock’s total return?', 'Price change and dividends', ['Fees and taxes', 'Volume and spread', 'Bids and asks'], 'Total return adds the price change to dividends received.'),
    q('F', 'concept', 'What does reinvesting dividends do?', 'Buys more shares', ['Pays your taxes', 'Sells your shares', 'Raises the stock price'], 'Dividends are used to buy additional shares, which then compound.'),
    c('A', 'A stock bought at $80 is $86 a year later and paid $2 in dividends. What is the total return?', 'pctOf', [8, 80], 'pct1', [7.5, 2.5, 10.8], ok => `Total gain is 6 + 2 = $8, and 8 ÷ 80 = ${ok}.`),
    c('A', 'A stock bought at $25 is $24 a year later and paid $1.50 in dividends. What is the total return?', 'pctOf', [0.5, 25], 'pct1', [-4, 6, 10], ok => `Total gain is −1 + 1.50 = $0.50, and 0.50 ÷ 25 = ${ok}.`),
    c('A', 'You own 200 shares and each pays a $1.20 yearly dividend. How much cash is that?', 'product', [200, 1.2], 'usd2', [120, 1.2, 2400], ok => `Multiply shares by the dividend: 200 × 1.20 = ${ok} a year.`),
    q('A', 'data', 'Stock A: price +9%, no dividend. Stock B: price +6%, dividends 4%. Which had the higher total return?', 'Stock B', ['Stock A', 'They tie', 'Cannot tell'], 'B’s total is 6% + 4% = 10%, beating A’s 9%.'),
    q('N', 'reasoning', 'Why can judging a stock by price alone mislead?', 'It ignores dividends', ['Prices never change', 'Dividends are taxes', 'Prices include fees'], 'Dividends can be a large share of the return, so price alone understates it.'),
    q('N', 'reasoning', 'Why do reinvested dividends add up over decades?', 'New shares earn returns too', ['Dividends grow by law', 'Taxes disappear', 'Prices stop falling'], 'Each reinvested dividend buys shares that produce their own gains and dividends.')
  ]
},
{
  title: 'Dividends: Dates and Yield', level: 'Analytical', minutes: 9,
  objectives: ['Explain the declaration, ex-dividend, record and payment dates.', 'Calculate dividend yield.', 'Explain why dividends are not guaranteed.'],
  intro: 'Dividends follow a schedule of dates that decides who gets paid. Knowing the ex-dividend date avoids a common misunderstanding, and dividend yield lets you compare the income from different stocks.',
  sections: [
    {h: 'The dividend calendar', blocks: [
      {p: 'A company’s board **declares** a dividend, setting the amount, a **record date** and a **payment date**. The **ex-dividend date** decides who receives it: if you buy on or after the ex-date, the seller gets the dividend, not you. For ordinary cash dividends under today’s T+1 settlement, the ex-date is generally the same as the record date. On the ex-date the share price typically drops by about the dividend amount, because new buyers no longer receive it.'},
      {table: {head: ['Date', 'What happens'], rows: [['Declaration date', 'The board announces the dividend'], ['Ex-dividend date', 'Buyers from this date on do not get this dividend'], ['Record date', 'Shareholders on the books are listed to be paid'], ['Payment date', 'The cash is paid']]}}
    ]},
    {h: 'Dividend yield', blocks: [
      {p: '**Dividend yield** = yearly dividends per share ÷ share price. A $2 yearly dividend on a $50 stock yields 4%. Yield rises when the price falls, so a very high yield can be a warning that investors expect a cut. Dividends are never guaranteed: boards can raise, cut or stop them, especially when profits fall. Many growing companies pay small or no dividends and reinvest profits instead.'},
      chk('Leo buys a stock on its ex-dividend date. Does he receive the upcoming dividend?', 'No, the seller does', ['Yes, in full', 'Half of it', 'Only if he holds a year'], ['Buying on the ex-date means the dividend goes to the seller.', 'Dividends are not split between buyer and seller.', 'Holding period does not matter for this rule.'], 'Buyers on or after the ex-dividend date are not entitled to that dividend.')
    ]}
  ],
  terms: [['Ex-dividend date', 'The date from which buyers do not receive the declared dividend.'], ['Record date', 'The date the company checks its list of shareholders to pay.'], ['Dividend yield', 'Yearly dividends per share divided by the share price.']],
  recap: ['Buy before the ex-date to receive a dividend.', 'Yield = yearly dividend ÷ price.', 'A very high yield can signal risk of a cut.'],
  sources: [SRC.exDividend, SRC.exDateNyse],
  quiz: [
    q('F', 'concept', 'Which date decides whether a buyer gets a declared dividend?', 'The ex-dividend date', ['The payment date', 'The IPO date', 'The tax date'], 'Buyers on or after the ex-date do not receive that dividend.'),
    q('F', 'concept', 'Who decides whether a company pays a dividend?', 'The board of directors', ['The SEC', 'The exchange', 'Shareholders by law'], 'The board declares dividends and can change or stop them.'),
    c('A', 'A stock pays $3 a year in dividends and trades at $75. What is its dividend yield?', 'dividendYield', [3, 75], 'pct1', [25, 3, 7.5], ok => `Divide the dividend by the price: 3 ÷ 75 = ${ok}.`),
    c('A', 'A stock pays $0.45 each quarter and trades at $60. What is its dividend yield?', 'dividendYield', [1.8, 60], 'pct1', [0.8, 33.3, 4.5], ok => `Yearly dividend is 4 × 0.45 = $1.80, and 1.80 ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'A stock pays $2 and its price falls from $50 to $25. What happens to its yield?', 'It doubles to 8%', ['It halves to 2%', 'It stays at 4%', 'It falls to zero'], 'Yield = 2 ÷ 25 = 8%; a falling price raises the yield.'),
    q('A', 'scenario', 'A stock trades at $40 the day before going ex-dividend for $0.50. About where might it open?', 'Near $39.50', ['Near $40.50', 'Near $20', 'Exactly $40'], 'The price typically drops by about the dividend on the ex-date.'),
    q('N', 'reasoning', 'Why can a very high dividend yield be a warning?', 'The price may signal a cut', ['High yields are illegal', 'Yields never change', 'It guarantees growth'], 'A sinking price lifts the yield, often because investors expect the dividend to fall.'),
    q('N', 'reasoning', 'Why do many fast-growing firms pay no dividend?', 'They reinvest profits', ['Dividends are banned', 'They have no shareholders', 'They owe no taxes'], 'Growth companies often use profits to expand instead of paying them out.')
  ]
},
{
  title: 'Stock Splits and Share Counts', level: 'Analytical', minutes: 8,
  objectives: ['Explain a stock split.', 'Calculate shares and price after a split.', 'Describe reverse splits and dilution.'],
  intro: 'Headlines about a stock split can make it sound as if shareholders got richer overnight. In fact a split changes the number of slices, not the size of the pie. Understanding splits, reverse splits and dilution keeps you focused on value.',
  sections: [
    {h: 'Splits and reverse splits', blocks: [
      {p: 'In a **stock split**, a company gives shareholders more shares for each share they own and the price per share falls in proportion. In a 2-for-1 split, 100 shares at $300 become 200 shares at about $150: still $30,000. The company’s total market value does not change. Companies often split to make each share easier to buy. In a **reverse split**, shares are combined: a 1-for-10 reverse split turns 1,000 shares at $1 into 100 shares at about $10. Reverse splits are sometimes used to keep a share price above an exchange’s minimum.'},
      {calc: {title: 'Worked example: a 3-for-1 split (fictional)', given: ['You own 60 shares at $240 before a 3-for-1 split.'], steps: ['Value before: 60 × 240 = $14,400.', 'Shares after: 60 × 3 = 180.', 'Price after: 240 ÷ 3 = $80; value 180 × 80 = $14,400.'], result: 'You own three times as many shares, each worth a third as much.'}}
    ]},
    {h: 'Dilution', blocks: [
      {p: '**Dilution** is different: when a company issues new shares to raise money or pay employees, each existing share owns a smaller slice of the company. Dilution can be worthwhile if the money creates more value, but investors watch the share count closely. Earnings per share can fall even when total profit rises if the number of shares grows faster.'},
      chk('After a 2-for-1 split, what happens to the total value of your shares, ignoring market moves?', 'It stays the same', ['It doubles', 'It halves', 'It triples'], ['Doubling the shares halves each price, so value is unchanged.', 'Halving the price is offset by doubling the shares.', 'A 2-for-1 split does not create a threefold change.'], 'A split changes share count and price in proportion, so total value is unchanged.')
    ]}
  ],
  terms: [['Stock split', 'Dividing each share into several, lowering the price per share.'], ['Reverse split', 'Combining shares into fewer, higher-priced shares.'], ['Dilution', 'A smaller ownership slice per share after new shares are issued.']],
  recap: ['Splits change share count and price, not total value.', 'Reverse splits combine shares.', 'Issuing new shares dilutes existing owners.'],
  sources: [SRC.stockSplits, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In a 4-for-1 split, what happens to each share’s price?', 'It falls to about a quarter', ['It quadruples', 'It stays the same', 'It falls to zero'], 'Four shares replace each one, so each is worth about a quarter as much.'),
    q('F', 'concept', 'What does dilution mean for existing shareholders?', 'A smaller ownership slice', ['A bigger dividend', 'A free share', 'A tax refund'], 'New shares spread ownership across more shares.'),
    c('A', 'You own 50 shares at $180 before a 3-for-1 split. How many shares do you own after?', 'product', [50, 3], 'int', [17, 53, 100], ok => `Multiply shares by the split ratio: 50 × 3 = ${ok} shares.`),
    c('A', 'A $420 stock does a 2-for-1 split. About what is the new price?', 'ratio', [420, 2], 'usd', [840, 418, 140], ok => `Divide the price by the split ratio: 420 ÷ 2 = ${ok}.`),
    c('A', 'A 1-for-5 reverse split hits 1,000 shares priced at $2. How many shares remain?', 'ratio', [1000, 5], 'int', [5000, 995, 2000], ok => `Divide shares by the ratio: 1,000 ÷ 5 = ${ok} shares, at about $10 each.`),
    q('A', 'scenario', 'Profits rise 5% but the share count rises 10%. What happens to earnings per share?', 'It falls', ['It rises 15%', 'It is unchanged', 'It doubles'], 'More shares dividing a slightly larger profit means less profit per share.'),
    q('N', 'reasoning', 'Why might a company choose a stock split?', 'Lower per-share price', ['To raise its value', 'To pay a dividend', 'To avoid taxes'], 'A lower price per share can make shares easier to buy, without changing value.'),
    q('N', 'reasoning', 'Why can a reverse split be a warning sign?', 'It may hide a weak price', ['It always adds value', 'It doubles dividends', 'It is illegal'], 'Companies sometimes reverse split to stay above listing minimums after big declines.')
  ]
},
{
  title: 'Earnings, EPS and the P/E Ratio', level: 'Analytical', minutes: 9,
  objectives: ['Calculate earnings per share.', 'Calculate and interpret the P/E ratio.', 'Explain the limits of P/E.'],
  intro: 'In the long run, stock prices tend to follow company profits. Two simple measures connect price and profit: earnings per share and the price-to-earnings ratio. They are starting points for valuation, not final answers.',
  sections: [
    {h: 'From profit to EPS', blocks: [
      {p: '**Earnings per share (EPS)** is net income divided by the number of shares outstanding. It shows how much profit belongs to each share. The **price-to-earnings (P/E) ratio** is share price ÷ EPS: how many dollars investors pay for each dollar of yearly profit. A P/E of 20 means investors pay $20 for $1 of earnings.'},
      {calc: {title: 'Worked example: EPS and P/E (fictional)', given: ['Net income $60 million; 30 million shares; share price $48.'], steps: ['EPS: 60,000,000 ÷ 30,000,000 = $2.00.', 'P/E: 48 ÷ 2 = 24.'], result: 'Investors pay $24 for each $1 of this company’s yearly earnings.'}}
    ]},
    {h: 'Reading P/E carefully', blocks: [
      {p: 'A high P/E often means investors expect strong growth; a low P/E may mean low expectations, higher risk or a bargain. P/E is most useful when comparing similar companies in the same industry or a company with its own history. It fails when earnings are negative or unusually high or low for one year, and it says nothing about debt or cash. Later units cover valuation in depth.'},
      chk('Two similar companies trade at P/E 12 and P/E 30. What does the higher P/E most likely reflect?', 'Higher growth expectations', ['A guaranteed better return', 'Lower risk by law', 'A larger dividend'], ['No ratio guarantees future returns.', 'Risk is not set by law, and P/E does not measure it directly.', 'P/E is about price and earnings, not dividends.'], 'Investors usually pay more per dollar of profit when they expect faster growth.')
    ]}
  ],
  terms: [['Earnings per share (EPS)', 'Net income divided by shares outstanding.'], ['P/E ratio', 'Share price divided by earnings per share.'], ['Valuation', 'Estimating what an investment is worth.']],
  recap: ['EPS = net income ÷ shares.', 'P/E = price ÷ EPS.', 'Compare P/Es among similar firms and watch for odd earnings.'],
  sources: [SRC.stocks, SRC.intro],
  quiz: [
    q('F', 'concept', 'How is earnings per share calculated?', 'Net income ÷ shares', ['Price ÷ dividends', 'Revenue ÷ price', 'Shares ÷ income'], 'EPS divides profit among the shares outstanding.'),
    q('F', 'concept', 'A P/E of 15 means investors pay what?', '$15 per $1 of earnings', ['$1 per $15 of earnings', '15% interest', '$15 dividend'], 'The P/E is price divided by yearly earnings per share.'),
    c('A', 'Net income is $90 million and there are 45 million shares. What is EPS?', 'eps', [90000000, 45000000], 'usd2', [0.5, 45, 4.5], ok => `Divide income by shares: 90 million ÷ 45 million = ${ok}.`),
    c('A', 'A stock trades at $66 with EPS of $3. What is the P/E ratio?', 'pe', [66, 3], 'num1', [198, 3, 0.5], ok => `P/E divides the share price by EPS: 66 ÷ 3 = ${ok}.`),
    c('A', 'A stock has EPS of $4 and a P/E of 18. What is the price?', 'product', [4, 18], 'usd', [22, 4.5, 14], ok => `Price equals EPS times the P/E: 4 × 18 = ${ok}.`),
    q('A', 'scenario', 'A company lost money last year. Why is its P/E not meaningful?', 'Earnings are negative', ['Its price is zero', 'P/E is illegal', 'It pays a dividend'], 'Dividing by negative earnings gives a number that cannot be read as a valuation.'),
    q('N', 'reasoning', 'Why compare P/Es within the same industry?', 'Growth and risk are similar', ['Industries share prices', 'Laws require it', 'P/E is always equal'], 'Different industries have different typical growth and risk, so cross-industry P/Es mislead.'),
    q('N', 'reasoning', 'Why can a low P/E fail to be a bargain?', 'Profits may be about to fall', ['Low P/Es always rise', 'It means no risk', 'It means high debt'], 'A low P/E can reflect justified worries about future earnings.')
  ]
},
{
  title: 'Kinds of Stocks: Size and Style', level: 'Foundational', minutes: 8,
  objectives: ['Classify stocks by company size.', 'Distinguish growth, value and income stocks.', 'Describe stocks by sector.'],
  intro: 'Investors group stocks to compare them and build balanced portfolios. Common labels describe a company’s size, its investing style and its industry. These labels are shortcuts, not guarantees of how a stock will behave.',
  sections: [
    {h: 'Size and style', blocks: [
      {p: 'By market capitalization, stocks are often called **large-cap**, **mid-cap** or **small-cap**. The exact cut-offs vary by index provider. Large companies tend to be more established and less volatile; small companies can grow faster but tend to swing more and trade less. By style, **growth stocks** are companies expected to increase earnings quickly, often with high P/Es and small or no dividends. **Value stocks** trade at low prices relative to earnings or assets, often in slower-growing businesses. **Income stocks** are known for steady, meaningful dividends.'},
      {table: {head: ['Label', 'Typical traits'], rows: [['Large-cap', 'Established, widely followed, usually less volatile'], ['Small-cap', 'More growth potential, more volatile, less liquid'], ['Growth', 'Fast-rising earnings, higher P/E, low dividends'], ['Value', 'Low price relative to earnings or assets'], ['Income', 'Steady, meaningful dividends']]}}
    ]},
    {h: 'Sectors', blocks: [
      {p: 'Stocks are also grouped into **sectors**, such as technology, health care, financials, energy, consumer goods and utilities. Companies in a sector often react similarly to the same news: oil prices for energy, interest rates for banks and utilities. Spreading money across sectors and sizes reduces the chance that one kind of event hurts the whole portfolio. Labels can change as companies grow or mature.'},
      chk('A young software firm with fast-rising sales, a P/E of 60 and no dividend is best described as what?', 'A growth stock', ['An income stock', 'A value stock', 'A bond'], ['Income stocks are known for steady dividends; this pays none.', 'Value stocks trade at low prices relative to earnings, not a P/E of 60.', 'A bond is a loan, not ownership.'], 'Rapid expected growth, a high P/E and no dividend are the classic growth-stock profile.')
    ]}
  ],
  terms: [['Market-cap size', 'Grouping stocks as large-, mid- or small-cap.'], ['Growth stock', 'A company expected to grow earnings quickly.'], ['Sector', 'A group of companies in related industries.']],
  recap: ['Size labels follow market cap; cut-offs vary.', 'Growth, value and income describe style.', 'Spread holdings across sizes and sectors.'],
  sources: [SRC.stocks, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which label describes very large companies by market value?', 'Large-cap', ['Small-cap', 'Penny stock', 'Preferred'], 'Size labels follow market capitalization.'),
    q('F', 'concept', 'Which style is known for steady, meaningful dividends?', 'Income', ['Growth', 'Speculative', 'Small-cap'], 'Income stocks are chosen mainly for their dividends.'),
    q('F', 'concept', 'Which sector includes banks?', 'Financials', ['Energy', 'Utilities', 'Health care'], 'Banks, insurers and brokers belong to the financial sector.'),
    q('A', 'scenario', 'A mature utility pays a 4% yield and grows slowly. Which label fits best?', 'Income stock', ['Growth stock', 'Small-cap startup', 'Speculative stock'], 'Steady dividends and slow growth match the income profile.'),
    q('A', 'scenario', 'A steel maker trades at a P/E of 7 versus 15 for peers. Which style label might analysts use?', 'Value', ['Growth', 'Income only', 'Speculative'], 'A low price relative to earnings is the hallmark of value stocks.'),
    q('A', 'scenario', 'Oil prices crash. Which sector is most directly hurt?', 'Energy', ['Health care', 'Software', 'Utilities'], 'Energy companies’ profits depend heavily on oil prices.'),
    q('N', 'reasoning', 'Why do small-cap stocks tend to swing more?', 'Less established businesses', ['They are insured', 'They pay fixed returns', 'They never trade'], 'Smaller firms face more business risk and thinner trading.'),
    q('N', 'reasoning', 'Why spread holdings across sectors?', 'Less exposure to one event', ['Sectors never fall', 'It raises fees', 'Laws require it'], 'Sector diversification limits damage from news that hits one industry.')
  ]
},
{
  title: 'The Risks and Returns of Stocks', level: 'Analytical', minutes: 9,
  objectives: ['Describe stock volatility and drawdowns.', 'Compare single-stock and market risk.', 'Explain why time horizon matters.'],
  intro: 'Stocks have historically offered higher long-run returns than safer assets, but that reward comes with real and sometimes painful risk. Knowing how much stocks can fall, and how long recoveries can take, helps you invest with realistic expectations.',
  sections: [
    {h: 'Volatility and drawdowns', blocks: [
      {p: '**Volatility** is how much a price moves up and down. Stocks are more volatile than bonds or cash. A **drawdown** is a fall from a previous peak; broad stock markets have at times fallen by a third or more, and single stocks can fall much further or go to zero. Recovering from a loss takes a larger percentage gain: after a 50% drop, the price must rise 100% to get back to where it started.'},
      {calc: {title: 'Worked example: recovering from a drop (fictional)', given: ['A $10,000 holding falls 40%.'], steps: ['Value after the fall: 10,000 × 0.60 = $6,000.', 'Gain needed to recover: 4,000 ÷ 6,000 ≈ 66.7%.'], result: 'A 40% loss needs about a 67% gain just to break even.'}}
    ]},
    {h: 'Company risk, market risk and time', blocks: [
      {p: '**Company-specific risk** comes from one firm’s problems, such as a failed product or fraud; diversification across many stocks greatly reduces it. **Market risk** affects nearly all stocks at once, such as a recession, and cannot be diversified away. Because stock prices can fall sharply in the short run, money needed within a few years is usually kept out of stocks, while long-term money can ride out declines. Past returns do not guarantee future results.'},
      chk('A stock falls 50%. What gain is needed to return to its starting price?', '100%', ['50%', '25%', '200%'], ['A 50% gain on the lower price recovers only half the loss.', '25% leaves the price well below where it began.', '200% would triple the lower price, far beyond the start.'], 'Half the original value must double to get back, which is a 100% gain.')
    ]}
  ],
  terms: [['Volatility', 'How much a price moves up and down.'], ['Drawdown', 'A decline from a previous peak.'], ['Company-specific risk', 'Risk from one firm’s problems, reduced by diversification.']],
  recap: ['Stocks are volatile and can fall sharply.', 'Losses need larger gains to recover.', 'Diversify away company risk; match stocks to long horizons.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What does a drawdown measure?', 'A fall from a peak', ['A dividend payment', 'A rise from a low', 'A trading fee'], 'A drawdown is the decline from a previous high.'),
    q('F', 'concept', 'Which risk can diversification across many stocks greatly reduce?', 'Company-specific risk', ['Market risk', 'Inflation everywhere', 'All risk'], 'Spreading money across firms limits damage from any one company’s problems.'),
    c('A', 'A $8,000 holding falls 25%. What is it worth after the fall?', 'product', [8000, 0.75], 'usd', [2000, 7975, 10000], ok => `Multiply by 1 − 0.25: 8,000 × 0.75 = ${ok}.`),
    c('A', 'A stock falls from $50 to $30. What percent gain gets it back to $50?', 'pctChange', [30, 50], 'pct1', [40, 20, 60], ok => `Divide the $20 needed by the $30 low: 20 ÷ 30 = ${ok}.`),
    q('A', 'scenario', 'Tia needs her money for a down payment in 18 months. Should it be in stocks?', 'Probably not', ['Yes, all of it', 'Yes, one stock', 'Only small-caps'], 'Stocks can fall sharply in the short run, which suits long horizons better.'),
    q('A', 'scenario', 'A whole market falls in a recession. Which risk is this?', 'Market risk', ['Company risk', 'Dividend risk', 'Split risk'], 'Broad declines that hit nearly all stocks are market risk.'),
    q('N', 'reasoning', 'Why do stocks usually offer higher expected returns than cash?', 'To pay for bearing risk', ['They are guaranteed', 'They are insured', 'Laws require it'], 'Investors demand extra expected return for accepting volatility and losses.'),
    q('N', 'reasoning', 'Why does a 50% loss need a 100% gain to recover?', 'The gain starts from less', ['Fees double', 'Prices cap at 50%', 'Taxes take half'], 'The recovery is measured from the lower value, so it needs a bigger percent.')
  ]
},
{
  title: 'Owning Stocks Wisely', level: 'Analytical', minutes: 9,
  objectives: ['Apply diversification to a stock portfolio.', 'Avoid common stock-buying mistakes.', 'Choose between individual stocks and funds.'],
  intro: 'Understanding stocks is one thing; owning them well is another. A few habits, such as diversifying, keeping costs low, holding for the long term and avoiding emotional decisions, make a bigger difference than finding the perfect stock.',
  sections: [
    {h: 'Habits that help', blocks: [
      {p: 'Hold many companies, not a few, so one failure cannot sink your plan. Keep any single stock to a modest share of your portfolio. Invest money you will not need for years, and add regularly instead of trying to time the market. Watch costs, including spreads and fund fees. Reinvest dividends when you do not need the income. Rebalance occasionally when one holding grows too large.'},
      {calc: {title: 'Worked example: concentration risk (fictional)', given: ['Portfolio $20,000. Kai holds $8,000 in one stock.'], steps: ['Share in one stock: 8,000 ÷ 20,000 = 40%.', 'If that stock falls 50%, the loss is 4,000, or 20% of the portfolio.'], result: 'A single stock’s fall cuts the whole portfolio by a fifth.'}}
    ]},
    {h: 'Mistakes to avoid and funds versus stocks', blocks: [
      {p: 'Common mistakes include chasing recent winners, buying on tips or hype, selling in panic during declines, holding too much of an employer’s stock and trading too often. For many investors, broad **index funds** offer instant diversification at low cost; picking individual stocks takes research and time and usually adds risk. Some investors combine both: a diversified core in funds with a small portion in individual stocks they understand well.'},
      chk('Ola keeps 60% of her savings in her employer’s stock. What is the main risk?', 'Job and savings hit together', ['Too much diversification', 'Too many index funds', 'Paying no dividends'], ['Holding one company is the opposite of diversifying.', 'She holds few funds, not too many.', 'Dividends are not the main concern here.'], 'If the employer struggles, she could lose her job and much of her savings at once.')
    ]}
  ],
  terms: [['Concentration risk', 'Risk from holding too much in one investment.'], ['Rebalancing', 'Adjusting holdings back to target weights.'], ['Index fund', 'A fund that tracks a market index at low cost.']],
  recap: ['Diversify and keep single stocks modest.', 'Avoid hype, panic and over-trading.', 'Index funds give low-cost diversification.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is concentration risk?', 'Too much in one holding', ['Too many holdings', 'Paying low fees', 'Owning bonds'], 'Holding a large share in one investment ties results to its fate.'),
    q('F', 'concept', 'What does rebalancing do?', 'Restores target weights', ['Doubles returns', 'Removes all risk', 'Avoids all taxes'], 'Rebalancing trims what grew too large and adds to what shrank.'),
    c('A', 'One stock is $6,000 of a $24,000 portfolio. What share of the portfolio is it?', 'pctOf', [6000, 24000], 'pct1', [4, 40, 6], ok => `Divide the holding by the total: 6,000 ÷ 24,000 = ${ok}.`),
    c('A', 'A $30,000 portfolio holds $9,000 in one stock, which falls 40%. How much is lost?', 'product', [9000, 0.4], 'usd', [12000, 5400, 400], ok => `Multiply the holding by the drop: 9,000 × 0.40 = ${ok}.`),
    q('A', 'scenario', 'Ben buys a stock because it doubled last month. What mistake might this be?', 'Chasing winners', ['Diversifying', 'Rebalancing', 'Lowering costs'], 'Buying after big run-ups often means paying high prices on momentum.'),
    q('A', 'scenario', 'Markets drop 20% and Sue wants to sell everything though her goal is 25 years away. What applies?', 'Avoid panic selling', ['Sell all now', 'Borrow to buy', 'Switch to one stock'], 'Long-term money can ride out declines; panic selling locks in losses.'),
    q('N', 'reasoning', 'Why do many investors use index funds for their core holdings?', 'Cheap, broad diversification', ['They never fall', 'They are insured', 'They beat all stocks'], 'Index funds spread money across many companies at low cost.'),
    q('N', 'reasoning', 'Why is a big stake in your employer’s stock doubly risky?', 'Job and savings tied', ['It pays no dividends', 'Employers can sell it', 'It cannot be sold'], 'Trouble at the company could hit both your paycheck and your savings.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is the most a shareholder can usually lose?', 'The amount invested', ['Their whole net worth', 'Double the investment', 'The company’s debts'], 'Limited liability caps losses at what the shareholder paid.'),
  x(1, 'N', 'reasoning', 'Why are a company’s shares riskier than its bonds?', 'Owners are paid last', ['Bonds pay nothing', 'Shares are insured', 'Bonds have no limits'], 'Shareholders have a residual claim, behind lenders and bondholders.'),
  x(2, 'F', 'concept', 'Which shares usually get dividend priority?', 'Preferred', ['Common', 'Neither', 'Class B always'], 'Preferred dividends must be paid before common dividends.'),
  x(2, 'A', 'scenario', 'Kim wants a vote on the board and full growth potential. Which shares fit?', 'Common', ['Preferred', 'A bond', 'A CD'], 'Common stock usually carries votes and unlimited upside.'),
  x(3, 'F', 'concept', 'How do most shareholders vote?', 'By proxy', ['In person only', 'Through the SEC', 'They cannot vote'], 'Proxy voting lets shareholders vote without attending the meeting.'),
  x(3, 'N', 'reasoning', 'Why read a company’s proxy statement?', 'To see pay and proposals', ['To get your dividend', 'To file taxes', 'To place trades'], 'The proxy explains board nominees, executive pay and items up for vote.'),
  xc(4, 'A', 'A stock bought at $60 is $63 after a year and paid $1.80 in dividends. What is the total return?', 'pctOf', [4.8, 60], 'pct1', [5, 3, 10], ok => `Total gain is 3 + 1.80 = $4.80, and 4.80 ÷ 60 = ${ok}.`),
  x(4, 'F', 'concept', 'What is total return?', 'Price change plus dividends', ['Dividends only', 'Price only', 'Fees plus taxes'], 'Total return counts both price movement and dividends.'),
  xc(5, 'A', 'A stock pays $2.40 a year and trades at $80. What is its dividend yield?', 'dividendYield', [2.4, 80], 'pct1', [33.3, 2.4, 0.3], ok => `Divide the dividend by the price: 2.40 ÷ 80 = ${ok}.`),
  x(5, 'A', 'scenario', 'Ed buys a stock on the ex-dividend date. Who gets the upcoming dividend?', 'The seller', ['Ed', 'Both, split evenly', 'Nobody'], 'Buyers on or after the ex-date do not receive the declared dividend.'),
  xc(6, 'A', 'You own 90 shares at $150 before a 3-for-1 split. About what is the new price?', 'ratio', [150, 3], 'usd', [450, 147, 30], ok => `Divide the price by the split ratio: 150 ÷ 3 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why doesn’t a stock split make shareholders richer?', 'Value is just divided', ['Prices always rise', 'Splits pay dividends', 'Taxes fall'], 'More shares at a proportionally lower price leave total value unchanged.'),
  xc(7, 'A', 'A stock trades at $90 with EPS of $4.50. What is its P/E?', 'pe', [90, 4.5], 'num1', [405, 0.05, 85.5], ok => `P/E divides the share price by EPS: 90 ÷ 4.50 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why is P/E meaningless for a company with losses?', 'Earnings are negative', ['Its price is zero', 'P/E is banned', 'Dividends are high'], 'Dividing by negative earnings does not give a usable valuation.'),
  x(8, 'F', 'concept', 'Which style describes firms expected to grow earnings quickly?', 'Growth', ['Value', 'Income', 'Preferred'], 'Growth stocks are priced for fast earnings growth.'),
  x(8, 'A', 'scenario', 'Interest rates jump. Which sector is often sensitive to that?', 'Utilities', ['Toy makers', 'Video games', 'Fast food'], 'Utilities borrow heavily and are valued for steady dividends, so rates matter.'),
  xc(9, 'A', 'A stock falls from $80 to $40. What percent gain returns it to $80?', 'pctChange', [40, 80], 'pct1', [50, 40, 200], ok => `Divide the $40 needed by the $40 low: 40 ÷ 40 = ${ok}.`),
  x(9, 'F', 'concept', 'Which risk cannot be removed by owning many stocks?', 'Market risk', ['Company risk', 'Fraud at one firm', 'One product failing'], 'Broad declines affect nearly all stocks together.'),
  x(10, 'A', 'scenario', 'Raj holds 70% of his savings in one stock. What is his biggest risk?', 'Concentration', ['Too much diversity', 'Low fees', 'Too many funds'], 'One company’s trouble could cut most of his savings.'),
  x(10, 'N', 'reasoning', 'Why can index funds suit beginners?', 'Low-cost diversification', ['Guaranteed gains', 'No price swings', 'FDIC insurance'], 'They hold many companies cheaply without stock-picking research.')
];

module.exports = {unit: 12, tier: 'compact', status: 'complete', title: 'Understanding Stocks', lessons, exam, sources: SRC};
