/* Unit 74: Global Markets and Currency Exchange (compact tier, plain-language standard). Economy block (71–75).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Higher US interest rates and Fed policy affect financial conditions, including the dollar (Federal Reserve, The
     Fed Explained: Monetary Policy).
   - Diversification across asset types and the costs of funds (Investor.gov, Beginners' Guide to Asset Allocation;
     Investor.gov, Mutual Fund and ETF Fees and Expenses).
   Source gap: no primary source on foreign exchange or international markets is in the library. Exchange-rate
   quoting, currency returns, hedging and market hours are taught as standard definitions and arithmetic; all exchange
   rates, returns and market sizes are fictional, no currency forecasts are made, and no named foreign index levels
   or market shares are quoted. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('fedPolicy', 'guide', 'fundFees', 'risk', 'etf');

const lessons = [
{
  title: 'A World of Markets', level: 'Foundational', minutes: 5,
  objectives: ['Describe how markets around the world connect.', 'Explain why trading hours differ.', 'Recognise how news spreads across markets.'],
  intro: 'Shares, bonds and currencies trade all over the world, in markets that open and close as the day moves around the globe. This unit explains how those markets connect and how currency changes affect investors.',
  sections: [
    {h: 'Markets around the clock', blocks: [
      {p: 'Major stock exchanges operate in many countries, each with its own trading hours in local time. As one region’s day ends, another’s begins, so news from one market often shows up in the next one to open. **Currency markets** are different: they trade almost around the clock on weekdays, through a global network of banks and dealers rather than one exchange. Large companies are increasingly global too, selling products and raising money in many countries. A US company may earn much of its revenue abroad, and a foreign company may list its shares in several markets.'},
      {table: {head: ['Market', 'How it trades', 'Example (fictional times)'], rows: [['Asian shares', 'Local exchanges', 'Open first each day'], ['European shares', 'Local exchanges', 'Overlap with late Asia, early US'], ['US shares', 'US exchanges', 'Regular session in US daytime'], ['Currencies', 'Global dealer network', 'Nearly 24 hours on weekdays']]}}
    ]},
    {h: 'Linked but not identical', blocks: [
      {p: 'Markets around the world are **linked**. Global investors move money between them, big economies trade with each other, and shocks such as a crisis or a jump in oil prices affect many countries at once. In serious crises, markets have often fallen together, reducing the benefit of spreading money across countries just when it was wanted most. But over longer periods, different regions have had quite different returns, depending on their economies, companies, valuations and currencies. That variation is why many investors hold some international investments, a topic Unit 75 covers in detail.'},
      chk('In a fictional example, a market opens at 9:00 and closes at 15:30 local time. How many hours is the session?', '6.5 hours', ['6 hours', '24.5 hours', '7.5 hours'], ['That leaves out the half hour.', 'That adds the two times.', 'That adds an extra hour.'], 'Subtract open from close: 15:30 − 9:00 = 6 hours 30 minutes.')
    ]}
  ],
  terms: [['Currency market', 'The global market for exchanging one currency for another.'], ['Trading session', 'The hours a market is open.'], ['Global company', 'A firm that sells or operates in many countries.']],
  recap: ['Markets open and close around the globe.', 'Currencies trade nearly 24 hours on weekdays.', 'Markets are linked but returns differ.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'How do currency markets mainly trade?', 'Through a global network of dealers', ['On one central exchange in a single city', 'Only during US trading hours', 'Only once a week on Fridays'], 'Currencies trade nearly around the clock through banks and dealers.'),
    q('F', 'concept', 'Why does news from one market often show up in the next one to open?', 'Markets are linked by global investors', ['All markets around the world close at the same time', 'Every country has the same companies', 'News is shared only between exchanges'], 'Investors react as each market opens after news breaks elsewhere.'),
    c('A', 'A fictional session runs 8:00 to 16:30 local time. How many hours is that?', 'diff', [16.5, 8], 'num1', [24.5, 8, 7.5], ok => `Subtract the open from the close: 16.5 − 8 = ${ok} hours.`),
    c('A', 'A US company earns $36 billion of its $90 billion revenue abroad. What share is foreign?', 'pctOf', [36, 90], 'pct1', [36, 60, 250], ok => `Divide foreign revenue by total revenue: 36 ÷ 90 = ${ok}.`),
    q('A', 'scenario', 'A crisis hits and markets around the world fall together. What does this show?', 'Global diversification helps less in crises', ['Diversification always prevents all losses in a crisis', 'Markets in each country never move together', 'Foreign markets are always safer than home'], 'Correlations often rise in crises, reducing the cushion.'),
    q('A', 'scenario', 'Two regions had very different returns over a decade. What could explain it?', 'Different economies, valuations and currencies', ['They traded on exactly the same days each year', 'Their exchanges had the same opening hours', 'Returns must be equal over ten years'], 'Many forces make regional returns differ over long periods.'),
    q('N', 'reasoning', 'Why can a US share be affected by events abroad?', 'Many US firms earn revenue overseas', ['US shares only trade on exchanges outside the US', 'Foreign governments set US prices', 'US firms are owned by foreign banks'], 'Foreign sales and costs tie US companies to global conditions.'),
    q('N', 'reasoning', 'Why do markets often fall together in severe crises?', 'Fear and forced selling spread globally', ['Exchanges agree in advance to fall together', 'All countries share one currency', 'Crises only affect the largest market'], 'Global investors sell widely when they need cash or fear losses.')
  ]
},
{
  title: 'Exchange Rates', level: 'Foundational', minutes: 5,
  objectives: ['Read an exchange-rate quote.', 'Convert between currencies.', 'Define appreciation and depreciation.'],
  intro: 'An exchange rate is the price of one currency in terms of another. Reading quotes correctly is the first step to understanding how currencies affect travel, trade and investment returns.',
  sections: [
    {h: 'Reading a quote', blocks: [
      {p: 'An exchange rate tells you how much of one currency you need to buy one unit of another. A quote such as **EUR/USD = 1.10** means one euro costs 1.10 US dollars. The first currency is the **base**; the second is the **quote** currency. To turn euros into dollars, multiply by the rate: €500 × 1.10 = $550. To turn dollars into euros, divide: $550 ÷ 1.10 = €500. Some quotes are given the other way round, so always check which currency is the base. Banks and exchange services also charge a **spread**, buying at one rate and selling at another, so the rate you get differs from the headline rate.'},
      {table: {head: ['Quote (fictional)', 'Meaning', 'Convert'], rows: [['EUR/USD 1.10', '€1 = $1.10', '€500 → $550'], ['USD/JPY 150', '$1 = ¥150', '$200 → ¥30,000'], ['GBP/USD 1.25', '£1 = $1.25', '£80 → $100']]}}
    ]},
    {h: 'Stronger and weaker', blocks: [
      {p: 'When a currency buys more of another than before, it has **appreciated**, or strengthened. When it buys less, it has **depreciated**, or weakened. If EUR/USD moves from 1.10 to 1.20, the euro has appreciated against the dollar, and the dollar has depreciated against the euro. A strong dollar makes foreign travel and imports cheaper for Americans, but makes US exports more expensive abroad. A weak dollar does the reverse. Exchange rates can move several percent in a few months, and are very hard to forecast, as the next lessons explain.'},
      chk('EUR/USD is 1.08 (fictional). How many dollars do you get for €750, ignoring fees?', '$810', ['$694', '$750', '$758'], ['That divides instead of multiplying.', 'That ignores the exchange rate.', 'That adds 8 to 750 instead.'], 'Multiply euros by the rate: 750 × 1.08 = $810.')
    ]}
  ],
  terms: [['Exchange rate', 'The price of one currency in another.'], ['Appreciation', 'A currency strengthening against another.'], ['Depreciation', 'A currency weakening against another.']],
  recap: ['Check which currency is the base.', 'Multiply or divide by the rate to convert.', 'Strong home currency: cheaper imports, dearer exports.'],
  sources: [SRC.fedPolicy, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does the quote EUR/USD = 1.15 mean?', 'One euro costs 1.15 dollars', ['One dollar costs 1.15 euros at that rate', '1.15 euros buy 100 dollars', 'The euro rose 1.15% today'], 'The first currency is the base: €1 = $1.15.'),
    q('F', 'concept', 'What does it mean if a currency depreciates?', 'It buys less of other currencies', ['It buys more of other currencies', 'Its interest rate is cut to zero', 'It is replaced by a new currency'], 'A weaker currency exchanges for fewer units of others.'),
    c('A', 'GBP/USD is 1.26 (fictional). How many dollars for £400, ignoring fees?', 'product', [400, 1.26], 'usd', [317, 400, 526], ok => `Multiply pounds by the rate: 400 × 1.26 = ${ok}.`),
    c('A', 'USD/JPY is 145 (fictional). How many yen for $60, ignoring fees?', 'product', [60, 145], 'int', [205, 2.4, 870], ok => `Multiply dollars by the rate: 60 × 145 = ¥${ok}.`),
    c('A', 'EUR/USD is 1.25 (fictional). How many euros does $1,000 buy, ignoring fees?', 'ratio', [1000, 1.25], 'int', [1250, 998, 1025], ok => `Divide dollars by the rate: 1,000 ÷ 1.25 = €${ok}.`),
    q('A', 'scenario', 'EUR/USD moves from 1.05 to 1.15. What happened to the dollar against the euro?', 'It depreciated', ['It appreciated', 'It stayed the same', 'It was devalued to zero'], 'A dollar now buys fewer euros, so it weakened.'),
    q('N', 'reasoning', 'Why does a strong dollar make US exports harder to sell?', 'Foreign buyers need more of their money', ['US goods become cheaper for buyers abroad', 'Exports are taxed more heavily', 'Foreign shops refuse dollars'], 'A stronger dollar raises the foreign-currency price of US goods.'),
    q('N', 'reasoning', 'Why might the rate you get differ from the headline rate?', 'Dealers charge a spread between buy and sell', ['Headline rates are always fake and never used', 'Rates change only once a year', 'Governments set a second rate'], 'The spread is a cost built into the rate you receive.')
  ]
},
{
  title: 'What Moves Exchange Rates', level: 'Applied', minutes: 5,
  objectives: ['Name factors that influence exchange rates.', 'Link interest rates to currency moves.', 'Explain why currencies are hard to forecast.'],
  intro: 'Exchange rates move with trade, interest rates, inflation, growth and investor sentiment. Many forces act at once, which is why currency moves are notoriously hard to predict.',
  sections: [
    {h: 'Main influences', blocks: [
      {p: 'Several forces push exchange rates. **Interest rates**: if one country’s rates rise relative to others, its assets may attract more money, tending to strengthen its currency. **Inflation**: over long periods, currencies of countries with higher inflation have tended to weaken, since their money buys less. **Growth and trade**: strong exports create demand for the exporter’s currency. **Risk sentiment**: in times of fear, money has often flowed into currencies seen as safe. **Policy and politics**: central bank decisions, elections and government stability matter too. These forces interact and can pull in opposite directions.'},
      {table: {head: ['Factor', 'Tends to strengthen a currency when…'], rows: [['Interest rates', 'Its rates rise relative to others'], ['Inflation', 'Its inflation is lower over time'], ['Trade', 'Demand for its exports grows'], ['Sentiment', 'It is seen as a safe haven in fear'], ['Stability', 'Policy and politics are predictable']]}}
    ]},
    {h: 'Hard to forecast', blocks: [
      {p: 'Because expected changes are quickly priced in, currencies mainly move on surprises, just like shares. A widely expected rate rise may already be reflected in the exchange rate, while an unexpected one can move it sharply. Over months or years, the forces above matter, but in the short run, currencies can swing for reasons that are hard to explain even afterwards. Many professional forecasts have struggled to beat the simple assumption that today’s rate is a fair guess for next year’s. For most investors, the sensible approach is to understand currency risk and manage it, not to bet on currency moves.'},
      chk('A fictional country’s rates are 5% and another’s 2%. What is the interest-rate gap?', '3 points', ['7 points', '2.5 points', '10 points'], ['That adds the rates.', 'That divides one rate by the other.', 'That multiplies the rates.'], 'Subtract the lower rate from the higher: 5 − 2 = 3 points.')
    ]}
  ],
  terms: [['Interest-rate differential', 'The gap between two countries’ interest rates.'], ['Safe-haven currency', 'A currency investors buy in times of fear.'], ['Risk sentiment', 'Investors’ appetite for or fear of risk.']],
  recap: ['Rates, inflation, trade, sentiment and politics all matter.', 'Currencies move mainly on surprises.', 'Manage currency risk rather than bet on it.'],
  sources: [SRC.fedPolicy, SRC.risk],
  quiz: [
    q('F', 'concept', 'What often happens to a currency when its interest rates rise relative to others?', 'It tends to strengthen', ['It always weakens sharply', 'It is replaced by gold', 'It stops trading for a day'], 'Higher relative rates can attract money into that currency.'),
    q('F', 'concept', 'What is a safe-haven currency?', 'One investors tend to buy in times of fear', ['One with the highest interest rate in the world', 'One used only by a single bank', 'One guaranteed never to change'], 'In crises, money has often flowed into currencies seen as safe.'),
    c('A', 'A fictional country has 6.5% rates and another 4%. What is the gap?', 'diff', [6.5, 4], 'num1', [10.5, 1.6, 4], ok => `Subtract the lower rate: 6.5 − 4 = ${ok} points.`),
    c('A', 'A fictional currency moves from 1.20 to 1.14 per dollar. What percentage change is that?', 'pctChange', [1.2, 1.14], 'pct1', [6, 0.1, 5.3], ok => `Divide the change by the start: (1.14 − 1.20) ÷ 1.20 = ${ok}.`),
    q('A', 'scenario', 'A central bank raises rates exactly as everyone expected, and its currency barely moves. Why?', 'The move was already priced in', ['Currencies ignore interest rates', 'The bank cancelled the rise', 'Currency markets were closed'], 'Expected changes are reflected in rates before they happen.'),
    q('A', 'scenario', 'A friend wants to move savings abroad to profit from a predicted currency rise. What fits?', 'Be cautious; currency forecasts are unreliable', ['Do it, since currency forecasts are usually right', 'Borrow to make the bet even larger', 'Move all savings into one currency'], 'Currency moves are hard to predict, even for professionals.'),
    q('N', 'reasoning', 'Why have high-inflation currencies tended to weaken over long periods?', 'Their money buys less over time', ['Inflation raises a currency’s value', 'High inflation attracts foreign savers', 'Inflation has no link to currencies'], 'If prices rise faster, each unit of the currency is worth less.'),
    q('N', 'reasoning', 'Why can factors pull a currency in opposite directions?', 'Many forces act at the same time', ['Only one factor ever matters', 'Governments set rates directly', 'Factors always agree with each other'], 'Rates, inflation, trade and sentiment can each push differently.')
  ]
},
{
  title: 'Currency and Investment Returns', level: 'Applied', minutes: 5,
  objectives: ['Calculate returns on a foreign investment in your home currency.', 'Explain how currency moves add to or subtract from returns.', 'Recognise currency risk.'],
  intro: 'When you invest abroad, your return depends on two things: how the investment does in its own currency, and how that currency moves against yours. Together they can make results much better or worse than the local return.',
  sections: [
    {h: 'Two parts of the return', blocks: [
      {p: 'Suppose a US investor buys shares in a European company. The return in dollars combines the **local return**, how the shares did in euros, and the **currency return**, how the euro moved against the dollar. The exact formula is: (1 + local return) × (1 + currency return) − 1. If the shares rise 10% in euros and the euro rises 5% against the dollar, the dollar return is 1.10 × 1.05 − 1 = 15.5%. If instead the euro falls 5%, the dollar return is 1.10 × 0.95 − 1 = 4.5%. Roughly, the two returns add, with a small extra term from multiplying them.'},
      {table: {head: ['Local return', 'Currency move', 'Home-currency return'], rows: [['+10%', '+5%', '+15.5%'], ['+10%', '−5%', '+4.5%'], ['−10%', '+5%', '−5.5%'], ['0%', '−8%', '−8%']]}}
    ]},
    {h: 'Currency risk', blocks: [
      {p: '**Currency risk** is the chance that exchange-rate moves reduce your returns. It works in both directions: a falling home currency boosts foreign returns, while a rising one shrinks them. Over a single year, currency moves can be as large as the local return itself, so they can dominate short-term results. Over long periods, many currency moves have partly evened out, though not always. Currency risk also affects companies at home: a US firm earning much abroad sees those profits shrink in dollars when the dollar strengthens. Understanding this helps explain why international results can look very different from local headlines.'},
      chk('A foreign share rises 8% locally; its currency falls 10% against yours. What is your return?', '−2.8%', ['−2%', '+18%', '+8%'], ['That just adds the two returns.', 'That adds instead of subtracting the currency fall.', 'That ignores the currency move.'], 'Compound the two moves: 1.08 × 0.90 − 1 = 0.972 − 1 = −2.8%.')
    ]}
  ],
  terms: [['Local return', 'An investment’s return in its own currency.'], ['Currency return', 'The change in the foreign currency against yours.'], ['Currency risk', 'The chance that exchange rates reduce your returns.']],
  recap: ['Home return = (1 + local) × (1 + currency) − 1.', 'A falling home currency boosts foreign returns.', 'Currency moves can dominate short-term results.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which two parts make up a foreign investment’s return in your currency?', 'Local return and currency return', ['Dividends and broker fees only, nothing else', 'Inflation and tax rates only', 'Interest rates and volume only'], 'Both how the asset did and how the currency moved matter.'),
    q('F', 'concept', 'What happens to foreign returns when your home currency strengthens?', 'They shrink when converted home', ['They grow larger when converted back home', 'They are unaffected by currency', 'They are paid in gold instead'], 'A stronger home currency buys more foreign currency, reducing converted values.'),
    c('A', '$1,000 in a foreign share rises 12% locally; its currency rises 4%. What is it worth at home?', 'product', [1120, 1.04], 'usd', [1160, 1080, 1120], ok => `Compound both moves: 1,000 × 1.12 × 1.04 = ${ok}, about a 16.5% return.`),
    c('A', 'You invested €10,000 at EUR/USD 1.10 and sold at the same euro value at 1.20. What is the dollar gain?', 'product', [10000, 0.1], 'usd', [10000, 11000, 12000], ok => `The rate rose $0.10 per euro: 10,000 × 0.10 = ${ok}.`),
    q('A', 'scenario', 'Your foreign fund gained 6% locally, but your statement shows a loss. What is a likely reason?', 'Its currency fell against yours', ['The local return was reported wrongly', 'Foreign funds can’t show gains', 'Your broker charged a 6% fee'], 'A currency fall can outweigh a modest local gain.'),
    q('A', 'scenario', 'The dollar strengthens sharply. Which US company is most likely to see reported profits squeezed?', 'One earning most revenue abroad', ['One selling only to customers within the US', 'One that pays no dividends', 'One with no foreign customers'], 'Foreign profits shrink when converted into a stronger dollar.'),
    q('N', 'reasoning', 'Why can currency moves dominate short-term international results?', 'They can be as large as the local return', ['Currencies never change much within a single year', 'Local returns are always zero', 'Currency moves are always small'], 'Several-percent currency swings within a year are common.'),
    q('N', 'reasoning', 'Why do the local and currency returns not add exactly?', 'They multiply, adding a small cross term', ['Brokers subtract the difference as a hidden fee', 'Currencies use simple interest', 'Local returns are taxed first'], 'The combined return compounds the two parts together.')
  ]
},
{
  title: 'Hedging Currency Risk', level: 'Applied', minutes: 5,
  objectives: ['Define currency hedging.', 'Compare hedged and unhedged funds.', 'Weigh the costs and benefits of hedging.'],
  intro: 'Investors who want foreign shares or bonds without the currency swings can hedge, using contracts that offset currency moves. Hedging reduces one risk but has costs and removes a possible benefit.',
  sections: [
    {h: 'How hedging works', blocks: [
      {p: 'A **currency hedge** uses contracts, often agreements to exchange currencies at a set future rate, to offset exchange-rate moves. A **hedged** international fund aims to give roughly the local return, because gains or losses on the hedge cancel most of the currency effect. An **unhedged** fund passes the currency moves through to you. Hedging has costs: the contracts must be rolled over regularly, and their price reflects the interest-rate gap between the two currencies, which can add to or subtract from returns. Funds also charge for managing the hedge, which shows in their expense ratios.'},
      {table: {head: ['', 'Unhedged fund', 'Hedged fund'], rows: [['Return', 'Local return plus currency move', 'Roughly local return'], ['Currency risk', 'Full', 'Mostly removed'], ['Extra cost', 'None for hedging', 'Hedging costs and fees'], ['If home currency weakens', 'Gains extra', 'Misses the gain']]}}
    ]},
    {h: 'To hedge or not', blocks: [
      {p: 'For international **bonds**, many investors prefer hedged funds, because currency swings can be larger than the bond returns themselves and would swamp the steadiness bonds are meant to provide. For international **shares**, opinions differ: share returns are already volatile, currency moves partly even out over long periods, and holding other currencies can diversify a portfolio that is otherwise tied to the home currency. Some investors hedge part of their foreign shares. Whatever you choose, check whether a fund is hedged before buying, since two funds tracking the same foreign index can produce quite different results.'},
      chk('Hedged: 7% minus 0.6% costs. Unhedged: 7% plus a 4% currency gain. How much more did unhedged earn?', '4.6 points', ['4 points', '0.6 points', '11 points'], ['That ignores the hedging costs.', 'That counts only the hedging costs.', 'That is the unhedged return, not the gap.'], 'Unhedged ≈ 11%; hedged ≈ 6.4%; gap 11 − 6.4 = 4.6 points.')
    ]}
  ],
  terms: [['Currency hedge', 'A contract that offsets exchange-rate moves.'], ['Hedged fund', 'A fund that aims to remove most currency effects.'], ['Unhedged fund', 'A fund that passes currency moves to investors.']],
  recap: ['Hedging aims for roughly the local return.', 'Hedging has costs and removes currency gains.', 'Many investors hedge foreign bonds more than shares.'],
  sources: [SRC.fundFees, SRC.etf, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a hedged international fund aim to deliver?', 'Roughly the local return', ['Twice the currency move', 'A guaranteed fixed return', 'The home market’s return'], 'Hedging offsets most currency gains and losses.'),
    q('F', 'concept', 'What is one cost of currency hedging?', 'Rolling contracts and fund fees', ['A tax on every dividend paid by the fund', 'A ban on selling the fund', 'A loss of all local returns'], 'Hedges must be renewed, and funds charge to manage them.'),
    c('A', 'A local return is 5% and hedging costs 0.4%. Roughly what does the hedged fund return?', 'diff', [5, 0.4], 'num1', [5.4, 0.4, 12.5], ok => `Subtract hedging costs: 5 − 0.4 = about ${ok}%.`),
    c('A', 'An unhedged fund earns 5% locally while the currency falls 6%. Roughly what is the home return?', 'diff', [5, 6], 'num1', [11, 6, 0.8], ok => `Roughly add the two: 5 − 6 = about ${ok}%.`),
    q('A', 'scenario', 'You want foreign bonds for steadiness, but currency swings are large. Which fund fits better?', 'A currency-hedged bond fund', ['An unhedged foreign share fund', 'A fund of a single currency', 'A leveraged currency fund'], 'Hedging keeps currency swings from swamping steady bond returns.'),
    q('A', 'scenario', 'Two funds track the same foreign index, but returns differ by 5 points this year. What is a likely reason?', 'One is hedged and one is not', ['One index has different companies', 'Both must have made errors', 'Foreign indexes change daily'], 'Hedged and unhedged versions differ by the currency effect.'),
    q('N', 'reasoning', 'Why do some investors leave foreign shares unhedged?', 'Other currencies can diversify a home-tied portfolio', ['Currency hedging is illegal for share funds', 'Unhedged funds never lose money', 'Currencies never move over time'], 'Holding other currencies spreads risk beyond the home currency.'),
    q('N', 'reasoning', 'Why does a hedged fund miss out when the home currency weakens?', 'The hedge offsets the currency gain', ['Hedged funds aren’t allowed to own any shares', 'Weak currencies cancel dividends', 'Hedges double currency losses'], 'Hedging removes currency effects in both directions.')
  ]
},
{
  title: 'Global Bonds and Interest Rates', level: 'Applied', minutes: 5,
  objectives: ['Compare interest rates across countries.', 'Explain why higher foreign yields aren’t free money.', 'Recognise links between global rates.'],
  intro: 'Interest rates differ between countries. It can be tempting to chase higher foreign yields, but currency moves and risks often offset the extra income.',
  sections: [
    {h: 'Different rates, different risks', blocks: [
      {p: 'Government bond yields vary across countries because of differences in inflation, growth, central bank policy and credit risk. A country with higher inflation usually has higher interest rates, and its currency may weaken over time, which can cancel the extra yield for a foreign investor. Borrowing in a low-rate currency to invest in a high-rate one, often called a **carry trade**, can earn steady income for a while and then lose heavily when the high-rate currency falls suddenly. Higher yields almost always come with higher risks of some kind, whether currency, inflation, default or political risk.'},
      {table: {head: ['Fictional country', 'Bond yield', 'Inflation', 'Possible issue'], rows: [['A', '2%', '2%', 'Low income'], ['B', '4%', '3%', 'Moderate risks'], ['C', '11%', '9%', 'Currency may weaken'], ['D', '9%', '3%', 'Higher default or political risk']]}}
    ]},
    {h: 'Global links', blocks: [
      {p: 'Rates in large economies affect each other. When US rates rise, investors around the world can earn more on dollar assets, which can pull money from other markets and push their rates up or their currencies down. Big moves by major central banks are watched worldwide. Global bond funds spread risk across many issuers and countries, and many hedge currency to keep returns steady. For most investors, foreign bonds are a supporting part of a portfolio, held for diversification rather than for yield alone, and usually through broad, low-cost funds rather than individual foreign bonds.'},
      chk('A foreign bond yields 9% for a year, but its currency falls 7% against yours. Roughly what is your return?', '1.4%', ['16%', '9%', '2%'], ['That adds the currency fall.', 'That ignores the currency fall.', 'That just subtracts, ignoring compounding.'], 'Compound the yield and the currency fall: 1.09 × 0.93 − 1 ≈ 1.4%.')
    ]}
  ],
  terms: [['Carry trade', 'Borrowing in a low-rate currency to invest in a high-rate one.'], ['Credit risk', 'The chance a borrower fails to pay.'], ['Global bond fund', 'A fund holding bonds from many countries.']],
  recap: ['Higher foreign yields often mean higher risks.', 'Currency falls can cancel extra yield.', 'Major central banks affect rates worldwide.'],
  sources: [SRC.fedPolicy, SRC.risk, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What is a carry trade?', 'Borrowing in a low-rate currency to invest in a high one', ['Carrying cash abroad on a trip', 'Holding bonds until they mature', 'Trading shares only in one market'], 'Carry trades earn the rate gap until currency moves wipe it out.'),
    q('F', 'concept', 'Why do higher-inflation countries usually have higher bond yields?', 'Investors want compensation for inflation', ['Their governments are always richer than others', 'Their bonds have no risk at all', 'Inflation makes bonds tax-free'], 'Lenders demand more interest to offset rising prices.'),
    c('A', 'A foreign bond yields 7% and its currency falls 4%. Roughly what is your return?', 'diff', [7, 4], 'num1', [11, 4, 1.8], ok => `Roughly subtract the currency fall: 7 − 4 = about ${ok}%.`),
    c('A', 'A fictional global fund holds bonds from 25 countries and 14 are developed markets. What share is that?', 'pctOf', [14, 25], 'pct1', [14, 44, 178.6], ok => `Divide developed markets by all countries: 14 ÷ 25 = ${ok}.`),
    q('A', 'scenario', 'A fictional country offers 12% bond yields with 10% inflation and a falling currency. What fits?', 'Be wary; the extra yield may not survive', ['Buy heavily, since 12% is guaranteed', 'Borrow at home to buy more of them', 'Assume the currency will stop falling'], 'High inflation and a weakening currency can erase high yields.'),
    q('A', 'scenario', 'US rates rise sharply. What might happen to other countries’ currencies?', 'Some may weaken against the dollar', ['All must strengthen against the dollar', 'They are not affected by US rates', 'They are fixed to the dollar by law'], 'Money drawn to dollar assets can pull other currencies down.'),
    q('N', 'reasoning', 'Why do many global bond funds hedge currency?', 'To keep bond returns steady', ['Hedging raises yields sharply', 'Unhedged bonds are illegal', 'Currencies never move'], 'Currency swings can swamp modest bond income.'),
    q('N', 'reasoning', 'Why can carry trades lose heavily and suddenly?', 'High-rate currencies can fall quickly', ['Low-rate currencies never move against others', 'Interest is paid only once', 'Carry trades are always hedged'], 'Years of small gains can be erased by one sharp currency fall.')
  ]
},
{
  title: 'Trade, Commodities and Global Shocks', level: 'Applied', minutes: 5,
  objectives: ['Explain how trade links economies.', 'Describe how commodity prices affect countries.', 'Recognise how global shocks spread.'],
  intro: 'Countries buy and sell goods, services and raw materials from each other. Changes in trade policy, commodity prices or supply chains in one place can ripple through prices, profits and currencies around the world.',
  sections: [
    {h: 'Trade and commodities', blocks: [
      {p: 'A country’s **trade balance** is exports minus imports. Countries with a surplus sell more abroad than they buy; those with a deficit do the reverse. **Commodities** such as oil, metals and grains are priced globally, often in US dollars. When a commodity’s price rises, exporting countries tend to benefit and their currencies may strengthen, while importing countries pay more, which can raise their inflation. **Tariffs**, taxes on imports, raise costs for buyers and can lead to retaliation, affecting companies that depend on trade. Global **supply chains** mean a disruption in one country can delay products made far away.'},
      {table: {head: ['Event (fictional)', 'Exporters', 'Importers'], rows: [['Oil price jumps', 'Gain revenue', 'Higher costs, inflation'], ['Metal prices fall', 'Lose revenue', 'Cheaper inputs'], ['New tariffs', 'Lose sales abroad', 'Higher prices'], ['Supply disruption', 'Lost output', 'Shortages, delays']]}}
    ]},
    {h: 'How shocks spread', blocks: [
      {p: 'A **global shock**, such as a pandemic, a war, a sudden oil price spike or a major financial crisis, can affect many countries at once through trade, commodity prices, financial markets and confidence. Effects differ: a commodity exporter may gain from a price spike that hurts importers. Companies with complex global supply chains may face delays and higher costs. Investors can’t predict shocks, but they can hold portfolios spread across regions, sectors and asset types, so no single shock does too much damage, and avoid assuming that recent trade patterns will always continue.'},
      chk('A fictional country exports $520 billion and imports $610 billion. What is its trade balance?', '−$90 billion', ['+$90 billion', '$1,130 billion', '−$610 billion'], ['That has the sign the wrong way round.', 'That adds exports and imports.', 'That ignores exports.'], 'Exports minus imports: 520 − 610 = −$90 billion, a deficit.')
    ]}
  ],
  terms: [['Trade balance', 'Exports minus imports.'], ['Tariff', 'A tax on imported goods.'], ['Supply chain', 'The network of firms that make and move a product.']],
  recap: ['Trade links economies and currencies.', 'Commodity moves help exporters, hurt importers.', 'Spread portfolios so no shock dominates.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a trade balance?', 'Exports minus imports', ['Imports plus exports', 'A country’s total savings', 'The price of its currency'], 'A positive balance is a surplus; a negative one a deficit.'),
    q('F', 'concept', 'What is a tariff?', 'A tax on imported goods', ['A subsidy for exporters', 'A fee for currency exchange', 'A limit on interest rates'], 'Tariffs raise the cost of imports for buyers.'),
    c('A', 'A fictional country exports $340 billion and imports $295 billion. What is its trade balance?', 'diff', [340, 295], 'int', [635, -45, 295], ok => `Exports minus imports: 340 − 295 = ${ok} billion, a surplus.`),
    c('A', 'A $200 import faces a 15% tariff. How much is the tariff?', 'share', [200, 15], 'usd', [215, 185, 3000], ok => `Take 15% of the $200 import price: 200 × 0.15 = ${ok} in tariff.`),
    q('A', 'scenario', 'Oil prices jump. Which fictional country is more likely to benefit?', 'A major oil exporter', ['A country importing all its oil', 'A country with no oil trade', 'Every country equally'], 'Exporters earn more when the commodity price rises.'),
    q('A', 'scenario', 'A factory shutdown abroad delays a US firm’s products. What does this show?', 'Supply chains link firms across countries', ['US firms only ever use suppliers based in the US', 'Shutdowns never affect other firms', 'Delays are always government policy'], 'Global supply chains spread disruptions far from their source.'),
    q('N', 'reasoning', 'Why can a commodity price spike raise inflation in importing countries?', 'They pay more for essential inputs', ['Importers stop using the commodity altogether', 'Prices fall when imports cost more', 'Spikes only affect exporters'], 'Higher input costs feed into consumer prices.'),
    q('N', 'reasoning', 'Why does spreading investments across regions help with global shocks?', 'No single shock hits all of them equally', ['Shocks never affect diversified funds', 'Regions always move opposite ways', 'It guarantees gains in every shock'], 'Differences in exposure limit the damage from any one shock.')
  ]
},
{
  title: 'Currency Costs for Investors and Travellers', level: 'Applied', minutes: 5,
  objectives: ['Identify the costs of exchanging currency.', 'Compare exchange options.', 'Avoid common currency-cost traps.'],
  intro: 'Exchanging money always costs something, whether through a fee, a spread or a poor rate. For travellers, online shoppers and investors buying foreign assets, small differences add up.',
  sections: [
    {h: 'Where the costs hide', blocks: [
      {p: 'Currency costs come in three forms. A **fee**, such as a fixed charge per transfer. A **spread**, where the provider buys and sells at different rates. And a **markup** on the rate, where the rate you get is worse than the market rate, sometimes described as “no fee” even though the cost is built in. Airport kiosks and some card payments can carry large markups. When paying abroad by card, being offered the choice to pay in your home currency, often called **dynamic currency conversion**, usually means a worse rate. For investors, funds and brokers also bear currency costs, which show up in fees and fund performance.'},
      {table: {head: ['Cost type', 'Example (fictional)'], rows: [['Fixed fee', '$5 per transfer'], ['Spread', 'Buy 1.08, sell 1.12'], ['Rate markup', '3% worse than market rate'], ['Home-currency conversion', 'Extra markup at checkout']]}}
    ]},
    {h: 'Comparing options', blocks: [
      {p: 'To compare options, look at **how much foreign currency you actually receive** for a given amount, after all fees and markups, rather than the advertised fee alone. Cards without foreign transaction fees and services that use rates close to the market rate are often cheaper than cash exchanges. When abroad, paying in the local currency usually avoids the extra conversion markup. For investors, broad international funds handle currency exchange at large scale, usually more cheaply than individuals exchanging small amounts. As always, keep records of what you paid, since costs reduce your real return.'},
      chk('Market rate: 1.10 euros per pound (fictional). A kiosk gives 1.03. What markup is that, roughly?', '6.4%', ['7%', '0.07%', '93.6%'], ['That treats the 0.07 gap as 7%.', 'That leaves the gap as a decimal.', 'That is what you receive as a share.'], 'Divide the 0.07 gap by 1.10: 0.07 ÷ 1.10 ≈ 6.4% less currency.')
    ]}
  ],
  terms: [['Spread', 'The gap between a provider’s buy and sell rates.'], ['Rate markup', 'A worse-than-market rate that hides a cost.'], ['Dynamic currency conversion', 'Paying abroad in your home currency, often at a worse rate.']],
  recap: ['Costs hide in fees, spreads and markups.', 'Compare how much currency you receive.', 'Pay in local currency to avoid extra markups.'],
  sources: [SRC.fundFees, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a rate markup?', 'A worse-than-market rate that hides a cost', ['A fixed fee shown clearly on the receipt', 'A discount for large exchanges', 'A tax charged by the government'], '“No fee” offers can still cost money through the rate.'),
    q('F', 'concept', 'When paying by card abroad, which choice usually avoids an extra markup?', 'Paying in the local currency', ['Paying in your home currency', 'Paying with airport cash only', 'Paying twice to compare rates'], 'Home-currency conversion at checkout often adds a markup.'),
    c('A', 'You exchange $500 with a 2% markup. How much does the markup cost?', 'share', [500, 2], 'usd', [490, 1000, 25], ok => `Take 2% of the $500 exchanged: 500 × 0.02 = ${ok} lost to the markup.`),
    c('A', 'One service gives €920 for $1,000, another €945. How many more euros does the second give?', 'diff', [945, 920], 'int', [1865, 920, 945], ok => `Compare the amounts received: 945 − 920 = €${ok} more from the second.`),
    q('A', 'scenario', 'A kiosk advertises “no fees” but offers a rate far below the market. What fits?', 'The cost is hidden in the rate', ['It is the cheapest option available', 'Kiosks always give market rates', 'The rate doesn’t affect cost'], 'A poor rate is a cost even without a stated fee.'),
    q('A', 'scenario', 'You want foreign shares and plan to exchange small amounts yourself each month. What may be cheaper?', 'A broad international fund', ['Exchanging cash at an airport', 'Buying each foreign share abroad in person', 'Paying with home-currency conversion'], 'Funds exchange currency at scale, usually more cheaply.'),
    q('N', 'reasoning', 'Why compare the amount received rather than the advertised fee?', 'Total cost includes spreads and markups', ['Advertised fees are always the only cost involved', 'Rates never differ between providers', 'Advertised fees include everything'], 'Hidden costs in the rate can exceed any stated fee.'),
    q('N', 'reasoning', 'Why do currency costs matter to investors over time?', 'They reduce real returns', ['They raise dividends', 'They are refunded each year', 'They only affect travellers'], 'Every cost paid is money no longer compounding.')
  ]
},
{
  title: 'Currencies in Your Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Recognise hidden currency exposure.', 'Decide how much currency risk to accept.', 'Avoid speculating on currencies.'],
  intro: 'Most investors have some currency exposure, even if they hold only home-country funds. Understanding where it comes from helps you decide how much to keep, hedge or avoid.',
  sections: [
    {h: 'Where exposure comes from', blocks: [
      {p: 'Currency exposure comes from **foreign investments**, such as international share and bond funds. It also comes indirectly: home companies that earn abroad, commodities priced in other currencies, and future spending in other currencies, such as planned travel or retirement overseas. Your **liabilities** matter too: if your future spending is in dollars, holding mostly dollar assets matches that need. A useful question is: in what currency will I spend this money? Assets in that currency are the safest match for near-term needs, while long-term growth assets can include more foreign exposure.'},
      {table: {head: ['Source', 'Example'], rows: [['International funds', 'Shares or bonds abroad'], ['Global home companies', 'Foreign sales of US firms'], ['Commodities', 'Priced in dollars, affected by FX'], ['Future spending abroad', 'Retirement overseas']]}}
    ]},
    {h: 'A sensible approach', blocks: [
      {p: 'For most investors, currency is a risk to manage, not a bet to make. Keep near-term money, such as an emergency fund, in your home currency. Decide on an international share allocation for diversification, and accept that its currency effect will add some ups and downs. Consider hedged funds for foreign bonds. Avoid speculating on currencies with leveraged products, where small moves can cause large losses. Leveraged currency trading is high risk, and many retail traders lose money doing it. Review your overall exposure occasionally, especially if your plans change, such as moving abroad.'},
      chk('$80,000 portfolio: $56,000 home assets, the rest unhedged foreign funds. What share is exposed?', '30%', ['70%', '24%', '56%'], ['That is the home share.', 'That is the foreign amount in thousands.', 'That is the home amount in thousands.'], 'Foreign is 80,000 − 56,000 = $24,000; 24,000 ÷ 80,000 = 30%.')
    ]}
  ],
  terms: [['Currency exposure', 'How much your wealth depends on exchange rates.'], ['Liability matching', 'Holding assets in the currency you will spend.'], ['Speculation', 'Betting on price moves for short-term profit.']],
  recap: ['Exposure comes directly and indirectly.', 'Match near-term money to your spending currency.', 'Manage currency risk; don’t speculate.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which money is best kept in your home currency?', 'Your emergency fund', ['Your long-term growth shares', 'Your international fund', 'Your foreign bond holdings'], 'Near-term needs should match the currency you will spend.'),
    q('F', 'concept', 'What is liability matching in currency terms?', 'Holding assets in the currency you will spend', ['Holding only foreign assets in every currency you can', 'Borrowing in many currencies', 'Exchanging money every month'], 'Matching reduces the risk that currency moves hurt planned spending.'),
    c('A', 'A $60,000 portfolio holds $15,000 in foreign funds. What share is foreign?', 'pctOf', [15000, 60000], 'pct1', [15, 75, 400], ok => `Divide foreign holdings by the total: 15,000 ÷ 60,000 = ${ok}.`),
    c('A', 'Your $20,000 unhedged foreign holding’s currency falls 5%. Roughly how much is lost to currency?', 'share', [20000, 5], 'usd', [19000, 4000, 100], ok => `Take 5% of $20,000: 20,000 × 0.05 = ${ok}.`),
    q('A', 'scenario', 'You plan to retire abroad in 20 years. What might you consider?', 'Gradually adding assets in that currency', ['Keeping everything in home-currency cash only', 'Betting on the currency with leverage', 'Ignoring currency entirely'], 'Future spending in a currency is a reason to hold some assets in it.'),
    q('A', 'scenario', 'An ad promotes leveraged currency trading for quick profits. What fits?', 'Avoid it; it is high risk', ['Try it with your emergency fund', 'Use maximum leverage to start', 'Assume profits are guaranteed'], 'Small currency moves can cause large leveraged losses.'),
    q('N', 'reasoning', 'Why do home companies create indirect currency exposure?', 'Their foreign earnings change with exchange rates', ['They only ever use the home currency for everything', 'Their shares trade abroad only', 'They never earn foreign revenue'], 'Converting foreign profits links their results to currencies.'),
    q('N', 'reasoning', 'Why should currency be managed rather than bet on?', 'Currency moves are hard to predict', ['Currencies always rise steadily over long periods', 'Betting on currency is risk-free', 'Hedging is never available'], 'Without a reliable forecast, managing exposure beats speculating.')
  ]
},
{
  title: 'Practice: Tracking Currency Effects', level: 'Applied', minutes: 5,
  objectives: ['Convert fictional foreign returns into home currency.', 'Compare hedged and unhedged outcomes.', 'Review a portfolio’s currency exposure.'],
  intro: 'In this practice, you will work through fictional foreign investments, convert their returns into your home currency, compare hedged and unhedged results and review the currency exposure of a sample portfolio.',
  sections: [
    {h: 'Convert the returns', blocks: [
      {p: 'Use these **fictional** holdings: a European share fund up 9% in euros while the euro fell 3% against the dollar; a Japanese share fund up 4% in yen while the yen rose 6%; and an emerging-market fund down 2% locally while its currencies fell 8%. For each, work out the dollar return using (1 + local) × (1 + currency) − 1. Then imagine hedged versions that earn the local return minus 0.5% of costs. Compare which choice did better in each case. TradeQuest prices are in dollars only and don’t include currency effects, so this practice is done on paper.'},
      {table: {head: ['Fund (fictional)', 'Local', 'Currency', 'Unhedged', 'Hedged (−0.5%)'], rows: [['Europe', '+9%', '−3%', '+5.7%', '+8.5%'], ['Japan', '+4%', '+6%', '+10.2%', '+3.5%'], ['Emerging', '−2%', '−8%', '−9.8%', '−2.5%']]}}
    ]},
    {h: 'Review exposure', blocks: [
      {p: 'Next, review a sample portfolio: $50,000 in US share funds, $20,000 in unhedged international share funds, $20,000 in US bonds and $10,000 in hedged international bonds. Work out the share of the portfolio with unhedged currency exposure, and decide whether it suits an investor whose spending is all in dollars. There is no single right answer, but most would keep near-term money in dollars, accept some currency exposure in long-term shares for diversification and hedge foreign bonds. Write your reasoning in two or three sentences.'},
      chk('Of the $100,000 sample, $20,000 is unhedged international shares. What share is that?', '20%', ['30%', '10%', '50%'], ['That adds the hedged bonds.', 'That counts only the hedged bonds.', 'That counts the US shares.'], 'Divide unhedged foreign holdings by the total: 20,000 ÷ 100,000 = 20%.')
    ]}
  ],
  terms: [['Unhedged return', 'Local return combined with the currency move.'], ['Hedged return', 'Roughly the local return minus hedging costs.'], ['Exposure review', 'A check of how much depends on currencies.']],
  recap: ['Use (1 + local) × (1 + currency) − 1.', 'Hedging wins when your currency rises, loses when it falls.', 'Review exposure against where you will spend.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'Why is this practice done on paper rather than in TradeQuest?', 'TradeQuest prices don’t include currency effects', ['TradeQuest bans all foreign investing by its users', 'Currency maths needs a broker', 'Paper results are more accurate'], 'Practice prices are in dollars only, with no currency effects to measure.'),
    q('F', 'concept', 'When does a hedged fund usually beat an unhedged one?', 'When the foreign currency falls', ['When the foreign currency rises against the dollar', 'When local returns are zero', 'When fees are higher'], 'Hedging protects against currency falls but gives up currency gains.'),
    c('A', '$1,000 in a fund rises 6% locally; its currency falls 2%. What is it worth in dollars?', 'product', [1060, 0.98], 'usd', [1040, 1080, 1060], ok => `Compound both moves: 1,000 × 1.06 × 0.98 = ${ok}, about a 3.9% return.`),
    c('A', 'A local return of 4% with 0.5% hedging costs. Roughly what is the hedged return?', 'diff', [4, 0.5], 'num1', [4.5, 0.5, 8], ok => `Subtract the costs: 4 − 0.5 = about ${ok}%.`),
    q('A', 'scenario', 'Your unhedged fund beat the hedged version by 6 points. What happened to the currency?', 'It rose against the dollar', ['It fell against the dollar', 'It did not move at all', 'It was replaced by the dollar'], 'Unhedged funds gain when the foreign currency strengthens.'),
    q('A', 'scenario', 'A dollar spender has 60% unhedged foreign exposure, including bonds. What might fit?', 'Consider hedging the bonds or reducing exposure', ['Add more unhedged foreign bonds', 'Move the emergency fund abroad', 'Use leverage to raise exposure'], 'Large unhedged exposure can make spending money less stable.'),
    q('N', 'reasoning', 'Why can hedging look worse in some years and better in others?', 'Currency moves vary in direction', ['Hedging costs change every day', 'Hedged funds hold different shares', 'Local returns are always negative'], 'Hedging removes currency effects, good or bad.'),
    q('N', 'reasoning', 'Why write your reasoning for a currency decision?', 'It helps you stick to a plan as rates move', ['Exchange rates require written reasons from investors', 'Brokers check your notes', 'It guarantees a better return'], 'Written reasons keep short-term currency swings from driving decisions.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'When do currency markets mainly trade?', 'Nearly 24 hours on weekdays', ['Only during US daytime hours', 'Only on weekends', 'Once a day at noon'], 'Currencies trade continuously through a global dealer network on weekdays.'),
  x(1, 'N', 'reasoning', 'Why does global diversification help less during severe crises?', 'Markets often fall together then', ['Foreign markets close for good during crises', 'Diversification is banned then', 'Crises affect one country only'], 'Correlations tend to rise when fear spreads globally.'),
  xc(2, 'A', 'EUR/USD is 1.12 (fictional). How many dollars for €600, ignoring fees?', 'product', [600, 1.12], 'usd', [536, 600, 612], ok => `Multiply euros by the rate: 600 × 1.12 = ${ok}.`),
  x(2, 'F', 'concept', 'If a currency appreciates, what happens?', 'It buys more of other currencies', ['It buys fewer of other currencies', 'Its central bank closes', 'Its prices fall to zero'], 'Appreciation means a currency has strengthened.'),
  x(3, 'F', 'concept', 'Which factor often strengthens a currency?', 'Rising interest rates relative to others', ['Persistently higher inflation than its trade partners', 'Growing political instability', 'Falling demand for its exports'], 'Higher relative rates can attract money into the currency.'),
  xc(3, 'A', 'A fictional currency moves from 0.80 to 0.84 per dollar. What percentage change is that?', 'pctChange', [0.8, 0.84], 'pct1', [4, 0.04, 4.8], ok => `Divide the change by the start: (0.84 − 0.80) ÷ 0.80 = ${ok}.`),
  xc(4, 'A', '$2,000 in a share rises 10% locally; its currency falls 5%. What is it worth at home?', 'product', [2200, 0.95], 'usd', [2100, 2300, 2200], ok => `Compound both moves: 2,000 × 1.10 × 0.95 = ${ok}, a 4.5% return.`),
  x(4, 'A', 'scenario', 'The dollar strengthens sharply. What happens to a US investor’s unhedged foreign returns?', 'They shrink when converted to dollars', ['They grow when converted', 'They are not affected', 'They are paid in euros'], 'A stronger dollar converts foreign gains into fewer dollars.'),
  x(5, 'F', 'concept', 'What does a currency hedge aim to do?', 'Offset exchange-rate moves', ['Double currency gains', 'Remove local returns', 'Fix a share’s price'], 'Hedging aims for roughly the local return.'),
  x(5, 'N', 'reasoning', 'Why do many investors hedge foreign bonds?', 'Currency swings can swamp bond income', ['Foreign bonds can’t be held unhedged by law', 'Hedging raises bond yields', 'Bonds never change in price'], 'Hedging keeps the steadiness bonds are meant to provide.'),
  xc(6, 'A', 'A foreign bond yields 8% and its currency falls 5%. Roughly what is your return?', 'diff', [8, 5], 'num1', [13, 5, 1.6], ok => `Roughly subtract the currency fall: 8 − 5 = about ${ok}%.`),
  x(6, 'A', 'scenario', 'A country offers very high yields with very high inflation. What fits?', 'Expect its currency may weaken', ['Expect its currency to soar', 'Assume the yield is risk-free', 'Borrow to buy as much as possible'], 'High inflation often weakens a currency, offsetting high yields.'),
  xc(7, 'A', 'A fictional country exports $410 billion and imports $455 billion. What is its trade balance?', 'diff', [410, 455], 'int', [865, 45, 410], ok => `Exports minus imports: 410 − 455 = ${ok} billion, a deficit.`),
  x(7, 'N', 'reasoning', 'Why can an oil price spike help some countries and hurt others?', 'Exporters earn more while importers pay more', ['Oil prices affect all countries exactly equally', 'Spikes only affect banks', 'Importers sell oil abroad'], 'The same price move shifts income from importers to exporters.'),
  xc(8, 'A', 'You exchange $800 at a 3% markup. How much does the markup cost?', 'share', [800, 3], 'usd', [776, 2400, 267], ok => `Take 3% of the $800 exchanged: 800 × 0.03 = ${ok} lost to the markup.`),
  x(8, 'F', 'concept', 'When paying abroad by card, what usually gives a better rate?', 'Paying in the local currency', ['Paying in your home currency', 'Paying with exchanged airport cash', 'Paying in a third currency'], 'Home-currency conversion at checkout often adds a markup.'),
  x(9, 'F', 'concept', 'Which money is best held in the currency you will spend?', 'Near-term money such as an emergency fund', ['Long-term growth shares held for decades', 'Speculative currency trades', 'Leveraged foreign bets'], 'Matching near-term money avoids currency surprises.'),
  xc(9, 'A', 'A $90,000 portfolio holds $27,000 in unhedged foreign funds. What share is that?', 'pctOf', [27000, 90000], 'pct1', [27, 70, 333.3], ok => `Divide foreign holdings by the total: 27,000 ÷ 90,000 = ${ok}.`),
  xc(10, 'A', '$1,000 in a fund rises 5% locally; its currency rises 3%. What is it worth in dollars?', 'product', [1050, 1.03], 'usd', [1080, 1020, 1050], ok => `Compound both moves: 1,000 × 1.05 × 1.03 = ${ok}, about an 8.2% return.`),
  x(10, 'N', 'reasoning', 'Why does hedging win in some years and lose in others?', 'Currency moves change direction', ['Hedging costs vanish completely in some years', 'Local returns are always equal', 'Hedged funds hold other shares'], 'Hedging removes currency effects whichever way they go.')
];

module.exports = {unit: 73, tier: 'compact', status: 'complete', title: 'Global Markets and Currency Exchange', lessons, exam, sources: SRC};
