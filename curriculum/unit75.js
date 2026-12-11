/* Unit 75: International Investing (compact tier, plain-language standard). Economy block (71–75).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Diversification, asset allocation and rebalancing (Investor.gov, Beginners' Guide to Asset Allocation,
     Diversification, and Rebalancing; Investor.gov, Asset Allocation and Diversification).
   - Fund costs compound over time and differ between funds (Investor.gov, Mutual Fund and ETF Fees and Expenses;
     Investor.gov, Index Funds bulletin; Investor.gov, ETFs).
   Source gap: no primary source on international investing, ADRs or foreign dividend withholding is in the library.
   Developed/emerging/frontier groupings, ADRs, home bias and withholding are taught as standard definitions; the
   foreign tax credit is described qualitatively with a pointer to IRS guidance or a tax professional. All weights,
   fees, withholding rates and returns are fictional, and no named country forecasts or index weights are quoted. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'alloc', 'fundFees', 'indexFunds', 'etf', 'risk', 'mf');

const lessons = [
{
  title: 'Why Invest Internationally', level: 'Foundational', minutes: 5,
  objectives: ['Explain why investors look beyond their home market.', 'Name the extra risks of investing abroad.', 'Avoid assuming any region will always lead.'],
  intro: 'Most of the world’s companies and economic output sit outside any single country. This unit explains why investors look abroad, the main ways they do it, and the extra risks and costs that come with investing in other markets.',
  sections: [
    {h: 'The case for looking abroad', blocks: [
      {p: 'Investing only in your home country ties your future to one economy, one currency and one set of companies. **International investing** means owning shares or bonds of companies and governments in other countries, usually through funds. The main reason is **diversification**: different economies grow at different times, face different problems and have different mixes of industries. When one region struggles, another may do better, so a portfolio spread across countries can be steadier than one that relies on a single market. International investing also gives access to companies and industries that may be small or missing at home. None of this guarantees higher returns. Over some long periods home markets have beaten foreign ones, and over others the reverse has happened; no one can reliably predict which will lead next.'},
      {table: {head: ['Reason', 'What it means', 'Caution'], rows: [['Diversification', 'Spread across economies', 'Markets can fall together in crises'], ['Opportunity', 'Firms and industries not found at home', 'Different rules and risks'], ['Currency mix', 'Exposure to other currencies', 'Currency moves add swings']]}}
    ]},
    {h: 'Benefits come with trade-offs', blocks: [
      {p: 'International investing brings risks that a home-only investor does not face. **Currency risk** means returns change when exchange rates move, as Unit 74 showed. **Political risk** covers changes in laws, taxes or government stability. Some markets publish less information, use different accounting standards or trade in small volumes, which can make shares harder to value or to sell. Costs are often higher too: international funds tend to charge more than broad US index funds. A sensible approach weighs these trade-offs rather than ignoring them or avoiding foreign markets entirely. Many diversified investors hold some international exposure through low-cost, broad funds, with the size of that slice set by their goals and comfort with risk rather than by whichever region did best recently.'},
      chk('A fictional $50,000 portfolio has $12,500 in international funds. What share is that?', '25%', ['20%', '12.5%', '400%'], ['That is not 12,500 ÷ 50,000 at all.', 'That uses the dollar figure as a percent.', 'That divides 50,000 by 12,500 instead.'], 'Divide international holdings by the total: 12,500 ÷ 50,000 = 25% of the portfolio.')
    ]}
  ],
  terms: [['International investing', 'Owning assets of companies or governments in other countries.'], ['Home market', 'The financial market in your own country.'], ['Political risk', 'Risk from changes in a country’s laws or government.']],
  recap: ['Looking abroad spreads risk across economies.', 'No region leads forever.', 'Foreign investing adds currency, political and cost risks.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is the main reason investors add international holdings?', 'Diversification across economies', ['To guarantee higher returns than home markets', 'To avoid every kind of investment risk', 'To remove all currency exposure from a portfolio'], 'Spreading money across economies reduces reliance on any one market.'),
    q('F', 'concept', 'Which risk does international investing add that home-only investing avoids?', 'Currency risk', ['The risk that home shares can fall in price', 'Inflation risk at home over time', 'The risk of paying any fees at all'], 'Returns from foreign assets change when exchange rates move against your currency.'),
    c('A', 'A $45,000 portfolio holds $9,000 abroad. What share is international?', 'pctOf', [9000, 45000], 'pct1', [9, 80, 500], ok => `Divide foreign holdings by the total: 9,000 ÷ 45,000 = ${ok} of the portfolio.`),
    c('A', 'You plan 30% international in a $25,000 portfolio. How many dollars is that?', 'share', [25000, 30], 'usd', [30000, 17500, 2500], ok => `Take 30% of the total: 25,000 × 0.30 = ${ok} for international funds.`),
    q('A', 'scenario', 'Home shares lagged foreign shares for five years. What should a long-term investor conclude?', 'Leadership changes; no one can predict it', ['Foreign shares will lead for the next five years too', 'Sell all home shares and move everything abroad now', 'Home shares are now certain to catch up very soon'], 'Regional leadership shifts over time, so chasing the recent winner is risky.'),
    q('A', 'scenario', 'A friend says foreign markets are too risky to own at all. What is a balanced reply?', 'Some exposure can lower overall risk', ['Foreign markets carry no extra risk of any kind', 'Only foreign markets are worth owning long term', 'Risk does not matter if you hold for one year'], 'Adding different economies can smooth a portfolio despite their extra risks.'),
    q('N', 'reasoning', 'Why can adding a riskier foreign market lower a portfolio’s overall swings?', 'It doesn’t always move with home shares', ['Riskier assets always reduce total risk', 'Foreign shares never fall in price', 'Currency moves cancel every loss abroad'], 'Assets that move differently can offset each other within a mix.'),
    q('N', 'reasoning', 'Why might international funds cost more than broad US index funds?', 'Trading and research abroad cost more', ['Foreign funds must charge triple by law', 'US funds are run without any expenses', 'Fees rise whenever currencies fall'], 'Foreign markets can have higher trading, custody and research costs for funds.')
  ]
},
{
  title: 'Developed and Emerging Markets', level: 'Foundational', minutes: 5,
  objectives: ['Tell developed, emerging and frontier markets apart.', 'Describe the extra swings of emerging markets.', 'Explain why fast growth does not guarantee returns.'],
  intro: 'Investors and index providers sort countries into broad groups based on how large, wealthy and open their markets are. These groups help explain why some international funds swing much more than others.',
  sections: [
    {h: 'Three broad groups', blocks: [
      {p: '**Developed markets** are large, wealthy economies with established stock exchanges, strong legal systems and heavy trading. **Emerging markets** are economies that are growing and industrialising, with financial systems that are still developing. **Frontier markets** are smaller and earlier-stage still, often with little trading and limited information. Index providers decide which group a country belongs to using factors such as income, market size, ease of trading and openness to foreign investors. Their lists can differ from one provider to another and change over time as countries develop. A fund labelled “emerging markets” therefore depends on whose list it follows, which is one more reason to read what a fund actually holds rather than relying on its name.'},
      {table: {head: ['Group', 'Typical features', 'Main risks'], rows: [['Developed', 'Large, established markets', 'Slower growth'], ['Emerging', 'Faster-growing, developing markets', 'Bigger swings, political risk'], ['Frontier', 'Small, early-stage markets', 'Hard to trade, little information']]}}
    ]},
    {h: 'Growth is not the same as returns', blocks: [
      {p: 'It is tempting to think the fastest-growing economies must give the best share returns, but the link is weak. Share prices may already reflect high hopes, so even strong growth can disappoint. New companies may capture much of the growth, existing firms may issue many new shares, and some large listed companies may be partly state-owned. Emerging markets have also tended to swing more than developed ones, with deeper falls in bad years and sharper rebounds in good ones. In a fictional bad year, an emerging fund might fall 30% while a developed fund falls 15%. That is why many investors keep emerging markets as a smaller slice of the international part of a portfolio, sized so the swings are bearable.'},
      chk('A fictional emerging fund falls 30% from $10,000. What is it worth after the fall?', '$7,000', ['$3,000', '$13,000', '$9,700'], ['That is the loss, not what remains.', 'That adds the fall instead of subtracting.', 'That takes 3% instead of 30% off.'], 'Subtract 30% of the value: 10,000 × (1 − 0.30) = $7,000 left after the fall.')
    ]}
  ],
  terms: [['Developed market', 'A large, established economy with deep, well-regulated markets.'], ['Emerging market', 'A faster-growing economy with a developing financial system.'], ['Frontier market', 'A small, early-stage market that is often hard to trade.']],
  recap: ['Developed markets are larger and more established.', 'Emerging markets can grow faster but swing more.', 'Fast economic growth does not guarantee high returns.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which best describes a developed market?', 'A large, established, well-regulated market', ['A small market that is often hard to trade at all', 'Any market that grew fast in the past year alone', 'A market that never falls in a recession'], 'Developed markets are large, wealthy and heavily traded with strong legal systems.'),
    q('F', 'concept', 'What is a frontier market?', 'A small, early-stage market', ['The largest market in each continent today', 'A market for trading only currencies', 'A market located on a national border'], 'Frontier markets are smaller and less developed than emerging markets.'),
    c('A', 'An emerging fund worth $8,000 falls 25%. What is it worth after the fall?', 'share', [8000, 75], 'usd', [2000, 10000, 7800], ok => `Keep 75% of the value: 8,000 × 0.75 = ${ok} after the fall.`),
    c('A', 'A fund rises from $6,000 to $7,500 in a strong year. What is the percentage gain?', 'pctChange', [6000, 7500], 'pct1', [20, 1500, 125], ok => `Divide the gain by the start: 1,500 ÷ 6,000 = ${ok} for the year.`),
    q('A', 'scenario', 'A country’s economy grew fast, but its shares returned little. What could explain it?', 'Prices already reflected high hopes', ['Economic growth always lifts shares by law', 'Its shares were not affected by any profits', 'Fast growth makes every company more profitable'], 'Expensive starting prices and new share issues can leave little for shareholders.'),
    q('A', 'scenario', 'An investor wants only the fastest-growing economies. What risk should they weigh?', 'Bigger swings and political risk', ['That slow economies always do better than fast ones', 'No risk, since growth guarantees good returns', 'Lower risk than any developed market offers'], 'Fast-growing markets often come with deeper falls and less stable politics.'),
    q('N', 'reasoning', 'Why might index providers move a country from emerging to developed?', 'Its markets became larger and more open', ['Its shares rose sharply for one single month last year', 'It asked to join a different continent', 'Its currency stayed exactly the same'], 'Classification follows market size, trading ease and openness to foreign investors.'),
    q('N', 'reasoning', 'Why do emerging market shares often swing more than developed ones?', 'Less stable politics and thinner trading', ['They are always run by the same government', 'Their share prices are set once a year only', 'They have more rules than developed markets do'], 'Political shocks and lighter trading can make prices move further and faster.')
  ]
},
{
  title: 'Ways to Invest Abroad', level: 'Applied', minutes: 5,
  objectives: ['Compare international, global and single-country funds.', 'Explain what an ADR is.', 'Read a fund label carefully.'],
  intro: 'There are several routes to owning foreign companies, from broad funds to single shares traded in dollars. Each route gives a different mix of breadth, cost and risk, so knowing what you own matters.',
  sections: [
    {h: 'Funds, ADRs and global firms', blocks: [
      {p: 'The simplest route for most people is a fund. **International funds** (often called “ex-US” funds in the US) hold many companies outside the home country. **Global** or **world** funds hold home and foreign companies together. Regional and **single-country funds** are narrower and so more concentrated. Another route is the **American depositary receipt (ADR)**, a certificate traded on a US exchange that represents shares of a foreign company and is priced in dollars. ADRs make trading easier, but the company’s business and share value are still tied to its home economy and currency, so foreign risks remain. Finally, many US companies earn revenue abroad, which gives some indirect exposure but leaves out the many firms listed only in other countries.'},
      {table: {head: ['Route', 'What you own', 'Note'], rows: [['International fund', 'Many foreign companies', 'Broad and simple'], ['Global fund', 'Home and foreign firms', 'Check the home share'], ['Single-country fund', 'One country’s shares', 'Concentrated'], ['ADR', 'One foreign firm, in dollars', 'Currency risk remains']]}}
    ]},
    {h: 'Reading the label', blocks: [
      {p: 'Fund names are a starting point, not a full description. “International” usually excludes the home country, while “global” usually includes it, sometimes as the largest part of the fund. Before buying, look at the fund’s fact sheet and prospectus: which regions and countries it holds, how many companies, which index it tracks, its expense ratio, and whether it hedges currency. Two funds with almost identical names can hold very different mixes, for example one with emerging markets and one without. Practice comparing two fictional fund fact sheets side by side, writing down the home-country share, the number of holdings and the yearly cost. That habit turns a vague label into a clear picture of what you would actually own.'},
      chk('A global fund holds 60% US shares. What share of the fund is outside the US?', '40%', ['60%', '160%', '6%'], ['That is the US share, not the rest.', 'That adds the two instead of subtracting.', 'That moves the decimal point wrongly.'], 'Subtract the US share from the whole fund: 100% − 60% = 40% held abroad.')
    ]}
  ],
  terms: [['Global fund', 'A fund holding both home and foreign companies.'], ['ADR', 'A US-traded certificate representing shares of a foreign company.'], ['Single-country fund', 'A fund holding shares from just one country.']],
  recap: ['Broad funds are the simplest route abroad.', 'ADRs trade in dollars but keep foreign risks.', 'Read holdings, not just the fund name.'],
  sources: [SRC.etf, SRC.mf],
  quiz: [
    q('F', 'concept', 'What does an American depositary receipt (ADR) represent?', 'Shares of a foreign company', ['A US government bond sold to foreign buyers', 'A currency held in an American bank account', 'A fund holding only American companies'], 'An ADR is a US-traded certificate standing for shares of a foreign firm.'),
    q('F', 'concept', 'What does a “global” fund usually hold that an “international” fund does not?', 'Home-country shares', ['Only foreign government bonds and gold', 'Only companies from emerging markets', 'No shares at all, only cash deposits'], 'Global funds usually include the home country; international funds usually exclude it.'),
    c('A', 'A global fund holds 55% US shares. What share of it is outside the US?', 'diff', [100, 55], 'pct1', [55, 155, 5.5], ok => `Subtract the US share from the whole fund: 100 − 55 = ${ok} outside the US.`),
    c('A', 'One ADR equals 2 foreign shares worth $18 each in dollars. Roughly what is the ADR worth?', 'product', [2, 18], 'usd', [18, 9, 20], ok => `Multiply shares per ADR by their dollar value: 2 × $18 = ${ok}, roughly.`),
    q('A', 'scenario', 'Two funds are both called “International Equity”. What should you check?', 'Holdings, costs and regions', ['Only the fund’s name and logo on the website', 'Just last month’s return and nothing else', 'Whether the name sounds the most exciting'], 'Similar names can hide very different holdings, costs and country mixes.'),
    q('A', 'scenario', 'You own only US multinationals for foreign exposure. What is the limit?', 'You miss firms listed only abroad', ['Multinationals are never affected by events abroad', 'US multinationals cannot earn foreign revenue', 'There is no limit; it fully diversifies you'], 'Many foreign companies are only listed in their home markets.'),
    q('N', 'reasoning', 'Why does an ADR still carry currency risk though priced in dollars?', 'The firm’s value is set in its home currency', ['ADRs are secretly priced in euros', 'Dollar prices change only at year-end', 'US exchanges convert ADRs every hour by rule'], 'If the home currency falls, the underlying shares are worth fewer dollars.'),
    q('N', 'reasoning', 'Why is a single-country fund riskier than a broad international fund?', 'All its eggs are in one economy', ['It holds more companies than broad funds', 'It is protected from currency changes', 'Single-country funds cannot fall in price'], 'One country’s crisis hits the whole fund when it holds nothing else.')
  ]
},
{
  title: 'Home Bias', level: 'Applied', minutes: 5,
  objectives: ['Define home bias.', 'Explain why some home tilt is reasonable.', 'Spot when home bias becomes concentration.'],
  intro: 'Investors around the world tend to hold far more of their own country’s shares than its share of global markets. Some of this tilt makes sense, but too much can leave a portfolio tied to one economy.',
  sections: [
    {h: 'What home bias is', blocks: [
      {p: '**Home bias** is the tendency to hold much more of your home country’s assets than that country’s share of world markets. Reasons include familiarity with local brands, lower costs, simpler taxes and the fact that you spend in your home currency. Some tilt is sensible: money you will spend at home carries no currency risk if it stays at home, and bonds in particular are often kept mainly in the home currency. The problem comes when the tilt becomes extreme. In a fictional example, a country makes up 4% of world stock markets, yet a local investor holds 80% of their shares there. That investor’s savings, job and home all depend on the same economy, so one local downturn could hit everything at once.'},
      {table: {head: ['Reason for home tilt', 'Reasonable?', 'Watch out for'], rows: [['Spending in home currency', 'Often yes', 'Applies most to bonds and cash'], ['Lower costs and simpler taxes', 'Partly', 'Gaps are often small today'], ['Familiar company names', 'No', 'Familiar is not diversified']]}}
    ]},
    {h: 'How much is reasonable', blocks: [
      {p: 'There is no single right amount of international exposure. Each country’s share of world markets is one reference point, but goals, costs, taxes and spending currency all matter, and many investors deliberately hold less abroad than world weights. What matters most is choosing on purpose rather than by habit. Write your home and international targets in your plan, using broad funds for each part, and rebalance when they drift. Be wary of switching targets after a few good or bad years, because that usually means chasing performance. Practice by calculating how many times your home share exceeds your country’s world weight; a large number is a prompt to review whether that concentration is a deliberate choice or an accident.'},
      chk('A country is 4% of world markets; you hold 80% there. How many times its weight is that?', '20 times', ['76 times', '4 times', '320 times'], ['That subtracts instead of dividing.', 'That repeats the world weight only.', 'That multiplies 80 by 4 instead.'], 'Divide your home share by its world weight: 80 ÷ 4 = 20 times its weight.')
    ]}
  ],
  terms: [['Home bias', 'Holding far more home-country assets than world weights suggest.'], ['World weight', 'A country’s share of global market value.'], ['Concentration', 'Having a large share of money in one place.']],
  recap: ['Most investors tilt toward home.', 'Some tilt is reasonable, extreme tilt is risky.', 'Set targets on purpose and rebalance.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does the term home bias describe for investors?', 'Favouring home-country assets heavily', ['Owning a house instead of shares', 'Preferring funds that invest abroad', 'Investing only in real estate near home'], 'Home bias means holding far more home assets than world weights.'),
    q('F', 'concept', 'Why do many investors keep some tilt toward home assets?', 'They spend in their home currency', ['Home shares never fall in price', 'Foreign shares are illegal for most people to own', 'Home funds always cost nothing'], 'Matching spending currency removes currency risk for money used at home.'),
    c('A', 'A country is 3% of world markets and you hold 60% there. How many times its weight is that?', 'ratio', [60, 3], 'int', [57, 180, 3], ok => `Divide your home share by the world weight: 60 ÷ 3 = ${ok} times.`),
    c('A', 'You hold $36,000 at home and $4,000 abroad. What share is at home?', 'pctOf', [36000, 40000], 'pct1', [10, 11.1, 36], ok => `Divide home holdings by the total: 36,000 ÷ 40,000 = ${ok} at home.`),
    q('A', 'scenario', 'An investor holds 100% home shares because they know the names. What fits?', 'Familiarity is not diversification', ['Known names are always the safest bets', 'Recognisable brands never lose money', 'Holding one country removes all risk'], 'Familiar companies still share one economy’s risks.'),
    q('A', 'scenario', 'You decide on 25% international. Home shares surge to 85% of the mix. What fits?', 'Rebalance back toward your plan', ['Sell all foreign funds since home is winning', 'Never rebalance once a plan has been set', 'Change the plan to match recent returns'], 'Rebalancing restores the mix you chose before markets moved.'),
    q('N', 'reasoning', 'Why can extreme home bias raise risk for someone who works in that country?', 'Job and savings ride on one economy', ['Home shares always rise in recessions', 'Workers are taxed on foreign holdings only', 'Their wages are paid in foreign currency'], 'A local downturn could hit both income and investments together.'),
    q('N', 'reasoning', 'Why is a country’s share of world markets only a reference point?', 'Goals, costs and currency needs differ', ['World weights never change over time', 'Every investor is required to match it exactly', 'It is set by law for each investor'], 'Personal circumstances can justify holding more or less than world weights.')
  ]
},
{
  title: 'Costs of International Funds', level: 'Applied', minutes: 5,
  objectives: ['Compare expense ratios across fund types.', 'Calculate yearly fund costs.', 'Explain why small fee gaps matter.'],
  intro: 'International funds, especially emerging-market and actively managed ones, often cost more than broad home-market index funds. Because fees come out every year, comparing them carefully is one of the easiest wins available.',
  sections: [
    {h: 'What you pay', blocks: [
      {p: 'A fund’s **expense ratio** is its yearly cost as a share of the money invested, taken out of the fund’s assets. International funds often charge more than broad US index funds because trading, holding and researching shares abroad can cost more. In a fictional comparison, a broad US index fund charges 0.05%, a broad international index fund 0.15%, and an active emerging-market fund 1.2%. On $10,000, those are $5, $15 and $120 a year. Funds also face trading costs and bid-ask spreads that do not appear in the expense ratio, and these can be larger in small foreign markets. Fees are charged whether the fund rises or falls, so they are a certain cost set against uncertain returns.'},
      {table: {head: ['Fund (fictional)', 'Expense ratio', 'Yearly cost on $10,000'], rows: [['Broad US index', '0.05%', '$5'], ['Broad international index', '0.15%', '$15'], ['Active emerging markets', '1.2%', '$120']]}}
    ]},
    {h: 'Comparing funds fairly', blocks: [
      {p: 'Compare a fund with others in the same category: an emerging-market fund with other emerging-market funds, not with a US index fund. Within a category, look at the index followed, the number of holdings and how closely the fund has tracked its index, then compare costs. Lower cost is one of the few advantages you know for certain in advance, because fees compound against you over decades in the same way returns compound for you. An active fund charging much more must beat its cheaper rivals by at least the fee gap just to match them, and many do not manage it over long periods. Practice by working out the yearly fee in dollars on your own fictional balance; seeing the number makes small percentages feel real.'},
      chk('A $20,000 fund holding charges 0.4% a year. What is the yearly fee in dollars?', '$80', ['$8', '$800', '$50'], ['That takes 0.04% instead of 0.4%.', 'That takes 4% instead of 0.4%.', 'That is a guess, not 0.4% of the total.'], 'Take 0.4% of the balance: 20,000 × 0.004 = $80 a year in fees.')
    ]}
  ],
  terms: [['Expense ratio', 'A fund’s yearly cost as a share of assets.'], ['Active fund', 'A fund whose managers pick holdings to try to beat an index.'], ['Fund category', 'A group of funds with similar holdings and goals.']],
  recap: ['International funds often cost more.', 'Turn percentages into dollars.', 'Compare funds within the same category.'],
  sources: [SRC.fundFees, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'In an international fund, what does the expense ratio show?', 'Yearly costs as a share of assets', ['The share of holdings outside the US', 'How much the currency moved this year', 'The fund’s return last year after tax'], 'The expense ratio is the yearly cost taken from the fund’s assets.'),
    q('F', 'concept', 'How do international fund costs often compare with broad US index funds?', 'They are often higher', ['They are always exactly zero for everyone', 'They are set equal by government rule', 'They are always lower than US funds'], 'Trading and research abroad often make international funds cost more.'),
    c('A', '$15,000 sits in a fund charging 0.6% a year. What is the yearly fee?', 'share', [15000, 0.6], 'usd', [9, 900, 60], ok => `Take 0.6% of the balance: 15,000 × 0.006 = ${ok} a year in fees.`),
    c('A', 'Fund A charges 0.75% and Fund B 0.15% a year. How much lower is B’s fee?', 'diff', [0.75, 0.15], 'pct2', [0.9, 0.15, 0.75], ok => `Subtract the fees: 0.75 − 0.15 = ${ok} a year less with Fund B.`),
    q('A', 'scenario', 'Two similar international index funds differ only in cost. Which fits best?', 'Pick the lower-cost fund', ['Pick the one with the higher fee for quality', 'Pick whichever has the longer fund name', 'Split money equally to be safe from fees'], 'With the same holdings, the cheaper fund keeps more of the return.'),
    q('A', 'scenario', 'An active emerging fund charges 1.5% after a great year. What should you weigh?', 'Whether the fee is likely to be earned', ['Nothing, since great years always repeat', 'Only the logo and the fund manager’s fame', 'The fee never matters for long-term results'], 'One great year says little about beating cheaper funds after fees.'),
    q('N', 'reasoning', 'Why do small yearly fee gaps matter over decades?', 'Fees compound against your returns', ['Fees are charged only once at the start', 'Fees shrink as balances grow larger', 'Fees are refunded after ten years'], 'Each year’s fee also removes the growth that money would have earned.'),
    q('N', 'reasoning', 'Why compare an international fund with funds in the same category?', 'Costs and risks differ by category', ['All funds have the same costs anyway', 'Categories are chosen for colour only', 'Different categories have identical returns'], 'Like-for-like comparison shows whether a fund is cheap for what it does.')
  ]
},
{
  title: 'Political and Market Risks Abroad', level: 'Applied', minutes: 5,
  objectives: ['Name political, liquidity and disclosure risks.', 'Explain capital controls.', 'Use breadth to limit single-country shocks.'],
  intro: 'Beyond currency moves, foreign markets carry risks from governments, thin trading and weaker disclosure. Knowing these risks helps you decide how much to hold and how to spread it.',
  sections: [
    {h: 'Risks beyond currency', blocks: [
      {p: '**Political risk** includes sudden changes in laws, taxes or government, and in extreme cases the seizure of company assets. Some governments use **capital controls**, which limit money moving in or out of the country, and that can trap foreign investors’ funds. **Liquidity risk** means shares may be hard to sell quickly without accepting a much lower price, which shows up as wide bid-ask spreads in thinly traded markets. **Disclosure risk** arises where accounting standards are weaker or companies publish less, so problems may stay hidden longer. Sanctions and trading halts can also stop investors from buying or selling. These risks tend to be larger in emerging and frontier markets, though developed markets are not free of them.'},
      {table: {head: ['Risk', 'What it looks like', 'Typical response'], rows: [['Political', 'Sudden law or tax changes', 'Spread across countries'], ['Capital controls', 'Limits on moving money out', 'Keep single-country slices small'], ['Liquidity', 'Wide spreads, slow sales', 'Prefer broad, liquid funds'], ['Disclosure', 'Less reliable information', 'Read fund documents']]}}
    ]},
    {h: 'Managing the risks', blocks: [
      {p: 'You cannot remove these risks, but you can limit how much any one of them can hurt. Broad international funds hold hundreds or thousands of companies across many countries, so a crisis in one country affects only a slice. Keeping riskier groups such as emerging or frontier markets to a modest share limits the damage when they fall. Avoid moving money into a country just after a big rally, and be cautious with concentrated single-country funds. In a fictional example, a fund spreads $10,000 evenly across 20 countries, so each holds $500; even a total loss in one country would cost 5% of the fund. Practice by asking, for each holding, what share of your portfolio could be hit by one country’s bad news.'},
      chk('A fund spreads $10,000 evenly across 20 countries. How much is in each country?', '$500', ['$200', '$2,000', '$5,000'], ['That divides by 50, not by 20.', 'That divides by 5, not by 20.', 'That divides by 2, not by 20.'], 'Divide the total by the number of countries: 10,000 ÷ 20 = $500 in each one.')
    ]}
  ],
  terms: [['Capital controls', 'Limits on moving money into or out of a country.'], ['Liquidity risk', 'The risk that an asset is hard to sell quickly at a fair price.'], ['Disclosure risk', 'The risk that important information is missing or unreliable.']],
  recap: ['Political, liquidity and disclosure risks add up abroad.', 'Breadth limits single-country shocks.', 'Keep riskier slices modest.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is a capital control?', 'A limit on moving money in or out', ['A rule that fixes share prices daily', 'A fee charged by every stock exchange', 'A limit on how many shares a firm issues'], 'Capital controls restrict money flowing into or out of a country.'),
    q('F', 'concept', 'What is liquidity risk in a small foreign market?', 'Shares may be hard to sell quickly', ['Shares always trade at the same price', 'Prices are guaranteed by the government', 'Every trade settles in under a second'], 'Thin trading can force sellers to accept lower prices or wait.'),
    c('A', 'A shock wipes out a holding worth 4% of your $50,000. How much is lost?', 'share', [50000, 4], 'usd', [200, 20000, 46000], ok => `Take 4% of the portfolio: 50,000 × 0.04 = ${ok}, a contained loss.`),
    c('A', 'A thinly traded share has a bid of $9.40 and an ask of $10.00. How wide is the spread?', 'diff', [10, 9.4], 'usd2', [9.4, 19.4, 0.06], ok => `Subtract the bid from the ask: 10.00 − 9.40 = ${ok}, a wide spread.`),
    q('A', 'scenario', 'A government suddenly limits foreign investors selling shares. What risk is this?', 'Political risk', ['Interest rate risk in US bond markets', 'Currency hedging cost for local savers', 'A normal fee charged by every fund'], 'Government action that traps or harms investors is political risk.'),
    q('A', 'scenario', 'A single-country fund makes up 30% of your portfolio. What fits?', 'Consider shrinking that concentration', ['Raise it to 60% to gain more upside', 'Nothing, since one country is diversified', 'Move all of it into one company there'], 'A large single-country slice exposes much of the portfolio to one shock.'),
    q('N', 'reasoning', 'Why can weaker disclosure rules raise risk for investors?', 'Problems may stay hidden longer', ['More rules always make shares cheaper', 'Disclosure only affects bond funds', 'Investors always see everything anyway'], 'With less reliable information, bad news can surface suddenly.'),
    q('N', 'reasoning', 'Why do broad international funds reduce the impact of one country’s crisis?', 'Each country is a small slice', ['Funds sell every share before a crisis', 'Crises never affect fund holdings at all', 'Broad funds own only government bonds'], 'Spreading across many countries limits how much one crisis can cost.')
  ]
},
{
  title: 'Foreign Taxes on Investment Income', level: 'Applied', minutes: 5,
  objectives: ['Explain dividend withholding tax.', 'Calculate a dividend after withholding.', 'Know when to check the foreign tax credit.'],
  intro: 'Many countries take tax from dividends paid to foreign investors before the money arrives. This lesson shows how withholding works, how it lowers income, and where to look for relief.',
  sections: [
    {h: 'How withholding works', blocks: [
      {p: 'When a foreign company pays a dividend to an investor in another country, its home government often keeps part of it as **withholding tax** before the money is paid out. Rates vary by country and can be reduced by tax treaties between countries. In a fictional example, a $1,000 dividend with 15% withheld arrives as $850. Funds holding foreign shares face the same withholding, which lowers the income they pass on. This is separate from any tax you owe at home. For US investors, foreign tax paid in a taxable account may qualify for a **foreign tax credit** or deduction on the US return, which can reduce double taxation. Funds that hold foreign shares usually report foreign tax paid on year-end tax forms.'},
      {table: {head: ['Step (fictional)', 'Amount'], rows: [['Dividend declared', '$1,000'], ['Withheld abroad (15%)', '−$150'], ['Received', '$850'], ['Possible US credit', 'Depends on IRS rules']]}}
    ]},
    {h: 'Accounts and records', blocks: [
      {p: 'Where you hold foreign investments can change the outcome. Foreign tax withheld inside a tax-advantaged account such as an IRA generally cannot be claimed as a credit, so that cost is simply lost, while in a taxable account a credit may be available. That is one reason some investors place part of their international funds in taxable accounts, though many other factors also matter. The rules are detailed and change over time, so check current IRS guidance or ask a tax professional rather than guessing. Keep the year-end forms your fund or broker sends, which show foreign tax paid. Practice by working out what a fictional dividend is worth after withholding, so the effect on income is clear before you compare funds.'},
      chk('A foreign company pays you a $400 dividend; 15% is withheld. How much arrives?', '$340', ['$60', '$385', '$460'], ['That is the tax withheld, not the rest.', 'That takes 15 dollars, not 15%.', 'That adds the tax instead of subtracting.'], 'Keep 85% of the dividend: 400 × 0.85 = $340 arrives after withholding.')
    ]}
  ],
  terms: [['Withholding tax', 'Tax kept by a country before a dividend is paid abroad.'], ['Tax treaty', 'An agreement between countries that can lower withholding rates.'], ['Foreign tax credit', 'A US tax credit that may offset some foreign tax paid.']],
  recap: ['Many countries withhold tax on dividends.', 'A credit may help in taxable accounts.', 'Check IRS guidance or a tax professional.'],
  sources: [SRC.mf, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is dividend withholding tax?', 'Tax taken before a dividend is paid out', ['A fee your broker charges for each trade', 'A tax only on selling shares at a loss', 'A refund paid to foreign investors yearly'], 'A country keeps part of the dividend before paying a foreign investor.'),
    q('F', 'concept', 'What can a US investor sometimes claim for foreign tax paid?', 'A foreign tax credit', ['A full refund from the foreign company', 'A larger dividend the next year', 'A cut in the fund’s expense ratio'], 'The credit can offset some foreign tax paid in a taxable account.'),
    c('A', 'A $600 foreign dividend has 10% withheld. How much is withheld?', 'share', [600, 10], 'usd', [540, 6, 660], ok => `Take 10% of the dividend: 600 × 0.10 = ${ok} withheld abroad.`),
    c('A', '$1,200 of foreign dividends lose 15% to withholding. How much do you receive?', 'share', [1200, 85], 'usd', [180, 1185, 1380], ok => `Keep 85% of the dividends: 1,200 × 0.85 = ${ok} after withholding.`),
    q('A', 'scenario', 'Your fund’s year-end tax form shows foreign tax paid. What fits?', 'Check if a credit applies', ['Ignore it since foreign tax never matters', 'Assume the fund has made a reporting error', 'Sell the fund at once to avoid future tax'], 'Foreign tax shown on the form may qualify for a credit or deduction.'),
    q('A', 'scenario', 'Rules on foreign tax credits confuse you. What is a sensible step?', 'Check IRS guidance or a tax professional', ['Guess the amounts and hope they turn out small enough', 'Stop investing abroad forever', 'Ask a stranger online to decide'], 'Tax rules are detailed, so official guidance or a professional is safest.'),
    q('N', 'reasoning', 'Why can foreign withholding cost more inside an IRA than a taxable account?', 'The credit generally can’t be used there', ['IRAs pay double foreign tax by rule', 'Foreign firms refuse to pay dividends to IRA owners', 'IRAs charge a fee on every dividend'], 'Without a usable credit, the tax withheld in an IRA is simply lost.'),
    q('N', 'reasoning', 'Why does withholding tax lower an investor’s yield from foreign shares?', 'Part of each dividend is kept abroad', ['Withholding raises the share price', 'It only applies to bond interest', 'Withholding tax is added back to the dividend later'], 'Less of each dividend arrives, so the income return is smaller.')
  ]
},
{
  title: 'Country and Sector Weights', level: 'Applied', minutes: 5,
  objectives: ['Explain market-value weighting by country.', 'Check combined exposure across funds.', 'Spot hidden sector concentration.'],
  intro: 'Broad funds are not spread evenly across countries or industries. Looking through your funds to see the real country and sector mix shows how diversified you actually are.',
  sections: [
    {h: 'How funds weight countries', blocks: [
      {p: 'Most broad international and global index funds weight each company by its **market value**, so countries with the largest stock markets get the biggest weights. A global fund can therefore be dominated by one or two countries, and a regional fund by a handful of very large companies. Sectors differ too: one country’s market may be heavy in banks, another in technology, another in energy or mining. That means two international funds with different country mixes can behave quite differently in the same year. Fund fact sheets list the top countries, sectors and holdings. Reading them, a habit called **look-through analysis**, shows what you actually own rather than what the fund name suggests.'},
      {table: {head: ['Fictional global fund', 'Weight'], rows: [['Largest country', '60%'], ['Next four countries', '20%'], ['All other countries', '20%'], ['Largest sector', '25%']]}}
    ]},
    {h: 'Adding up your exposure', blocks: [
      {p: 'Owning several funds can create overlap. If you hold a US fund and a global fund that is half US, your total US share is higher than either fund alone suggests. To find it, multiply each fund’s value by its US weight and add the results. In a fictional example, $6,000 in a US fund and $4,000 in a global fund that is 50% US give 6,000 + 2,000 = $8,000 in US shares, or 80% of the $10,000 total. The same method works for sectors. Checking combined exposure once or twice a year helps you spot when your portfolio has drifted into a heavier bet on one country or industry than you intended, so you can rebalance or simplify your fund line-up.'},
      chk('You hold $6,000 in a US fund and $4,000 in a global fund that is 50% US. What share is US?', '80%', ['60%', '50%', '100%'], ['That counts only the US fund itself.', 'That uses the global fund’s split alone.', 'That counts every single dollar as US.'], 'Add the US dollars: 6,000 + 2,000 = 8,000, and 8,000 ÷ 10,000 = 80% in US shares.')
    ]}
  ],
  terms: [['Market-value weighting', 'Sizing holdings by the market value of each company.'], ['Look-through analysis', 'Checking what your funds actually hold.'], ['Overlap', 'The same holdings appearing in more than one fund.']],
  recap: ['Big markets dominate market-value funds.', 'Sector mixes differ by country.', 'Add up exposure across all your funds.'],
  sources: [SRC.indexFunds, SRC.etf],
  quiz: [
    q('F', 'concept', 'How do most broad international index funds weight countries?', 'By market value', ['Equally, one share per country', 'By population size of each country', 'By alphabetical order of names'], 'Countries with larger stock markets get larger weights.'),
    q('F', 'concept', 'What is look-through analysis for funds?', 'Checking what the funds actually hold', ['Reading only the fund’s name', 'Watching the price chart each day', 'Counting how many separate funds you own in total'], 'Looking through to holdings shows your real country and sector mix.'),
    c('A', 'A $5,000 fund holding is 20% in one country. How many dollars is that?', 'share', [5000, 20], 'usd', [100, 4000, 25000], ok => `Take 20% of the holding: 5,000 × 0.20 = ${ok} in that country.`),
    c('A', '$8,000 in a US fund plus $2,000 in a global fund that is 60% US. What share is US?', 'pctOf', [9200, 10000], 'pct1', [80, 60, 86], ok => `Add the US dollars: 8,000 + 1,200 = 9,200, then 9,200 ÷ 10,000 = ${ok}.`),
    q('A', 'scenario', 'Your international fund is 40% one sector. What does this mean?', 'Your exposure is less spread than it looks', ['That sector is now guaranteed to outperform the rest', 'The fund holds no foreign shares', 'Sector weights never affect returns'], 'A large sector weight ties much of the fund to one industry.'),
    q('A', 'scenario', 'You own a US fund and a global fund. What should you check?', 'How much US you hold in total', ['Only the global fund’s logo and name', 'Whether the funds have similar colours', 'Nothing, since two funds are always diversified'], 'Overlap can make your combined US share larger than planned.'),
    q('N', 'reasoning', 'Why can a global index fund be dominated by one country?', 'That country has the largest markets', ['Index rules ban smaller countries', 'Each country pays to be included', 'The weights are set at random each year'], 'Market-value weighting gives the biggest markets the biggest weights.'),
    q('N', 'reasoning', 'Why can two countries’ markets behave differently in the same year?', 'Their sector mixes differ', ['Their exchanges use different colours', 'They always report profits late', 'Sector mix has no effect on returns'], 'A bank-heavy market and a tech-heavy market react to different news.')
  ]
},
{
  title: 'Sizing an International Allocation', level: 'Applied', minutes: 5,
  objectives: ['Set an international target on purpose.', 'Calculate a slice of a slice.', 'Use ranges to guide rebalancing.'],
  intro: 'Deciding how much to hold abroad is a personal choice built on goals, time and comfort with swings. This lesson turns that choice into numbers you can write into a plan and stick to.',
  sections: [
    {h: 'Choosing a target', blocks: [
      {p: 'Many investors set the international share as part of their stock allocation rather than of the whole portfolio. In a fictional plan, shares are 70% of the portfolio and 30% of those shares are international, so international shares are 0.70 × 0.30 = 21% of the total. The right number depends on your goals, time horizon, the currency you will spend in, costs and how you feel about extra swings. Money needed within a few years usually belongs in safer, home-currency assets, while long-term money can carry more international exposure. There is no universally correct target, and reasonable plans differ widely. What matters is choosing the number deliberately, writing it down and using broad, low-cost funds to fill it.'},
      {table: {head: ['Fictional plan', 'Share of shares', 'Share of total'], rows: [['US shares', '70%', '49%'], ['International shares', '30%', '21%'], ['Bonds and cash', '—', '30%']]}}
    ]},
    {h: 'Ranges and rebalancing', blocks: [
      {p: 'Markets move, so your international share will drift. A simple rule is to set a target with a range around it, such as 30% with a band from 25% to 35% of shares, and rebalance when the share leaves the band. Rebalancing means selling some of what has grown and adding to what has lagged, which feels uncomfortable but keeps risk where you chose it. Avoid changing the target because one region has done well or badly for a few years, which is a common way of buying high and selling low. Review the target itself only when your goals or circumstances change. Practice by calculating how far a fictional portfolio has drifted from its target and what trade would bring it back.'},
      chk('Shares are 70% of your portfolio, and 30% of shares are international. What share of the total?', '21%', ['30%', '40%', '100%'], ['That is the share of stocks only.', 'That subtracts 30 from 70 instead.', 'That adds 70 and 30 together.'], 'Multiply the two shares: 0.70 × 0.30 = 0.21, so 21% of the whole portfolio.')
    ]}
  ],
  terms: [['Target allocation', 'The planned share of money in each part of a portfolio.'], ['Rebalancing band', 'A range around a target that signals when to rebalance.'], ['Drift', 'A portfolio moving away from its targets as prices change.']],
  recap: ['Set the international share on purpose.', 'A slice of a slice: multiply the shares.', 'Rebalance when drift leaves your range.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What should mainly set the size of an international allocation?', 'Your goals, horizon and comfort', ['Last year’s best-performing region', 'A friend’s tip about one country', 'The country with the highest headline rate'], 'A target based on your own situation is easier to stick with.'),
    q('F', 'concept', 'In a plan, what does an allowed range for international shares do?', 'Signals when to rebalance', ['Fixes your returns at a set level', 'Stops all currency moves abroad', 'Prevents any loss in foreign funds'], 'Leaving the range is a clear, pre-agreed signal to rebalance.'),
    c('A', 'Shares are 80% of your $50,000, and 25% of shares go abroad. How many dollars is that?', 'share', [40000, 25], 'usd', [12500, 20000, 2000], ok => `Find the share slice, then 25%: 50,000 × 0.80 × 0.25 = ${ok}.`),
    c('A', 'Your 30% international target drifts to 36%. How many points over target is that?', 'diff', [36, 30], 'pct1', [66, 20, 1.2], ok => `Subtract the target from the actual share: 36 − 30 = ${ok} over target.`),
    q('A', 'scenario', 'International shares lagged for years. Your plan says 25%. What fits?', 'Keep to the plan and rebalance', ['Sell all foreign funds after the slump', 'Double foreign funds to chase a rebound', 'Change the target after each bad year'], 'Sticking to the plan avoids selling low after a weak stretch.'),
    q('A', 'scenario', 'An investor needs the money in two years. What fits for foreign shares?', 'Keep the risky slice small', ['Move it all into emerging-market shares', 'Borrow to buy more foreign shares now', 'Put everything into one foreign country'], 'Short-term money cannot wait out deep falls in foreign shares.'),
    q('N', 'reasoning', 'Why set an international target before markets move?', 'It avoids chasing recent returns', ['Targets guarantee higher returns later', 'Markets stop moving once targets are set', 'Brokers require it before any trade'], 'A target fixed in advance resists the pull of recent winners.'),
    q('N', 'reasoning', 'Why might someone spending in dollars hold less abroad than world weights?', 'Their spending is in home currency', ['Foreign shares never pay dividends', 'World market weights are always wrong for everyone', 'Foreign funds cannot be rebalanced'], 'Home-currency assets match future spending without currency risk.')
  ]
},
{
  title: 'Building a Global Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Combine home, international and bond funds.', 'Run a yearly portfolio review.', 'Apply the unit to a fictional plan.'],
  intro: 'This lesson puts the unit together into a simple, fictional global portfolio and a yearly review routine. TradeQuest practice uses US dollar prices only, so use these ideas as a learning exercise.',
  sections: [
    {h: 'A sample global plan', blocks: [
      {p: 'A global portfolio does not need many funds. A fictional example uses four: a broad US share fund, a broad developed-markets international fund, a small emerging-markets fund and a bond fund. Building it follows the steps from this unit: set goals and an overall stock-bond mix, choose the international share of stocks, pick broad, low-cost funds, decide whether to hedge currency on the bond slice, and consider which account holds which fund for tax reasons. In this sample, shares are 70% of the plan: 45% US, 20% international developed and 5% emerging, with 30% in bonds and cash. These numbers are not advice; they show how the pieces fit together into one written plan.'},
      {table: {head: ['Fictional fund', 'Target', 'Why it is there'], rows: [['Broad US shares', '45%', 'Core growth'], ['International developed', '20%', 'Diversification abroad'], ['Emerging markets', '5%', 'Growth, kept small'], ['Bonds and cash', '30%', 'Stability']]}}
    ]},
    {h: 'The yearly review', blocks: [
      {p: 'Once a year, or on another fixed schedule, review the plan. Check each fund’s share against its target and rebalance anything outside its range. Look through to the combined country and sector mix to catch overlap. Compare each fund’s costs with cheaper rivals in the same category. Note any foreign tax paid on year-end forms, and check guidance on credits. Finally, ask whether your goals or time horizon have changed; only then should targets change. A written plan and a fixed review date help you avoid reacting to headlines about one country or currency. Practice by reviewing the fictional plan above after a year in which emerging shares jumped and US shares slipped.'},
      chk('A plan holds 45% US shares, 20% international and 5% emerging. What share is left for bonds and cash?', '30%', ['70%', '25%', '35%'], ['That is the total in shares, not the rest.', 'That subtracts the 5% emerging slice twice.', 'That forgets to subtract the emerging 5%.'], 'Subtract every share slice from the whole: 100 − 45 − 20 − 5 = 30% for bonds and cash.')
    ]}
  ],
  terms: [['Global portfolio', 'A portfolio holding home and foreign assets together.'], ['Portfolio review', 'A scheduled check of targets, costs and holdings.'], ['Asset location', 'Choosing which account holds which investment.']],
  recap: ['A few broad funds can cover the world.', 'Review on a schedule, not on headlines.', 'Change targets only when your life changes.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'Which step comes first when building a global portfolio?', 'Set goals and an overall allocation', ['Pick the fund with the best last month', 'Choose the most exotic country available', 'Buy whatever is trending online today'], 'Goals and an overall mix guide every later choice.'),
    q('F', 'concept', 'Why use broad funds for international exposure?', 'Wide spread at low cost', ['They avoid every kind of currency risk', 'They guarantee beating US index funds', 'They hold only one country at a time'], 'Broad funds hold many countries and companies cheaply.'),
    c('A', 'A $30,000 plan puts 20% in international developed shares. How many dollars is that?', 'share', [30000, 20], 'usd', [24000, 600, 3000], ok => `Take 20% of the total: 30,000 × 0.20 = ${ok} for that fund.`),
    c('A', 'International funds grow from $9,000 to $10,800. What is the percentage gain?', 'pctChange', [9000, 10800], 'pct1', [18, 1800, 120], ok => `Divide the gain by the start: 1,800 ÷ 9,000 = ${ok} for the period.`),
    q('A', 'scenario', 'A sample plan holds foreign bonds unhedged. What might you reconsider?', 'Hedging the bond slice', ['Moving all bonds into emerging shares', 'Removing every US holding from the plan', 'Buying more bonds with borrowed money'], 'Currency swings can swamp bond income, so many hedge foreign bonds.'),
    q('A', 'scenario', 'A yearly review shows emerging shares at 12% vs a 5% target. What fits?', 'Trim back toward the target', ['Raise the target to match the gain', 'Buy more emerging shares to ride it', 'Ignore it since targets never matter'], 'Trimming the winner restores the risk level you chose.'),
    q('N', 'reasoning', 'Why write down the international part of your plan?', 'It keeps decisions steady in swings', ['Written plans remove all market risk', 'Brokers need it to open any account', 'It locks in returns for ten years'], 'A written plan makes it easier to ignore headlines and stick to targets.'),
    q('N', 'reasoning', 'Why is a global portfolio still able to lose money?', 'Markets can fall together', ['Global funds are protected by law', 'Diversification removes all losses', 'Foreign markets never fall in crises'], 'Diversification reduces risk, but broad falls still hit most markets.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is the main purpose of investing internationally?', 'Spreading risk across economies', ['Guaranteeing the highest possible returns', 'Removing every currency risk from a portfolio', 'Avoiding all fees on investments'], 'Different economies move differently, so spreading money reduces reliance on one.'),
  x(1, 'N', 'reasoning', 'Why can’t investors reliably pick which region will lead next decade?', 'Leadership shifts unpredictably', ['Regions always take turns in a fixed order', 'Past leaders always keep leading forever', 'Returns are fixed by global agreement'], 'Regional returns depend on many changing forces no one can forecast.'),
  xc(2, 'A', 'An emerging fund worth $12,000 falls 20%. What is it worth after the fall?', 'share', [12000, 80], 'usd', [2400, 14400, 11760], ok => `Keep 80% of the value: 12,000 × 0.80 = ${ok} after the fall.`),
  x(2, 'F', 'concept', 'What usually describes an emerging market?', 'Faster growth with bigger swings', ['The oldest and most stable markets', 'Markets that never fall in recessions', 'Markets that trade only government bonds'], 'Emerging markets can grow quickly but tend to be more volatile.'),
  x(3, 'F', 'concept', 'What does an ADR let US investors do?', 'Own foreign shares priced in dollars', ['Avoid every kind of foreign currency risk for good', 'Buy foreign government bonds only', 'Trade currencies on weekends'], 'ADRs trade on US exchanges in dollars but still carry foreign risks.'),
  xc(3, 'A', 'A global fund holds 62% US shares. What share is outside the US?', 'diff', [100, 62], 'pct1', [62, 162, 6.2], ok => `Subtract the US share from the whole fund: 100 − 62 = ${ok}.`),
  xc(4, 'A', 'You hold $45,000 at home and $5,000 abroad. What share is at home?', 'pctOf', [45000, 50000], 'pct1', [10, 11.1, 45], ok => `Divide home holdings by the total: 45,000 ÷ 50,000 = ${ok} at home.`),
  x(4, 'N', 'reasoning', 'Why is holding only familiar home names risky?', 'Familiar is not the same as diversified', ['Familiar names can never lose value', 'One country holds no concentration risk at all, ever', 'Brands are always the safest choice'], 'Concentrating in one economy keeps all its risks, however familiar.'),
  x(5, 'F', 'concept', 'Which is a common extra cost of international funds?', 'Higher expense ratios', ['A ban on selling for ten years', 'A charge for reading the fund documents', 'No costs at all for most investors'], 'Trading and research abroad often push international fund fees higher.'),
  xc(5, 'A', '$25,000 sits in a fund charging 0.8% a year. What is the yearly fee?', 'share', [25000, 0.8], 'usd', [20, 2000, 80], ok => `Take 0.8% of the balance: 25,000 × 0.008 = ${ok} a year.`),
  x(6, 'A', 'scenario', 'A country suddenly blocks foreign investors from taking money out. What is this?', 'A capital control', ['A normal dividend payment', 'A currency hedge for investors', 'A rebalancing band'], 'Capital controls limit money moving into or out of a country.'),
  xc(6, 'A', 'A share has a bid of $4.70 and an ask of $5.00. How wide is the spread?', 'diff', [5, 4.7], 'usd2', [4.7, 9.7, 0.03], ok => `Subtract the bid from the ask: 5.00 − 4.70 = ${ok}.`),
  xc(7, 'A', 'A $500 foreign dividend has 15% withheld. How much do you receive?', 'share', [500, 85], 'usd', [75, 485, 575], ok => `Keep 85% of the dividend: 500 × 0.85 = ${ok} after withholding.`),
  x(7, 'N', 'reasoning', 'Why might foreign shares be placed in a taxable account rather than an IRA?', 'A foreign tax credit may be claimable there', ['Withholding is doubled in every taxable account by law', 'Taxable accounts never pay any tax', 'Foreign firms pay more to taxable accounts'], 'Foreign tax paid in an IRA generally can’t be credited, so it is lost.'),
  x(8, 'F', 'concept', 'In a market-value index, which countries get the biggest weights?', 'Those with the largest markets', ['Those with the most people living there', 'Those that joined the index first', 'Those with the lowest interest rates'], 'Market-value weighting sizes each country by its stock market value.'),
  xc(8, 'A', '$7,000 in a US fund plus $3,000 in a global fund that is 50% US. What share is US?', 'pctOf', [8500, 10000], 'pct1', [70, 50, 90], ok => `Add the US dollars: 7,000 + 1,500 = 8,500, then 8,500 ÷ 10,000 = ${ok}.`),
  x(9, 'F', 'concept', 'Which is a poor reason to raise your international target?', 'One region did well last year', ['Your goals and time horizon have changed', 'You re-examined costs and currency needs', 'Your plan is reviewed on its schedule'], 'Raising a target after a good year is chasing performance.'),
  xc(9, 'A', 'Shares are 60% of your portfolio and 40% of shares are international. What share of the total?', 'product', [60, 0.4], 'pct1', [40, 100, 20], ok => `Multiply the two shares: 0.60 × 0.40 = 0.24, so ${ok} of the total.`),
  xc(10, 'A', 'A $40,000 plan puts 15% in emerging shares. How many dollars is that?', 'share', [40000, 15], 'usd', [600, 34000, 4000], ok => `Take 15% of the total: 40,000 × 0.15 = ${ok} in emerging shares.`),
  x(10, 'N', 'reasoning', 'Why review a global portfolio on a set schedule?', 'It catches drift without reacting to news', ['Schedules guarantee better returns', 'Markets only move on the days you review them', 'Reviews remove currency risk'], 'A fixed schedule keeps decisions tied to the plan rather than headlines.')
];

module.exports = {unit: 74, tier: 'compact', status: 'complete', title: 'International Investing', lessons, exam, sources: SRC};
