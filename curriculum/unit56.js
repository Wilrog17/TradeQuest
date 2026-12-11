/* Unit 56: Correlation and Portfolio Balance (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Diversification spreads money among and within asset categories so that losses in one may be offset by gains in
     another; it does not guarantee against loss (Investor.gov, Asset Allocation and Diversification; SEC,
     Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing).
   - Bond prices fall when interest rates rise (Investor.gov, Interest Rate Risk bulletin).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Source gap: no primary source in the library gives correlation figures between asset classes. Correlation is taught
   as an idea, with fictional numbers and a simple “same-direction days” count instead of a formula; no historical
   correlations are quoted. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('alloc', 'guide', 'rateRisk', 'risk');

const lessons = [
{
  title: 'What Correlation Means', level: 'Foundational', minutes: 5,
  objectives: ['Define correlation.', 'Read the scale from −1 to +1.', 'Link correlation to diversification.'],
  intro: 'Correlation describes how closely two investments tend to move together. It is the idea that explains why some combinations of holdings smooth a portfolio and others don’t.',
  sections: [
    {h: 'The scale', blocks: [
      {p: 'Correlation is usually shown as a number from −1 to +1. At **+1**, two investments move in perfect step: when one rises, so does the other, by a matching amount. At **0**, their moves are unrelated. At **−1**, they move in perfect opposition. Real investments almost never sit at the extremes. Shares in the same industry often have high positive correlation; very different assets can have low or even negative correlation for long stretches.'},
      {table: {head: ['Correlation', 'Meaning', 'Effect when combined'], rows: [['+1', 'Move together exactly', 'No smoothing'], ['+0.5', 'Often move together', 'Some smoothing'], ['0', 'Unrelated', 'Good smoothing'], ['−0.5', 'Often move opposite', 'Strong smoothing']]}}
    ]},
    {h: 'Why it matters', blocks: [
      {p: 'Diversification works because holdings don’t all move together. If you combine two investments with correlation near +1, you have really doubled one bet. If you combine two with low correlation, one’s falls are often softened by the other’s rises. Investor guides describe this as losses in one area being offset by gains in another. Correlation measures how much of that offsetting to expect, based on past behaviour.'},
      chk('Two shares have a correlation near +1. What happens when you combine them?', 'Little smoothing; it is almost one bet', ['Their swings cancel out almost completely', 'Their risk falls to zero', 'Their returns double'], ['Swings cancel only when moves are opposite.', 'Holding two similar shares can’t remove risk.', 'Correlation says nothing about doubling returns.'], 'Holdings that move in step don’t offset each other’s falls.')
    ]}
  ],
  terms: [['Correlation', 'How closely two investments tend to move together.'], ['Positive correlation', 'A tendency to move in the same direction.'], ['Negative correlation', 'A tendency to move in opposite directions.']],
  recap: ['Correlation runs from −1 to +1.', 'Low correlation gives more smoothing.', 'High correlation means one bet in two forms.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a correlation of 0 mean?', 'Their moves are unrelated', ['They always move together by the same amount', 'They always move opposite', 'They never move'], 'Zero correlation means no consistent link between their moves.'),
    q('F', 'concept', 'Which correlation gives the least smoothing when combined?', '+1', ['0, since the moves are unrelated', '−0.5', '−1'], 'Holdings that move in perfect step don’t offset each other at all.'),
    q('A', 'scenario', 'Two bank shares have a correlation of +0.9. You own both. What fits?', 'You hold nearly one bet', ['You are very widely diversified across banks', 'Your risk is zero', 'They will move opposite'], 'High correlation means they tend to rise and fall together.'),
    c('A', 'Share A rose on 18 of 20 days that Share B rose. What share of those days matched?', 'pctOf', [18, 20], 'pct1', [18, 11.1, 2], ok => `Divide matching days by B’s up days: 18 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A fund and a share have a correlation near 0. What does combining them do?', 'Smooths the combined swings', ['Doubles the risk of each of the two holdings', 'Removes all losses', 'Makes them move together'], 'Unrelated moves partly offset each other.'),
    c('A', 'A 50/50 mix: one holding rose 8%, the other fell 4%. What is the mix return?', 'weighted', [[[50, 8], [50, -4]]], 'pct1', [12, 4, 6], ok => `Weight each: 0.5 × 8 + 0.5 × (−4) = ${ok}.`),
    q('N', 'reasoning', 'Why is correlation the key to diversification?', 'Offsetting needs holdings that move differently', ['It sets every fund’s yearly fee', 'It fixes returns', 'It removes market risk'], 'Only holdings that don’t move in step can soften each other’s falls.'),
    q('N', 'reasoning', 'Why do real investments rarely sit at +1 or −1?', 'Each has some moves of its own', ['Exchanges cap correlation', 'Correlation is always 0', 'Prices are fixed'], 'Company and asset-specific news break perfect links.')
  ]
},
{
  title: 'Seeing Correlation in Prices', level: 'Foundational', minutes: 5,
  objectives: ['Estimate correlation by counting days.', 'Compare same-direction moves.', 'Avoid reading too much into short periods.'],
  intro: 'You don’t need a formula to get a feel for correlation. Counting how often two prices move in the same direction on the same days gives a useful rough picture.',
  sections: [
    {h: 'A same-direction count', blocks: [
      {p: 'Take two price histories over the same days. For each day, note whether both rose, both fell, or one rose while the other fell. If they move the same way on most days, they are probably positively correlated. If it is about half and half, they are probably close to unrelated. If they mostly move opposite, they may be negatively correlated. This is a rough guide, not the full statistical measure, but it builds the right intuition.'},
      {table: {head: ['Pair', 'Days compared', 'Same direction', 'Rough reading'], rows: [['Two retailers', '20', '17', 'Strongly positive'], ['Retailer and miner', '20', '11', 'Near unrelated'], ['Share and cash', '20', 'Cash barely moves', 'Close to zero']]}}
    ]},
    {h: 'Short periods mislead', blocks: [
      {p: 'Over ten days, two unrelated shares can move together by chance on seven or eight of them. Longer periods give more reliable readings. Even then, the reading describes the past and can change. Also remember the count ignores the size of moves: two shares that rise together by 0.1% and fall apart by 5% would look “mostly together” but act differently. In TradeQuest, compare two fictional companies’ 1M charts day by day.'},
      chk('Two shares moved the same way on 15 of 30 days. What is the rough reading?', 'Close to unrelated', ['Strongly positive, since 15 is a lot of days', 'Strongly negative', 'Perfectly matched'], ['Half the days is what chance alone would give.', 'Strongly negative would need mostly opposite days.', 'Perfect matching needs all 30 days.'], 'About half the days in step suggests little consistent link.')
    ]}
  ],
  terms: [['Same-direction day', 'A day when both prices rose or both fell.'], ['Rough reading', 'An estimate, not an exact measure.'], ['Sample size', 'How many days or periods are compared.']],
  recap: ['Count days moving the same way.', 'Mostly same = positive; half = unrelated.', 'Short periods and move sizes can mislead.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is a same-direction day?', 'Both prices rose or both fell', ['A day with no trading at all in either share', 'A day both paid dividends', 'A day with equal prices'], 'It is a day when the two moved the same way.'),
    q('F', 'concept', 'Why are long periods better for reading correlation?', 'Chance matters less', ['Short periods have no price data', 'Long periods remove all risk', 'They are required'], 'More days reduce the effect of coincidences.'),
    c('A', 'Two shares moved the same way on 34 of 40 days. What share of days is that?', 'pctOf', [34, 40], 'pct1', [34, 6, 117.6], ok => `Divide same-direction days by all days: 34 ÷ 40 = ${ok}.`),
    c('A', 'Two shares moved opposite on 12 of 40 days. On how many days did they move the same way?', 'diff', [40, 12], 'int', [52, 12, 3], ok => `Subtract opposite days from all days: 40 − 12 = ${ok}.`),
    q('A', 'scenario', 'Over 8 days, two unrelated shares moved together on 7. What is wise?', 'Check a longer period', ['Conclude they are linked for good', 'Sell both at once', 'Assume +1 correlation forever'], 'Short samples can show patterns by chance.'),
    q('A', 'scenario', 'Two shares rise together by tiny amounts but fall apart by large amounts. What does the count miss?', 'The size of the moves', ['The direction of the moves on each day', 'The number of days', 'The share names'], 'Counting direction ignores how big each move is.'),
    q('N', 'reasoning', 'Why is a day count only a rough guide?', 'It ignores move sizes', ['It uses future prices', 'It is illegal', 'It counts fees'], 'The full measure also weighs how large moves are.'),
    q('N', 'reasoning', 'Why can a correlation reading change?', 'It describes past behaviour', ['It is set by law', 'It never changes', 'Companies choose it'], 'Future conditions can link or separate holdings differently.')
  ]
},
{
  title: 'Why Low Correlation Smooths a Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Show how low correlation reduces swings.', 'Calculate a two-holding mix.', 'Explain the “free lunch” idea carefully.'],
  intro: 'Combining holdings that don’t move together can lower a portfolio’s swings without lowering its average return by the same amount. This is why diversification is sometimes called the closest thing to a free lunch in investing.',
  sections: [
    {h: 'A two-holding example', blocks: [
      {p: 'Suppose Holding A and Holding B each average 6% a year, but in alternating years one gains 16% while the other loses 4%. Held alone, each swings between +16% and −4%. Held 50/50, the mix earns 6% every year, because one’s gain always offsets the other’s loss. Real holdings are never this neat, but the pattern shows the principle: low or negative correlation can cut swings while keeping the average.'},
      {table: {head: ['Year', 'A', 'B', '50/50 mix'], rows: [['1', '+16%', '−4%', '+6%'], ['2', '−4%', '+16%', '+6%'], ['3', '+16%', '−4%', '+6%'], ['Average', '6%', '6%', '6%']]}}
    ]},
    {h: 'Not quite free', blocks: [
      {p: 'The “free lunch” saying means you can reduce risk without giving up expected return, but only when the holdings have similar expected returns. Mixing a high-return asset with a low-return one lowers both risk and return. Correlations can also change, so the smoothing isn’t guaranteed. Still, combining holdings that behave differently is one of the most reliable tools a portfolio manager has.'},
      chk('In the example, why does the 50/50 mix earn 6% every year?', 'Each year one’s gain offsets the other’s loss', ['Both holdings earned exactly 6% each year', 'The mix holds only cash', 'Fees were zero'], ['Each holding swung between +16% and −4%.', 'The mix holds A and B, not cash.', 'Fees have nothing to do with the offset.'], 'Opposite moves cancel out: 0.5 × 16 + 0.5 × (−4) = 6%.')
    ]}
  ],
  terms: [['Smoothing', 'Reducing the size of a portfolio’s swings.'], ['Free lunch', 'Lower risk without lower expected return.'], ['Offset', 'One holding’s gain balancing another’s loss.']],
  recap: ['Low correlation can cut swings.', 'The average can stay the same.', 'Smoothing isn’t guaranteed if correlations change.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does the “free lunch” of diversification refer to?', 'Lower risk without lower expected return', ['Getting investments without paying any fees at all', 'Guaranteed profits', 'Free shares'], 'Mixing holdings with similar returns can reduce risk alone.'),
    q('F', 'concept', 'When does mixing lower return as well as risk?', 'When one holding earns less', ['Never, under any conditions at all', 'Only with shares', 'Only with cash'], 'Adding a lower-return asset lowers the average.'),
    c('A', 'A 50/50 mix: A gains 20%, B loses 6%. What is the mix return?', 'weighted', [[[50, 20], [50, -6]]], 'pct1', [26, 14, 10], ok => `Weight each: 0.5 × 20 + 0.5 × (−6) = ${ok}.`),
    c('A', 'A 70/30 mix: A gains 10%, B loses 5%. What is the mix return?', 'weighted', [[[70, 10], [30, -5]]], 'pct1', [5, 15, 8.5], ok => `Weight each: 0.7 × 10 + 0.3 × (−5) = ${ok}.`),
    q('A', 'scenario', 'You mix a share averaging 8% with cash earning 2%. What happens?', 'Risk and return both fall', ['Risk falls, return rises', 'Both rise', 'Nothing changes'], 'Cash lowers swings and the average return.'),
    q('A', 'scenario', 'Two holdings offset each other for years, then fall together. What fits?', 'Correlations changed', ['The earlier years were a data error', 'Diversification is illegal', 'Nothing happened'], 'Relationships between holdings can shift.'),
    q('N', 'reasoning', 'Why can a 50/50 mix swing less than either holding?', 'Their moves partly cancel', ['Mixes have no risk', 'Fees cancel swings', 'Prices freeze'], 'Gains in one soften losses in the other.'),
    q('N', 'reasoning', 'Why is the example “neater” than real life?', 'Real holdings never offset perfectly', ['Real holdings never move', 'Real mixes have no swings', 'It uses real data'], 'Actual correlations are partial and changing.')
  ]
},
{
  title: 'Correlation Is Not Causation', level: 'Applied', minutes: 5,
  objectives: ['Separate correlation from cause.', 'Spot coincidences and shared drivers.', 'Avoid false patterns.'],
  intro: 'Two things moving together doesn’t mean one causes the other. In markets, many correlations come from shared drivers or pure coincidence, so it pays to ask why a link exists.',
  sections: [
    {h: 'Three explanations', blocks: [
      {p: 'When two prices move together, there are three broad explanations. One may **cause** the other, such as an oil price rise lifting oil producers’ shares. Both may share a **common driver**, such as two homebuilders both reacting to mortgage rates. Or it may be **coincidence**, especially over short periods or when many pairs are compared. Treating coincidence as cause leads to trading rules that fail as soon as you use them.'},
      {table: {head: ['Pattern', 'Likely explanation'], rows: [['Oil price up, oil producers up', 'Cause'], ['Two homebuilders move together', 'Shared driver (rates)'], ['A share rises when a sports team wins', 'Coincidence']]}}
    ]},
    {h: 'Searching too hard', blocks: [
      {p: 'If you compare enough pairs, some will line up by chance. Finding that a share rose on most days it rained last month tells you nothing useful. Ask whether there is a sensible reason for the link and whether it holds over long, separate periods. For portfolio balance, shared drivers matter most: holdings that depend on the same factor will tend to fall together when that factor turns against them.'},
      chk('A share rose on 8 of the 10 days a celebrity posted online. What is the most likely explanation?', 'Coincidence', ['The posts caused the rises, so trade on them', 'A shared driver like interest rates', 'A proven trading rule'], ['Without a sensible link, this is likely chance.', 'Rates don’t explain posting days.', 'Ten days can’t prove a rule.'], 'Short, unexplained patterns are usually coincidence.')
    ]}
  ],
  terms: [['Causation', 'One thing directly making another happen.'], ['Shared driver', 'A common factor that moves several things.'], ['Coincidence', 'A pattern that happens by chance.']],
  recap: ['Moving together doesn’t prove cause.', 'Look for shared drivers and sensible reasons.', 'Comparing many pairs finds chance patterns.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What does correlation alone tell you about cause?', 'Nothing certain', ['That one of the two definitely causes the other', 'That both are illegal', 'That prices are fixed'], 'Correlation shows a link, not its reason.'),
    q('F', 'concept', 'Two homebuilders move together. What is the likely reason?', 'A shared driver like mortgage rates', ['One company secretly owns the other one', 'Coincidence every day', 'Exchange rules'], 'Both depend on the same factor, mortgage and interest rates.'),
    c('A', 'You compared 200 random pairs, and 5% looked strongly linked by chance. How many pairs is that?', 'share', [200, 5], 'int', [40, 195, 1000], ok => `Take 5% of the 200 pairs compared: 200 × 0.05 = ${ok} pairs.`),
    q('A', 'scenario', 'A rule based on a 2-week pattern fails as soon as you use it. What fits?', 'It was likely coincidence', ['The market is cheating you on purpose', 'Rules always work later', 'You used it wrongly'], 'Chance patterns rarely repeat once you start relying on them.'),
    q('A', 'scenario', 'Oil prices jump and oil producers’ shares rise. What explanation fits best?', 'Cause: higher oil prices lift producers', ['Pure coincidence with no link at all', 'A sports result', 'A fee change'], 'Producers earn more when oil prices rise.'),
    c('A', 'A pattern held on 6 of 10 days. Chance alone would give about 5. How many days above chance?', 'diff', [6, 5], 'int', [11, 5, 10], ok => `Subtract the chance level: 6 − 5 = ${ok} day.`),
    q('N', 'reasoning', 'Why do shared drivers matter for portfolio balance?', 'Linked holdings fall together', ['They lower every fee', 'They guarantee gains', 'They are rare'], 'A common factor turning bad hits all linked holdings.'),
    q('N', 'reasoning', 'Why ask for a sensible reason behind a pattern?', 'Patterns without reasons rarely last', ['Reasons change prices', 'It is required', 'It earns XP'], 'An explained link is more likely to continue.')
  ]
},
{
  title: 'When Correlations Change', level: 'Applied', minutes: 5,
  objectives: ['Explain why correlations shift.', 'Describe correlations rising in stress.', 'Plan for imperfect diversification.'],
  intro: 'Correlations are not fixed. Holdings that moved independently for years can suddenly move together, especially during market panics, when diversification is needed most.',
  sections: [
    {h: 'Shifting relationships', blocks: [
      {p: 'Correlations change because the forces driving prices change. When interest rates are the main concern, many assets that depend on rates move together. When a single industry faces a shock, its shares move together while others don’t. In broad panics, many investors sell whatever they can, so assets that usually move differently can fall at the same time. This is the main reason diversification disappoints in the worst moments.'},
      {table: {head: ['Period', 'Main concern', 'Effect on correlations'], rows: [['Calm', 'Company results', 'Lower, mixed'], ['Rate shock', 'Interest rates', 'Rate-sensitive assets move together'], ['Panic', 'Raising cash', 'Many assets fall together'], ['Recovery', 'Mixed', 'Correlations ease']]}}
    ]},
    {h: 'Planning for it', blocks: [
      {p: 'Because correlations can rise in a crisis, don’t build a portfolio that only works if they stay low. Keep a cash reserve for near-term needs, avoid borrowing to invest, and choose a mix you could hold through a fall in almost everything. Diversification still helps a great deal against single-company and single-sector problems. It is a strong tool for everyday risks and a partial one for rare, extreme events.'},
      chk('In a panic, your stocks and a usually different asset both fall 15%. What does this show?', 'Correlations rose in stress', ['Diversification can never work in any market', 'The data is wrong', 'Your assets were identical'], ['It still helps with single-company risks.', 'Falls together in panics are real.', 'They usually behave differently.'], 'Many assets can fall together when investors rush for cash.')
    ]}
  ],
  terms: [['Correlation shift', 'A change in how closely holdings move together.'], ['Panic selling', 'Broad selling to raise cash quickly.'], ['Partial protection', 'Help that reduces but doesn’t remove losses.']],
  recap: ['Correlations change with market conditions.', 'They often rise in panics.', 'Plan for imperfect diversification.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why do correlations change?', 'The forces driving prices change', ['Exchanges reset them every month by rule', 'They are random numbers', 'Companies choose them'], 'Different conditions link different assets.'),
    q('F', 'concept', 'What often happens to correlations in a panic?', 'They rise', ['They drop to zero for every asset', 'They become negative', 'They disappear'], 'Broad selling pushes many assets down together.'),
    c('A', 'In a panic, a portfolio fell 18% while its worst asset fell 30%. How many points less did it fall?', 'diff', [30, 18], 'num1', [48, 1.7, 18], ok => `Subtract the portfolio’s fall from the worst asset’s: 30 − 18 = ${ok} points.`),
    q('A', 'scenario', 'A portfolio only works if correlations stay low. What is the danger?', 'It may fail in a crisis', ['There is no danger, as correlations never change', 'Fees rise', 'It earns too much'], 'Correlations often rise when they matter most.'),
    c('A', 'A $30,000 portfolio falls 18% in a panic. How much is lost?', 'share', [30000, 18], 'usd', [540, 24600, 1667], ok => `Take 18% of $30,000: 30,000 × 0.18 = ${ok}.`),
    q('A', 'scenario', 'Rates jump and many rate-sensitive holdings fall together. What fits?', 'A shared driver linked them', ['Pure coincidence across every single holding', 'Diversification is illegal', 'Nothing happened'], 'A common factor raised their correlation.'),
    q('N', 'reasoning', 'Why is diversification still worth having?', 'It handles everyday risks well', ['It prevents all losses', 'It doubles returns', 'It is required'], 'Single-company and sector shocks are common and diversifiable.'),
    q('N', 'reasoning', 'Why keep a cash reserve given changing correlations?', 'You won’t be forced to sell in a crisis', ['Cash always rises in panics', 'Cash has high returns', 'It removes risk'], 'Ready cash avoids selling at the worst moment.')
  ]
},
{
  title: 'Stocks and Bonds Together', level: 'Applied', minutes: 6,
  objectives: ['Describe the usual role of bonds next to stocks.', 'Explain when both can fall.', 'Calculate a stock-bond mix result.'],
  intro: 'The stock-and-bond mix is the most common example of using different assets to balance a portfolio. Bonds have often cushioned stock falls, but not always.',
  sections: [
    {h: 'The usual pattern', blocks: [
      {p: 'High-quality bonds pay interest and usually swing less than stocks. In some stock-market falls, especially when worries about growth lead to lower interest rates, high-quality bonds have held up or risen, cushioning the portfolio. That pattern is why many portfolios hold both. But it depends on conditions: Investor.gov explains that bond prices fall when interest rates rise, so in periods of rising rates or high inflation, stocks and bonds can fall together.'},
      {table: {head: ['Situation', 'Stocks', 'High-quality bonds', 'Cushion?'], rows: [['Growth scare, rates fall', 'Down', 'Up or flat', 'Yes'], ['Rates rise sharply', 'Down', 'Down', 'No'], ['Strong growth', 'Up', 'Flat or down', 'Not needed']]}}
    ]},
    {h: 'Using bonds sensibly', blocks: [
      {p: 'Bonds still offer income and usually smaller swings than stocks, even when they don’t move opposite. Shorter-term bonds are less sensitive to rate changes than long-term bonds. The right share of bonds depends on your horizon and risk capacity, as earlier units covered. Don’t assume bonds will always rise when stocks fall; treat them as a steadier part of the mix rather than an insurance policy.'},
      chk('A 60/40 portfolio: stocks fall 15% and bonds fall 5% in a rate shock. What is the change?', '−11%', ['−20%', '−10%', '−7%'], ['That adds the two falls.', 'That averages the falls equally.', 'That ignores part of the weights.'], 'Weight each: 0.6 × (−15) + 0.4 × (−5) = −9 − 2 = −11%.')
    ]}
  ],
  terms: [['High-quality bond', 'A bond from a borrower very likely to pay.'], ['Rate shock', 'A sudden, large rise in interest rates.'], ['Cushion', 'A holding that falls less or rises when others fall.']],
  recap: ['Bonds have often cushioned stock falls.', 'Rising rates can make both fall.', 'Treat bonds as steadier, not as insurance.'],
  sources: [SRC.rateRisk, SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What happens to bond prices when interest rates rise?', 'They fall', ['They rise along with the higher rates', 'They stay fixed', 'They double'], 'Existing bonds become less attractive as new ones pay more.'),
    q('F', 'concept', 'Which bonds are less sensitive to rate changes?', 'Shorter-term bonds', ['Long-term bonds lasting thirty years or more', 'All bonds equally', 'None'], 'Shorter bonds are repaid sooner, so rates matter less.'),
    c('A', 'A 60/40 portfolio: stocks fall 20% and bonds rise 4%. What is the change?', 'weighted', [[[60, -20], [40, 4]]], 'pct1', [-16, -24, -8], ok => `Weight each: 0.6 × (−20) + 0.4 × 4 = ${ok}.`),
    c('A', 'A 50/50 portfolio: stocks fall 12% and bonds fall 6%. What is the change?', 'weighted', [[[50, -12], [50, -6]]], 'pct1', [-18, -6, -12], ok => `Weight each: 0.5 × (−12) + 0.5 × (−6) = ${ok}.`),
    q('A', 'scenario', 'Inflation surges and rates rise fast. What might happen to a stock-bond mix?', 'Both parts may fall', ['Bonds will certainly rise to offset stocks', 'Nothing changes', 'Stocks must rise'], 'Rising rates can hurt both stocks and bonds.'),
    q('A', 'scenario', 'A friend calls bonds “guaranteed insurance” for stocks. What is a fair reply?', 'They often help, but not always', ['They are right in every market condition', 'Bonds never pay interest', 'Bonds are stocks'], 'The cushion depends on conditions such as whether rates are rising.'),
    q('N', 'reasoning', 'Why do bonds still help even when they don’t move opposite?', 'They usually swing less and pay income', ['They always rise each year', 'They have no risk', 'They are free'], 'Steadier holdings reduce overall swings.'),
    q('N', 'reasoning', 'Why can a growth scare help bonds?', 'Rates often fall then', ['Bonds pay more in scares', 'Stocks stop trading', 'Fees fall'], 'Falling rates raise existing bond prices.')
  ]
},
{
  title: 'Balancing by Risk, Not Just Dollars', level: 'Applied', minutes: 6,
  objectives: ['Explain risk contribution.', 'See why a 60/40 mix is mostly stock risk.', 'Weigh holdings by their swings.'],
  intro: 'A portfolio split evenly by dollars may not be split evenly by risk. Because stocks swing much more than bonds, they usually drive most of a mixed portfolio’s ups and downs.',
  sections: [
    {h: 'Dollars versus risk', blocks: [
      {p: 'Imagine a 60/40 stock-bond portfolio where stocks typically swing about 15% a year and bonds about 5%. The stock part’s swing is roughly 0.6 × 15 = 9 points; the bond part’s is 0.4 × 5 = 2 points. Most of the portfolio’s movement comes from stocks, even though bonds are 40% of the money. Looking at **risk contribution** shows where your swings really come from.'},
      {table: {head: ['Part', 'Weight', 'Typical swing', 'Weight × swing'], rows: [['Stocks', '60%', '15%', '9.0'], ['Bonds', '40%', '5%', '2.0'], ['Share of swing from stocks', '', '', 'About 82%']]}}
    ]},
    {h: 'Using the idea', blocks: [
      {p: 'This simple multiplication ignores correlation, so it is a rough guide, but it makes an important point: if you want to know what drives your results, look at weights times swings, not weights alone. Some investors use the idea to balance risk more evenly; others simply use it to understand their portfolio. For a beginner, the lesson is to expect a stock-heavy mix to behave mostly like stocks, and to choose a mix whose falls you could sit through.'},
      chk('Stocks are 50% with a 16% swing; bonds are 50% with a 4% swing. Which part drives most of the swings?', 'Stocks', ['Bonds, because they are half', 'Both equally', 'Neither'], ['Equal dollars don’t mean equal swings.', 'Stocks contribute 8 points versus 2.', 'Both contribute something.'], 'Weight × swing: stocks 8 points, bonds 2 points.')
    ]}
  ],
  terms: [['Risk contribution', 'How much of the portfolio’s swing comes from one part.'], ['Weight × swing', 'A rough measure of a part’s swing contribution.'], ['Risk balance', 'Spreading swings, not just dollars.']],
  recap: ['Equal dollars aren’t equal risk.', 'Stocks usually drive a mixed portfolio’s swings.', 'Weight × swing is a rough guide.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is risk contribution?', 'How much of the swing comes from one part', ['How much money is in each part of the mix', 'A fund’s fee', 'A tax'], 'It shows where the portfolio’s movement really comes from.'),
    q('F', 'concept', 'In a 60/40 mix, what usually drives most of the swings?', 'Stocks', ['Bonds, because they are the steadier part', 'Cash', 'Fees'], 'Stocks swing much more than bonds, so they drive most movement.'),
    c('A', 'Stocks are 70% with an 18% swing. What is weight × swing?', 'product', [0.7, 18], 'num1', [18, 88, 25.7], ok => `Multiply weight by swing: 0.7 × 18 = ${ok}.`),
    c('A', 'Stocks contribute 9 points and bonds 2. What share comes from stocks?', 'pctOf', [9, 11], 'pct1', [9, 18.2, 450], ok => `Divide stocks’ part by the total: 9 ÷ 11 = ${ok}.`),
    q('A', 'scenario', 'A 50/50 portfolio still feels like an all-stock one in falls. Why?', 'Stocks drive most of its swings', ['Its bond half must be held entirely in cash', 'Fees are high', 'It holds no stocks'], 'Bonds’ smaller swings add little movement.'),
    c('A', 'Bonds are 40% with a 6% swing. What is weight × swing?', 'product', [0.4, 6], 'num1', [6, 46, 0.2], ok => `Multiply weight by swing: 0.4 × 6 = ${ok}.`),
    q('N', 'reasoning', 'Why is weight × swing only a rough guide?', 'It ignores correlation', ['It uses future prices', 'It counts fees', 'It is exact'], 'How parts move together also affects total risk.'),
    q('N', 'reasoning', 'Why look beyond dollar weights?', 'Dollars don’t show where risk sits', ['Dollars are always wrong', 'It lowers fees', 'It is required'], 'A small, volatile part can drive large swings.')
  ]
},
{
  title: 'Finding Shared Drivers', level: 'Applied', minutes: 5,
  objectives: ['Name common shared drivers.', 'Group holdings by driver.', 'Spot hidden links across sectors.'],
  intro: 'Holdings in different sectors can still move together if they depend on the same thing. Identifying shared drivers helps you see the real balance of your portfolio.',
  sections: [
    {h: 'Common drivers', blocks: [
      {p: 'Many companies depend on a few big factors. **Interest rates** affect banks, homebuilders, utilities and fast-growing firms. **Consumer spending** affects retailers, restaurants and travel. **Commodity prices** affect miners, energy firms and manufacturers that use raw materials. **Economic growth** affects most firms. For each holding, ask: what single change would hurt this most? Then group holdings with the same answer.'},
      {table: {head: ['Holding', 'Sector', 'Main driver'], rows: [['Homebuilder', 'Industrials', 'Interest rates'], ['Regional bank', 'Finance', 'Interest rates'], ['Hotel chain', 'Consumer', 'Consumer spending'], ['Airline', 'Industrials', 'Fuel prices and travel']]}}
    ]},
    {h: 'Balancing drivers', blocks: [
      {p: 'If most of your holdings share one driver, a single change can hit your whole portfolio. Spreading across different drivers is a more meaningful kind of balance than spreading across sector labels alone. This is judgment, not precise measurement, and drivers can change. In TradeQuest, read each fictional company’s profile and note its main driver in your journal before adding it to your practice portfolio. Review the list at each portfolio review, since a company’s main driver can change as its business changes.'},
      chk('A homebuilder and a regional bank sit in different sectors. What might link them?', 'Interest rates', ['Nothing, because the sectors differ', 'Oil prices only', 'Their ticker letters'], ['Different labels can hide a shared driver.', 'Neither depends mainly on oil.', 'Tickers don’t move prices.'], 'Both are sensitive to changes in interest rates.')
    ]}
  ],
  terms: [['Driver', 'A factor that strongly moves a company’s results.'], ['Driver grouping', 'Grouping holdings by what moves them.'], ['Hidden link', 'A shared driver across different sectors.']],
  recap: ['Rates, spending, commodities and growth drive many firms.', 'Group holdings by main driver.', 'Balance drivers, not just sector labels.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which firms are often sensitive to interest rates?', 'Banks and homebuilders', ['Firms that never borrow and hold no loans', 'Only miners', 'None'], 'Rates affect lending and housing demand.'),
    q('F', 'concept', 'What question helps find a holding’s main driver?', 'What change would hurt it most?', ['What colour is its company logo?', 'How old is it?', 'Who founded it?'], 'The biggest threat usually points to the main driver.'),
    c('A', 'Rate-sensitive holdings are $6,000, $4,000 and $5,000 in a $30,000 portfolio. What is their share?', 'pctOf', [15000, 30000], 'pct1', [15, 200, 33.3], ok => `Add them, then divide: 15,000 ÷ 30,000 = ${ok}.`),
    q('A', 'scenario', 'Your hotel, airline and restaurant shares fell together in a spending slowdown. What linked them?', 'Consumer spending', ['Interest rates on government bonds only', 'Coincidence', 'Their sector labels'], 'All three depend on people spending on leisure.'),
    q('A', 'scenario', 'Most of your holdings would be hurt by higher fuel prices. What fits?', 'Spread across other drivers', ['Add more fuel-sensitive shares', 'Ignore it', 'Sell everything'], 'One driver dominating means hidden concentration.'),
    c('A', 'You grouped 12 holdings and 9 share one driver. What share is that?', 'pctOf', [9, 12], 'pct1', [9, 133.3, 25], ok => `Divide grouped holdings by the total: 9 ÷ 12 = ${ok}.`),
    q('N', 'reasoning', 'Why can driver grouping beat sector labels?', 'Labels can hide shared drivers', ['Labels are always wrong', 'It lowers fees', 'It is required'], 'Firms in different sectors can depend on the same factor.'),
    q('N', 'reasoning', 'Why is driver grouping a judgment?', 'Drivers aren’t measured exactly', ['It uses exact formulas', 'It is set by law', 'Drivers never change'], 'It relies on understanding each business.')
  ]
},
{
  title: 'Comparing Charts for Correlation', level: 'Applied', minutes: 5,
  objectives: ['Compare two TradeQuest charts.', 'Count same-direction days.', 'Separate market moves from company moves.'],
  intro: 'TradeQuest’s fictional market makes it easy to see correlation for yourself. Every company shares a market factor, and each has its own news, so you can watch both at work.',
  sections: [
    {h: 'A chart exercise', blocks: [
      {p: 'Open two fictional companies’ 1M charts. Using the pointer readout, note each day’s close for both. Mark each day as same-direction or opposite, and count them. Then note which days had **Whole market** news: on those days, expect both to move the same way. On days with company news, expect them to differ. Your count shows how much of each company’s movement is shared and how much is its own.'},
      {table: {head: ['Day', 'Company A', 'Company B', 'Same?', 'News'], rows: [['1', 'Up', 'Up', 'Yes', 'Whole market'], ['2', 'Down', 'Up', 'No', 'A’s own news'], ['3', 'Up', 'Up', 'Yes', 'None'], ['4', 'Down', 'Down', 'Yes', 'Whole market']]}}
    ]},
    {h: 'Reading the result', blocks: [
      {p: 'A high same-direction count with mostly market news means the pair share a lot of risk; adding both gives less balance than it seems. A count near half suggests they behave fairly independently. Compare companies in different sectors and with different simulated betas. Remember the market is simulated and a month is short, so treat results as practice in reading, not as facts about real shares.'},
      chk('In the table, on how many of the 4 days did A and B move the same way?', '3', ['4', '2', '1'], ['Day 2 moved opposite.', 'Days 1, 3 and 4 matched.', 'Three days matched, not one.'], 'Days 1, 3 and 4 were same-direction; day 2 was not.')
    ]}
  ],
  terms: [['Pointer readout', 'TradeQuest’s display of a candle’s prices.'], ['Shared move', 'A move caused by whole-market news.'], ['Own move', 'A move caused by company news.']],
  recap: ['Count same-direction days on two charts.', 'Whole-market days move both together.', 'Company news days split them.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'On Whole market news days, how do two TradeQuest companies usually move?', 'The same way', ['In opposite directions every single time', 'Not at all', 'Randomly'], 'Whole-market news moves all fictional companies together.'),
    q('F', 'concept', 'What often splits two companies’ moves?', 'Company-specific news', ['Whole market news days', 'Weekends', 'Your XP'], 'A company’s own news moves it alone, so the pair can split.'),
    c('A', 'Two companies moved the same way on 16 of 22 days. What share is that?', 'pctOf', [16, 22], 'pct1', [16, 137.5, 27.3], ok => `Divide same-direction days by all days: 16 ÷ 22 = ${ok}.`),
    c('A', 'Company A closed at $42.00 and then $43.26. What was the daily change?', 'pctChange', [42, 43.26], 'pct1', [1.26, 2.9, 103], ok => `Change divided by the prior close: (43.26 − 42.00) ÷ 42.00 = ${ok}.`),
    q('A', 'scenario', 'Two companies matched on 20 of 22 days, mostly on whole-market news. What fits?', 'They share a lot of risk', ['They are perfectly independent of each other', 'One causes the other', 'The chart is wrong'], 'High matching on market days shows shared risk.'),
    q('A', 'scenario', 'A pair matched on 11 of 22 days. What is the rough reading?', 'Fairly independent', ['Strongly positive, since 11 is high', 'Perfectly negative', 'Identical'], 'Half matching is close to what chance gives.'),
    q('N', 'reasoning', 'Why is one month of simulated data only practice?', 'It is short and fictional', ['It is real and long', 'It has no prices', 'It is illegal'], 'Short, simulated periods don’t describe real shares.'),
    q('N', 'reasoning', 'Why note which days had news?', 'To see shared versus own moves', ['To change prices', 'To earn fees', 'It is required'], 'News type explains why the pair agreed or differed.')
  ]
},
{
  title: 'Balancing Your Practice Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Review a portfolio for balance.', 'Use drivers, betas and weights together.', 'Make one balancing change with a reason.'],
  intro: 'This lesson brings the unit together. You will review a practice portfolio for balance, using weights, sectors, main drivers and simulated betas, and make one change with a clear reason.',
  sections: [
    {h: 'A balance review', blocks: [
      {p: 'List each practice holding with its weight from the Portfolio page, its sector from the sector chart, its main driver from the company profile and its simulated beta. Then ask four questions. Does one sector dominate? Does one driver dominate? Is the overall beta much higher than you intended? Do any two holdings move together on most days? Write the answers down. If one stands out, make one change and note why.'},
      {table: {head: ['Check', 'Example finding', 'Possible change'], rows: [['Sector', '60% technology', 'Add a different sector'], ['Driver', 'Most depend on rates', 'Add holdings with other drivers'], ['Beta', 'Portfolio beta 1.4', 'Hold more cash or lower-beta shares'], ['Pairs', 'Two shares match 90% of days', 'Keep only one']]}}
    ]},
    {h: 'One change at a time', blocks: [
      {p: 'Making one change at a time, with a written reason, lets you see its effect. Making many changes at once makes it hard to learn anything. After two weeks, repeat the review and compare. Balance is about avoiding hidden big bets, not about owning everything. Because TradeQuest is a simulation, the goal is a habit of reviewing balance, which carries over to real investing.'},
      chk('Your review finds 60% in one sector. What is a sensible first step?', 'Add a holding from a different sector', ['Buy more in that same sector', 'Sell every holding at once', 'Ignore it'], ['That deepens the concentration.', 'That is an overreaction.', 'A large sector weight is worth addressing.'], 'One change toward balance, with a reason, is the aim.')
    ]}
  ],
  terms: [['Balance review', 'A check of weights, sectors, drivers and betas.'], ['Hidden big bet', 'Concentration that isn’t obvious from holdings alone.'], ['One change rule', 'Changing one thing at a time to learn its effect.']],
  recap: ['Review weights, sectors, drivers and betas.', 'Make one change with a written reason.', 'Repeat and compare after two weeks.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which TradeQuest page shows your holdings’ weights and sectors?', 'The Portfolio page', ['The lesson page for the current unit', 'The settings page', 'The XP page'], 'Its allocation and sector charts show weights.'),
    q('F', 'concept', 'Why make one balancing change at a time?', 'To learn its effect', ['Because many changes at once are banned', 'To raise fees', 'It is faster'], 'Single changes show clear cause and effect.'),
    c('A', 'Tech is $36,000 of a $60,000 practice portfolio. What is the tech weight?', 'pctOf', [36000, 60000], 'pct1', [36, 166.7, 24], ok => `Divide tech by the total: 36,000 ÷ 60,000 = ${ok}.`),
    c('A', 'Holdings: 50% beta 1.6, 30% beta 1.2, 20% cash. What is the portfolio beta?', 'weighted', [[[50, 1.6], [30, 1.2], [20, 0]]], 'num1', [2.8, 1.4, 0.6], ok => `Weight each beta: 0.5 × 1.6 + 0.3 × 1.2 + 0.2 × 0 = ${ok}.`),
    q('A', 'scenario', 'Two holdings match on 90% of days. What might you do?', 'Keep one and use the money elsewhere', ['Buy a third holding just like them', 'Ignore it', 'Sell everything'], 'Two near-identical holdings add little balance.'),
    q('A', 'scenario', 'Your portfolio beta is 1.5 but you wanted about 1.0. What fits?', 'Add cash or lower-beta holdings', ['Add more high-beta shares to balance it', 'Ignore beta', 'Borrow to buy more'], 'Adding lower-beta weight pulls the portfolio’s total beta down.'),
    q('N', 'reasoning', 'Why is balance about hidden bets, not owning everything?', 'Big bets hide in similar holdings', ['Owning everything is required', 'More holdings always help', 'Balance is illegal'], 'The aim is to avoid one factor dominating.'),
    q('N', 'reasoning', 'Why repeat the review after two weeks?', 'To see what your change did', ['To reset prices', 'To earn fees', 'It is required'], 'Comparing reviews shows the effect of changes.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'A correlation of −1 means two investments do what?', 'Move in perfect opposition', ['Move together in perfect step every day', 'Are unrelated', 'Never move'], 'Negative one is perfect opposite movement.'),
  xc(1, 'A', 'A 50/50 mix: one holding rose 12%, the other fell 2%. What is the mix return?', 'weighted', [[[50, 12], [50, -2]]], 'pct1', [14, 10, 7], ok => `Weight each: 0.5 × 12 + 0.5 × (−2) = ${ok}.`),
  xc(2, 'A', 'Two shares moved the same way on 27 of 30 days. What share of days is that?', 'pctOf', [27, 30], 'pct1', [27, 111.1, 3], ok => `Divide same-direction days by all days: 27 ÷ 30 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can a short same-direction count mislead?', 'Chance patterns appear in short periods', ['Short periods have no prices at all', 'Counts are illegal', 'It uses future data'], 'Few days let coincidences look meaningful.'),
  x(3, 'F', 'concept', 'When can mixing two holdings cut swings without cutting average return?', 'When they have similar returns and low correlation', ['When both holdings always move the same way', 'Never', 'Only with cash'], 'That is the “free lunch” of diversification.'),
  xc(3, 'A', 'A 60/40 mix: A gains 15%, B loses 5%. What is the mix return?', 'weighted', [[[60, 15], [40, -5]]], 'pct1', [10, 20, 5], ok => `Weight each: 0.6 × 15 + 0.4 × (−5) = ${ok}.`),
  x(4, 'A', 'scenario', 'Two homebuilders move together. What is the most likely reason?', 'A shared driver like rates', ['One of them owns all of the other’s shares', 'Coincidence', 'A sports result'], 'Both depend on the same factor, mortgage and interest rates.'),
  x(4, 'N', 'reasoning', 'Why do trading rules built on coincidences fail?', 'Chance patterns don’t repeat', ['Rules are illegal', 'Markets punish rules', 'Fees cancel them'], 'Without a real cause, the pattern stops.'),
  x(5, 'F', 'concept', 'What often happens to correlations in a market panic?', 'They rise', ['They drop to zero for every asset', 'They turn negative', 'They vanish'], 'Many assets fall together when investors rush for cash.'),
  x(5, 'A', 'scenario', 'Your plan only works if correlations stay low. What is the risk?', 'It may fail when it matters most', ['There is none, since correlations are fixed', 'Fees rise', 'Returns double'], 'Correlations often rise in crises, just when protection is needed.'),
  xc(6, 'A', 'A 70/30 portfolio: stocks fall 10% and bonds fall 4%. What is the change?', 'weighted', [[[70, -10], [30, -4]]], 'pct1', [-14, -7, -5.8], ok => `Weight each: 0.7 × (−10) + 0.3 × (−4) = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why can stocks and bonds fall together?', 'Rising rates can hurt both', ['Bonds always copy stocks', 'Bonds have no interest', 'It never happens'], 'Higher rates lower bond prices and can weigh on stocks.'),
  xc(7, 'A', 'Stocks are 80% with a 15% swing. What is weight × swing?', 'product', [0.8, 15], 'num1', [15, 95, 18.8], ok => `Multiply weight by swing: 0.8 × 15 = ${ok}.`),
  x(7, 'F', 'concept', 'What usually drives most of a 60/40 portfolio’s swings?', 'Stocks', ['Bonds, since they are 40% of the money', 'Cash', 'Fees'], 'Stocks swing far more than bonds, so they drive most of the movement.'),
  x(8, 'A', 'scenario', 'A bank and a homebuilder are in different sectors. What might link them?', 'Interest rates', ['Nothing, since their sectors are different', 'Oil prices', 'Their logos'], 'Both are sensitive to rate changes despite their different sectors.'),
  xc(8, 'A', 'Fuel-sensitive holdings are $9,000 of a $36,000 portfolio. What is their share?', 'pctOf', [9000, 36000], 'pct1', [9, 400, 36], ok => `Divide them by the total: 9,000 ÷ 36,000 = ${ok}.`),
  x(9, 'F', 'concept', 'In TradeQuest, what usually moves two companies the same way?', 'Whole market news', ['One company’s own product news', 'Your trades', 'Lesson progress'], 'Whole-market news acts on every fictional company.'),
  xc(9, 'A', 'A pair moved the same way on 13 of 26 days. What share is that?', 'pctOf', [13, 26], 'pct1', [13, 200, 26], ok => `Divide same-direction days by all days: 13 ÷ 26 = ${ok}.`),
  x(10, 'A', 'scenario', 'A balance review finds most holdings depend on one driver. What fits?', 'Add holdings with other drivers', ['Add more of the same driver for consistency', 'Ignore it', 'Sell everything'], 'Spreading drivers reduces hidden big bets.'),
  x(10, 'N', 'reasoning', 'Why write a reason for each balancing change?', 'To judge it later', ['To change prices', 'It earns badges', 'It is required'], 'Written reasons let you learn from each change.')
];

module.exports = {unit: 55, tier: 'compact', status: 'complete', title: 'Correlation and Portfolio Balance', lessons, exam, sources: SRC};
