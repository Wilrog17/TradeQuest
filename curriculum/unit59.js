/* Unit 59: Managing Losses and Investment Risk (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - A stop order becomes a market order once the stop price is reached, so in a fast-moving market it can fill at a
     price well away from the stop price; a stop-limit order becomes a limit order and may not fill at all
     (Investor.gov, Types of Orders; FINRA, Order Up: Six Common Types of Stock Orders).
   - Diversification and asset allocation can help manage risk; investments can lose value; higher potential return
     comes with higher risk (SEC, Beginners’ Guide to Asset Allocation; Investor.gov, Asset Allocation and
     Diversification; Investor.gov, Risk and return).
   Loss limits such as “1% of the account per trade” and “a 10% stop” are teaching examples, not advice. Borrowing
   (margin) is mentioned only qualitatively: borrowed money magnifies losses, which can exceed what you put in.
   TradeQuest practice trades are market orders only; stop orders are described, not simulated. All numbers are
   fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'guide', 'alloc', 'risk');

const lessons = [
{
  title: 'Losses Are Part of Investing', level: 'Foundational', minutes: 5,
  objectives: ['Explain why losses are normal.', 'Tell a temporary fall from a permanent loss.', 'Calculate a loss in dollars and percent.'],
  intro: 'Every investor who owns shares or funds will see losses, sometimes large ones. Managing risk doesn’t mean avoiding all losses. It means keeping losses to a size you can survive and learning from them.',
  sections: [
    {h: 'Two kinds of loss', blocks: [
      {p: 'A **temporary decline** is a fall in price that later recovers, such as a broad market drop that reverses over the following years. A **permanent loss** is money that does not come back, for example when a company fails or when you sell at a low price and never reinvest. The SEC’s risk materials remind investors that any investment can lose value, and that higher potential returns usually come with bigger swings. The goal of risk management is to make sure that temporary declines stay survivable and that permanent losses stay small. Most of the damage in investing comes from a few large losses, not from many small ones.'},
      {table: {head: ['Type', 'Example', 'Key question'], rows: [['Temporary decline', 'A broad fund falls 20% in a bad year', 'Can I hold through it?'], ['Permanent loss', 'A single company goes bankrupt', 'Was the position too big?'], ['Locked-in loss', 'Selling a fund at the bottom in panic', 'Did I follow my plan?']]}}
    ]},
    {h: 'Measuring a loss', blocks: [
      {p: 'A loss can be measured in dollars or in percent. If you invest $2,000 and it falls to $1,700, you have lost $300, or 15%. Percent helps you compare losses across holdings of different sizes. Dollars tell you what the loss means for your life and goals. Both matter. A 50% loss on a $200 holding is painful but small in dollars; a 10% loss on your whole savings may matter much more. When you plan, think about both: how far each holding could fall, and what that would cost you in dollars if it did. The rest of this unit shows tools for keeping both numbers in check.'},
      chk('You invest $2,000 and it falls to $1,700. What is the loss in percent?', '−15%', ['−30%', '−17.6%', '−3%'], ['That doubles the real loss of $300 on $2,000.', 'That divides by $1,700 instead of the $2,000 you put in.', 'That uses the $300 as if it were in hundreds.'], 'Divide the $300 loss by the $2,000 you invested: −300 ÷ 2,000 = −15%.')
    ]}
  ],
  terms: [['Temporary decline', 'A fall in value that later recovers.'], ['Permanent loss', 'Money that does not come back.'], ['Locked-in loss', 'A loss made final by selling.']],
  recap: ['Losses are a normal part of investing.', 'Temporary declines and permanent losses differ.', 'Measure losses in both dollars and percent.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'A broad fund falls 20% and recovers two years later. What kind of loss was that?', 'A temporary decline', ['A permanent loss', 'A locked-in loss', 'A fee'], 'The value came back, so the fall was temporary rather than permanent.'),
    q('F', 'concept', 'A company you own goes bankrupt and its shares become worthless. What is this?', 'A permanent loss', ['A temporary decline', 'A paper gain', 'A rebalancing trade'], 'The money does not come back, so the loss is permanent.'),
    q('F', 'concept', 'What is the aim of managing investment risk?', 'Keep losses survivable', ['Avoid every possible loss', 'Make losses impossible', 'Trade only in rising markets'], 'All investments can lose value; the aim is to keep losses to a size you can survive.'),
    c('A', 'You invest $5,000 and it falls to $4,100. What is the loss in percent?', 'pctChange', [5000, 4100], 'pct1', [-9, 22, -22], ok => `Divide the $900 loss by the $5,000 invested: −900 ÷ 5,000 = ${ok}.`),
    c('A', 'A $1,200 holding falls 25%. What is the loss in dollars?', 'share', [1200, 25], 'usd', [900, 25, 480], ok => `Take 25% of $1,200: 1,200 × 0.25 = ${ok}.`),
    q('A', 'scenario', 'A fund falls 18% and you sell at the low out of fear, then never buy back. What happened?', 'You turned a decline into a locked-in loss', ['You avoided all further risk at no cost', 'You made a temporary decline smaller', 'Nothing, since the fall was only on paper'], 'Selling at the low makes the loss final and misses any recovery.'),
    q('N', 'reasoning', 'Why can a small percent loss matter more than a big one?', 'Dollars depend on how much is at stake', ['Percent losses always matter more than dollars', 'Small losses can’t recover', 'Big losses are taxed away'], 'A 10% loss on all your savings can cost far more than 50% of a tiny holding.'),
    q('N', 'reasoning', 'Why does most damage come from a few large losses?', 'Large losses need huge gains to recover', ['Many small losses always hurt more than a big one', 'Large losses are always temporary', 'Markets ignore large losses'], 'Big losses are hard to win back, so avoiding them protects long-term growth.')
  ]
},
{
  title: 'Losses Compound Too', level: 'Foundational', minutes: 5,
  objectives: ['Calculate the gain needed after a loss.', 'Calculate the effect of two losses in a row.', 'Explain why limiting big losses matters.'],
  intro: 'Compounding works on losses as well as gains. Two falls in a row shrink money more than you might expect, and every loss needs a bigger percentage gain to undo. Seeing this maths clearly makes the case for limiting losses.',
  sections: [
    {h: 'Losses in a row', blocks: [
      {p: 'Suppose $10,000 falls 20% to $8,000, then falls another 20%. The second fall is 20% of $8,000, which is $1,600, so the balance ends at $6,400. That is a total loss of 36%, not 40%, because the second fall applies to a smaller amount. The same logic means a 20% rise followed by a 20% fall does not bring you back to where you started: $10,000 becomes $12,000, then $9,600. Swings in both directions drag on the result. This is one reason why steadier portfolios can end up close to more volatile ones over time, even with lower average yearly returns.'},
      {table: {head: ['Path', 'After step 1', 'After step 2', 'Total'], rows: [['−20%, then −20%', '$8,000', '$6,400', '−36%'], ['+20%, then −20%', '$12,000', '$9,600', '−4%'], ['−20%, then +20%', '$8,000', '$9,600', '−4%']]}}
    ]},
    {h: 'Climbing back', blocks: [
      {p: 'After a loss, you need a larger percentage gain to return to your start. A 10% loss needs about an 11% gain. A 25% loss needs about 33%. A 50% loss needs 100%, which may take many years. The deeper the hole, the harder the climb. This is the arithmetic behind position caps, diversification and stop rules: each one tries to keep any single loss small enough that recovery is realistic. It also explains why chasing back losses with bigger, riskier bets is dangerous. If that bet fails too, the hole gets deeper and the climb back gets steeper.'},
      chk('$10,000 rises 20%, then falls 20%. What is it worth now?', '$9,600', ['$10,000', '$8,000', '$12,000'], ['The fall applies to $12,000, so it is larger than the rise.', 'That applies only the fall, starting from $10,000.', 'That is the value after the rise, before the fall.'], 'A rise to $12,000, then a 20% fall of $2,400, leaves $9,600.')
    ]}
  ],
  terms: [['Compounding losses', 'Each loss applies to a smaller balance than the last.'], ['Volatility drag', 'The cost of big swings on long-run results.'], ['Recovery gain', 'The percentage rise needed to undo a loss.']],
  recap: ['Back-to-back losses shrink money quickly.', 'Up then down by the same percent leaves less.', 'Bigger losses need much bigger recoveries.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'After a 25% loss, roughly what gain gets you back to the start?', 'About 33%', ['About 25%', 'About 20%', 'About 75%'], 'The remaining 75% must grow by a third: 25 ÷ 75 is about 33%.'),
    q('F', 'concept', 'A 20% rise then a 20% fall leaves you where, compared with the start?', 'Slightly below the start', ['Exactly at the start', 'Slightly above the start', '40% below the start'], 'The fall applies to a bigger balance, so you end lower than you began.'),
    c('A', '$8,000 falls 10%, then falls another 10%. What is it worth now?', 'fv', [8000, -0.1, 2], 'usd', [6400, 7200, 7280], ok => `Each fall multiplies by 0.90: 8,000 × 0.9 × 0.9 = ${ok}.`),
    c('A', 'A holding drops from $6,000 to $3,000. What gain gets it back to $6,000?', 'pctChange', [3000, 6000], 'pct1', [50, 200, 30], ok => `Divide the $3,000 needed by the $3,000 left: 3,000 ÷ 3,000 = ${ok}.`),
    c('A', '$4,000 rises 50%, then falls 50%. What is it worth now?', 'product', [4000, 1.5, 0.5], 'usd', [4000, 6000, 2000], ok => `Rise to $6,000, then halve it: 4,000 × 1.5 × 0.5 = ${ok}.`),
    q('A', 'scenario', 'You lost 30% and plan a risky bet to win it back fast. What is the danger?', 'Another loss makes the climb even steeper', ['Nothing; a bigger bet recovers losses faster', 'There is no danger after a loss', 'Losses reset to zero each year'], 'Chasing losses with bigger bets can deepen the hole.'),
    q('N', 'reasoning', 'Why does a −20% then −20% path lose 36%, not 40%?', 'The second fall applies to a smaller balance', ['Fees reduce the second fall', 'The market caps total losses', 'Percent losses can’t be added, so it is 36% by rule'], '20% of $8,000 is less than 20% of $10,000, so the second drop is smaller.'),
    q('N', 'reasoning', 'Why do position caps make recovery more realistic?', 'They keep any one loss small enough to climb back from', ['They prevent prices from falling', 'They make sure every loss recovers within a year', 'They make every holding grow'], 'Small losses need modest gains; capped positions limit the size of the hole.')
  ]
},
{
  title: 'Stop Orders', level: 'Applied', minutes: 5,
  objectives: ['Explain how a stop order works.', 'Explain gaps and why fills can differ.', 'Compare stop and stop-limit orders.'],
  intro: 'A stop order tells your broker to sell if the price falls to a level you choose. It can limit losses without you watching the screen, but it has real limits that every investor should understand before relying on it.',
  sections: [
    {h: 'How a stop works', blocks: [
      {p: 'A **stop order** (often called a stop-loss order when used to sell) waits until the share trades at or below your **stop price**. At that point it becomes a market order and sells at the next available price. Investor.gov notes that this price can be quite different from the stop price in a fast-moving market. If bad news comes out overnight, a share can open far below your stop. This is called a **gap**, and your order may fill at the lower opening price. A **stop-limit order** becomes a limit order instead, so it won’t sell below your limit price, but it may not sell at all if the price falls straight past it.'},
      {table: {head: ['Order', 'When triggered', 'Main risk'], rows: [['Stop (stop-loss)', 'Becomes a market order', 'May fill well below the stop'], ['Stop-limit', 'Becomes a limit order', 'May not fill at all'], ['No order', 'Nothing happens automatically', 'You must watch and act yourself']]}}
    ]},
    {h: 'Using stops sensibly', blocks: [
      {p: 'Stops suit some situations better than others. They can make sense for shorter-term trades or individual shares where you want a firm exit. For a long-term, diversified fund, a stop can sell you out during an ordinary dip just before a recovery. Placing a stop too close to the current price makes it likely to trigger on normal daily swings. Placing it too far away limits little. Many people base the distance on how much the share usually moves, as Unit 54 described. TradeQuest practice trades are market orders only, so you can practise by writing a stop price in your journal and acting on it yourself.'},
      chk('You set a stop at $45. Bad news comes out overnight and the share opens at $39. What is the likely result?', 'It sells near $39', ['It sells at exactly $45', 'It doesn’t sell at all', 'It sells at $42, halfway'], ['A stop becomes a market order, so it takes the next price, not the stop.', 'A plain stop does trigger; a stop-limit is the one that might not fill.', 'Nothing sets the price halfway; the market price decides.'], 'Once triggered, the stop becomes a market order and fills at the gap-down price.')
    ]}
  ],
  terms: [['Stop order', 'An order that becomes a market order once a stop price trades.'], ['Stop-limit order', 'An order that becomes a limit order once a stop price trades.'], ['Gap', 'A jump in price between one trade and the next, often overnight.']],
  recap: ['A stop becomes a market order when triggered.', 'Gaps can make it fill below the stop.', 'Stop-limits may not fill at all.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'When a sell stop order is triggered, what does it become?', 'A market order', ['A limit order', 'A cancelled order', 'A buy order'], 'A plain stop turns into a market order and takes the next available price.'),
    q('F', 'concept', 'Which order may not fill at all if the price falls quickly past it?', 'A stop-limit order', ['A plain stop order', 'A market order', 'A buy market order'], 'Once triggered it becomes a limit order, which only fills at the limit or better.'),
    q('F', 'concept', 'A share closes at $50 and opens the next day at $44. What is this jump called?', 'A gap', ['A spread', 'A dividend', 'A split'], 'A gap is a jump in price between one trade and the next.'),
    c('A', 'You buy at $60 and set a stop 10% lower. What is the stop price?', 'product', [60, 0.9], 'usd2', [50, 54.6, 66], ok => `A stop 10% lower keeps 90% of the price: 60 × 0.90 = ${ok}.`),
    c('A', 'Your stop at $36 fills at $33 after a gap. How much below the stop did it fill?', 'diff', [36, 33], 'usd2', [33, 36, 69], ok => `Subtract the fill price from the stop: $36 − $33 = ${ok} a share.`),
    q('A', 'scenario', 'A stop 1% below the price on a share that moves 3% a day keeps triggering. What fits?', 'Widen it to suit the share’s normal swings', ['Move it closer, so losses stay even smaller', 'Use stops on every fund you own', 'Switch to trading every hour'], 'A stop inside normal daily moves triggers on noise rather than real trouble.'),
    q('A', 'scenario', 'You want a firm exit on a short-term trade in TradeQuest. What can you do?', 'Write a stop in your journal and act on it', ['Place a stop order in the app', 'Place a stop order on the trade screen', 'Wait for the app to sell it'], 'Practice trades are market orders only, so you carry out the stop yourself.'),
    q('N', 'reasoning', 'Why can a stop on a broad long-term fund backfire?', 'It may sell during a dip before a recovery', ['Broad funds fall too slowly to ever reach a stop', 'Stops raise the fund’s fees', 'Funds never fall far enough'], 'Ordinary market dips can trigger the stop and lock in a temporary loss.')
  ]
},
{
  title: 'Sizing to Limit Losses', level: 'Applied', minutes: 5,
  objectives: ['Link stop distance to position size.', 'Calculate the dollar risk on a trade.', 'Choose a size that fits a loss limit.'],
  intro: 'A stop tells you where you plan to get out; position size decides how much that exit costs. Unit 55 introduced sizing. This lesson connects the two, so that a planned loss stays within a limit you set in advance.',
  sections: [
    {h: 'Risk per trade', blocks: [
      {p: 'Your **dollar risk** on a trade is roughly the number of shares times the gap between your entry price and your planned exit. If you buy 100 shares at $40 with an exit plan at $36, you risk about $4 a share, or $400. Some traders set a **loss limit** per idea, such as 1% of the account. On a $30,000 account, 1% is $300. To keep within it at a $4 stop distance, you could buy about 75 shares. Remember that gaps can make the real loss larger than planned, so the limit is a target, not a guarantee. Smaller sizes leave more room for those surprises.'},
      {table: {head: ['Account', 'Limit', 'Dollar limit', 'Stop distance', 'Shares'], rows: [['$30,000', '1%', '$300', '$4', '75'], ['$30,000', '1%', '$300', '$2', '150'], ['$10,000', '2%', '$200', '$5', '40']]}}
    ]},
    {h: 'Wider stop, smaller size', blocks: [
      {p: 'The table shows a useful pattern. With the same dollar limit, a wider stop means fewer shares, and a tighter stop allows more. This lets you give a jumpy share more room to move without risking more money. It also shows why a tight stop isn’t automatically safer: if it is so tight that it triggers on normal moves, you may take many small losses that add up. For long-term holdings without a stop, the same idea works with position caps instead. You decide the most you’d accept losing if the holding halved, and size it so that loss fits your plan.'},
      chk('Your limit is $250 and your stop is $5 below entry. How many shares fit?', '50', ['250', '1,250', '5'], ['That treats the dollar limit as a share count.', 'That multiplies the limit by the stop distance.', 'That uses the stop distance as the share count.'], 'Divide the dollar limit by the risk per share: 250 ÷ 5 = 50 shares.')
    ]}
  ],
  terms: [['Dollar risk', 'Shares times the gap between entry and planned exit.'], ['Loss limit', 'The most you plan to lose on one idea.'], ['Stop distance', 'The gap between entry price and stop price.']],
  recap: ['Dollar risk is shares times stop distance.', 'A loss limit sets the most to risk per idea.', 'A wider stop means fewer shares.'],
  sources: [SRC.orders, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which two numbers set your dollar risk on a trade with a stop?', 'Share count and stop distance', ['Share price and dividend', 'Account size and fees', 'Volume and market cap'], 'Shares times the gap between entry and exit gives the planned dollar loss.'),
    q('F', 'concept', 'With the same dollar limit, what does a wider stop mean?', 'Fewer shares', ['More shares', 'The same number of shares', 'No stop is needed'], 'More risk per share means fewer shares fit within the same dollar limit.'),
    c('A', 'You buy 80 shares at $30 with a stop at $27. What is your dollar risk?', 'product', [80, 3], 'usd', [2400, 2160, 83], ok => `Risk per share is $3, so 80 × $3 = ${ok}.`),
    c('A', 'Your account is $40,000 and your limit is 1%. What is the dollar limit?', 'share', [40000, 1], 'usd', [4000, 40, 1000], ok => `Take 1% of $40,000: 40,000 × 0.01 = ${ok}.`),
    c('A', 'Your limit is $360 and your stop is $4 below entry. How many shares fit?', 'ratio', [360, 4], 'int', [1440, 364, 36], ok => `Divide the limit by the risk per share: 360 ÷ 4 = ${ok} shares.`),
    q('A', 'scenario', 'A share often gaps 8% on news, and your stop is 3% away. What fits?', 'Size smaller to allow for gaps', ['Size larger, since the stop protects you', 'Remove the stop and size up', 'Ignore gaps; stops always fill exactly'], 'Gaps can push the real loss past the plan, so a smaller size leaves a buffer.'),
    q('N', 'reasoning', 'Why is a very tight stop not automatically safer?', 'It can trigger often and pile up small losses', ['It always fills at the stop price, so it’s exact', 'It removes the chance of gaps', 'It increases your position size safely'], 'Normal swings can hit a tight stop repeatedly, and each small loss adds up.'),
    q('N', 'reasoning', 'How can you limit losses on a long-term holding without a stop?', 'Size it so a big fall still fits your plan', ['Check its price every hour and sell on any dip', 'Check its price every hour', 'Only buy it after it has risen'], 'Position caps keep even a 50% fall within a loss you can accept.')
  ]
},
{
  title: 'Diversification as Loss Control', level: 'Applied', minutes: 5,
  objectives: ['Explain how diversification limits single losses.', 'Calculate a portfolio loss from one failed holding.', 'Recognise what diversification can’t do.'],
  intro: 'A single failed company can wipe out a concentrated portfolio, but it barely dents a broad one. Diversification is the oldest loss-control tool there is, and it works without any orders or predictions.',
  sections: [
    {h: 'Shrinking the single-company risk', blocks: [
      {p: 'If one company makes up half your portfolio and it fails, you lose half your money. If it is one of 25 equal holdings, the same failure costs about 4%. That is the core idea of diversification, which the SEC’s guide describes as spreading money across and within asset types so that one bad result does less harm. Broad index funds do this automatically by holding hundreds or thousands of companies. Diversification can’t tell you which companies will fail; it simply makes sure that no single failure decides your future. It also reduces the temptation to make large, emotional bets on one story.'},
      {table: {head: ['Holdings', 'Weight each', 'Loss if one goes to zero'], rows: [['2 equal', '50%', '50%'], ['10 equal', '10%', '10%'], ['25 equal', '4%', '4%']]}}
    ]},
    {h: 'What it can’t do', blocks: [
      {p: 'Diversification lowers the risk tied to any one company, but it can’t remove **market risk**, the risk that most shares fall together. In a broad market drop, a well-diversified share portfolio still falls. That is where asset allocation comes in: holding some bonds and cash alongside shares softens those broad falls, as Units 52 and 56 explained. Diversification also can’t protect you if all your holdings secretly share the same driver, such as several companies that depend on one industry. Checking sectors and fund overlap, as earlier units showed, keeps your diversification real rather than just a long list of names.'},
      chk('One of 20 equal holdings goes to zero. Roughly how much does the portfolio lose?', '5%', ['20%', '50%', '1%'], ['That treats the number of holdings as the loss.', 'That would need the holding to be half the portfolio.', 'That would need about 100 equal holdings.'], 'Each holding is 100 ÷ 20 = 5% of the total, so that is the loss.')
    ]}
  ],
  terms: [['Single-company risk', 'The risk that one firm’s problems hurt you.'], ['Market risk', 'The risk that most shares fall together.'], ['Hidden concentration', 'Holdings that look different but share one driver.']],
  recap: ['Diversification limits damage from one failure.', 'It can’t remove market-wide falls.', 'Check sectors and overlap to keep it real.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which risk does diversification reduce most?', 'Single-company risk', ['Market-wide risk', 'Inflation risk', 'Interest-rate risk'], 'Spreading money across many firms limits the damage from any one failure.'),
    q('F', 'concept', 'Which risk remains even in a well-diversified share portfolio?', 'Market risk', ['Single-company risk', 'Fee risk', 'Rounding risk'], 'When most shares fall together, a diversified share portfolio falls too.'),
    c('A', 'One holding is 8% of a $50,000 portfolio and it goes to zero. What is the loss?', 'share', [50000, 8], 'usd', [8000, 400, 46000], ok => `Take 8% of $50,000: 50,000 × 0.08 = ${ok}.`),
    c('A', 'You hold 40 equal shares. What weight is each one?', 'ratio', [100, 40], 'pct1', [40, 4, 0.4], ok => `Divide 100% by 40 holdings: 100 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Your five shares are all small chip makers. What is the risk?', 'They may all fall on the same industry news', ['None, since there are five of them', 'Nothing, since five shares count as diversified', 'Chip makers never fall together'], 'Holdings that share one driver give hidden concentration.'),
    q('A', 'scenario', 'The market falls 25% and your diversified share fund falls 23%. What fits?', 'Diversification can’t stop market-wide falls', ['The fund must be poorly diversified to fall that much', 'You should have held one share', 'Diversification has stopped working'], 'Market risk affects most shares at once, so broad funds still fall.'),
    q('N', 'reasoning', 'Why does diversification work without predictions?', 'It limits damage from whichever firm fails', ['It predicts which firms will fail and avoids them', 'It only buys firms that will grow', 'It sells failing firms in advance'], 'You don’t need to know which company fails if none is big enough to sink you.'),
    q('N', 'reasoning', 'Why add bonds or cash on top of diversified shares?', 'They soften market-wide falls in shares', ['They remove the risk of any one company failing', 'They always beat shares', 'They stop all losses'], 'Asset allocation handles the market risk that diversification can’t remove.')
  ]
},
{
  title: 'Cash as a Safety Buffer', level: 'Applied', minutes: 5,
  objectives: ['Explain why an emergency fund protects investments.', 'Calculate an emergency fund target.', 'See how cash avoids forced selling.'],
  intro: 'Many investing losses become permanent because people have to sell at the wrong time to pay a bill. Keeping enough cash outside your investments protects your portfolio from that forced selling.',
  sections: [
    {h: 'Avoiding forced sales', blocks: [
      {p: 'Market falls often arrive at the same time as other bad news, such as job losses or cut hours. If you have no cash buffer, you may have to sell investments at low prices to cover rent or food. That turns a temporary decline into a permanent loss. An **emergency fund**, often three to six months of essential expenses, as earlier units described, sits in a safe, easy-to-reach account. It lets you leave your investments alone during a downturn. Money you need within the next few years also belongs in safer places, because shares can stay down for a long time.'},
      {table: {head: ['Money for', 'Time until needed', 'Typical home'], rows: [['Emergencies', 'Any time', 'Insured savings account'], ['A planned purchase', '1–3 years', 'Savings, CDs or short-term bonds'], ['Retirement', '10+ years', 'A diversified investment mix']]}}
    ]},
    {h: 'Cash inside a portfolio', blocks: [
      {p: 'Some investors also hold a small amount of cash inside their portfolio. It can be used to rebalance after a fall without selling anything else, and it reduces how far the whole portfolio drops. The trade-off is that cash usually earns less than shares over long periods and loses buying power to inflation. So the aim is enough cash for safety and flexibility, not as much as possible. In your TradeQuest account, uninvested cash shows on the Portfolio page. Notice how it steadies your total value on days when share prices swing.'},
      chk('Your essential costs are $2,200 a month. What is a four-month emergency fund?', '$8,800', ['$2,200', '$6,600', '$26,400'], ['That covers only one month.', 'That covers three months, not four.', 'That covers a full year.'], 'Multiply the monthly costs by four: 2,200 × 4 = $8,800.')
    ]}
  ],
  terms: [['Emergency fund', 'Cash set aside for unexpected costs.'], ['Forced selling', 'Selling investments because you need the money now.'], ['Cash buffer', 'Cash that lets you avoid forced sales.']],
  recap: ['Forced sales turn declines into permanent losses.', 'An emergency fund protects your investments.', 'Some cash adds flexibility but earns less.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What turns a temporary decline into a permanent loss most often?', 'Being forced to sell at a low price', ['Holding a broad fund through the decline', 'Rebalancing on schedule', 'Owning a broad fund'], 'Selling at the low makes the loss final.'),
    q('F', 'concept', 'Where should money needed within a year or two usually sit?', 'In safer, easy-to-reach accounts', ['In a single growth share', 'In long-term share funds', 'In borrowed investments'], 'Shares can stay down for years, so near-term money needs safer homes.'),
    c('A', 'Your essential costs are $1,800 a month. What is a six-month fund?', 'target', [1800, 6], 'usd', [1806, 3600, 21600], ok => `Multiply monthly costs by six: 1,800 × 6 = ${ok}.`),
    c('A', 'A portfolio is $40,000 shares and $10,000 cash. What is the cash weight?', 'pctOf', [10000, 50000], 'pct1', [25, 10, 40], ok => `Divide cash by the total of $50,000: 10,000 ÷ 50,000 = ${ok}.`),
    c('A', 'Shares are 80% of a portfolio and fall 20%; cash stays flat. What is the total fall?', 'product', [80, 20, 0.01], 'num1', [20, 100, 1.6], ok => `Shares are 80% of the total: 0.80 × 20% = ${ok}% overall.`),
    q('A', 'scenario', 'You lose your job as markets fall 30%, and you have no savings. What is the risk?', 'You may have to sell investments at a low', ['Your investments are protected anyway', 'Markets always recover within a week', 'Job loss doesn’t affect investments'], 'Without a buffer, bills can force sales at the worst time.'),
    q('N', 'reasoning', 'Why not hold most of a long-term portfolio in cash?', 'Cash usually earns less and loses to inflation', ['Cash is riskier than shares in a long downturn', 'Cash can’t be withdrawn', 'Cash always loses its value quickly'], 'Safety has a cost: lower growth and lost buying power over time.'),
    q('N', 'reasoning', 'How does cash inside a portfolio help after a fall?', 'It can fund rebalancing without other sales', ['It rises when shares fall', 'It removes market risk from the share part too', 'It guarantees a recovery'], 'Cash can buy the underweight part without selling anything else.')
  ]
},
{
  title: 'When to Cut a Loss', level: 'Applied', minutes: 5,
  objectives: ['Use a thesis to decide when to sell.', 'Tell price-based and reason-based exits apart.', 'Avoid averaging down without a reason.'],
  intro: 'Deciding when to sell a losing investment is one of the hardest choices in investing. A clear reason for owning it, written down in advance, turns that emotional choice into a simple check.',
  sections: [
    {h: 'Exits based on reasons', blocks: [
      {p: 'Your **thesis** is the reason you own an investment: for example, “sales are growing fast and debt is low”. A reason-based exit says you will sell if the thesis breaks, such as two years of falling sales or debt suddenly doubling. A price-based exit, like a stop, sells when the price falls a set amount. Many investors use both: a price rule for short-term trades, and a thesis rule for long-term holdings. For a broad index fund held for a far-off goal, the thesis is usually about the plan itself, so a price fall alone is rarely a reason to sell. Each approach is easier to follow when written down before buying.'},
      {table: {head: ['Exit type', 'Trigger', 'Suits'], rows: [['Price-based', 'Price falls to a set level', 'Short-term trades'], ['Reason-based', 'The thesis breaks', 'Long-term single shares'], ['Plan-based', 'Goals or time horizon change', 'Broad funds for long goals']]}}
    ]},
    {h: 'Averaging down', blocks: [
      {p: '**Averaging down** means buying more of something after its price falls, which lowers your average cost. It can make sense when the thesis is intact and the holding is still within its cap, for example a broad fund during a market drop. It is risky when you do it only to make a loss feel smaller, because you add more money to an idea that may be failing. If you bought 50 shares at $40 and 50 more at $30, your average cost is $35. That looks better, but it doesn’t change what the business is worth. Before averaging down, ask whether you would make the purchase if you didn’t already own any.'},
      chk('You bought 50 shares at $40 and 50 more at $30. What is your average cost?', '$35', ['$30', '$40', '$70'], ['That is only the second purchase price.', 'That is only the first purchase price.', 'That adds the two prices instead of averaging them.'], 'Total cost is $2,000 + $1,500 = $3,500 for 100 shares, so $35 each.')
    ]}
  ],
  terms: [['Thesis', 'Your written reason for owning an investment.'], ['Averaging down', 'Buying more after a fall to lower your average cost.'], ['Reason-based exit', 'Selling when the reason for owning breaks.']],
  recap: ['Write your reason for owning before you buy.', 'Sell when the reason breaks, not just the price.', 'Average down only if you’d buy it fresh.'],
  sources: [SRC.guide, SRC.orders],
  quiz: [
    q('F', 'concept', 'What is your “thesis” for an investment?', 'Your written reason for owning it', ['The price you paid for it', 'Its dividend schedule', 'Its ticker symbol'], 'The thesis states why you own it, which tells you when to rethink.'),
    q('F', 'concept', 'Buying more after a fall to lower your average cost is called what?', 'Averaging down', ['Rebalancing', 'A stop order', 'Diversification'], 'Averaging down lowers your average cost, for better or worse.'),
    c('A', 'You bought 100 shares at $20 and 100 more at $14. What is your average cost?', 'weighted', [[[100, 20], [100, 14]]], 'usd2', [14, 20, 34], ok => `Total cost $3,400 ÷ 200 shares = ${ok} a share.`),
    c('A', 'You bought 30 shares at $50 and 90 more at $30. What is your average cost?', 'weighted', [[[30, 50], [90, 30]]], 'usd2', [40, 30, 80], ok => `Total cost $4,200 ÷ 120 shares = ${ok} a share.`),
    q('A', 'scenario', 'Your thesis was “sales grow every year”. Sales fell two years in a row. What fits?', 'Review and likely sell, since the thesis broke', ['Hold until the price gets back to cost', 'Buy more, since it’s cheaper now', 'Ignore sales and watch only the price'], 'A broken thesis means the reason for owning no longer holds.'),
    q('A', 'scenario', 'Your broad index fund fell 15% in a market drop. Your goal is 20 years away. What fits?', 'Hold or rebalance as your plan says', ['Sell it all, since it fell', 'Set a tight stop to get out quickly', 'Switch to one share to recover faster'], 'For a long goal, a market fall alone rarely breaks a plan-based thesis.'),
    q('N', 'reasoning', 'When is averaging down most risky?', 'When it is done only to ease a loss', ['When the fund is broad and in plan', 'When the thesis is still intact', 'When the holding is under its cap'], 'Adding money just to feel better can deepen a loss in a failing idea.'),
    q('N', 'reasoning', 'Why doesn’t a lower average cost change a share’s value?', 'Value depends on the business, not your cost', ['Average costs are always wrong', 'Brokers ignore average costs', 'A lower average cost makes the shares worth more'], 'Your cost is personal history; the business decides what the share is worth.')
  ]
},
{
  title: 'Avoiding Ruinous Risks', level: 'Applied', minutes: 5,
  objectives: ['Name risks that can cause permanent ruin.', 'Explain how borrowing magnifies losses.', 'Calculate a leveraged loss.'],
  intro: 'Some losses are painful; others can end your investing for years. The risks most likely to cause ruin are borrowing to invest, putting everything in one idea, and investing money you can’t afford to lose.',
  sections: [
    {h: 'Borrowing magnifies losses', blocks: [
      {p: 'Investing with borrowed money, such as a margin loan from a broker, increases your exposure beyond what you own. Gains are bigger, but so are losses. If you put in $5,000 of your own money and borrow $5,000, a 30% fall on the $10,000 position costs $3,000, which is 60% of your own money. The loan still has to be repaid, with interest, whatever happens. A large enough fall can wipe out everything you put in and leave you owing more. Earlier units on margin explained that brokers can also sell your holdings without asking if your account falls too far.'},
      {table: {head: ['Own money', 'Borrowed', 'Position', 'Market fall', 'Loss on own money'], rows: [['$5,000', '$0', '$5,000', '30%', '30%'], ['$5,000', '$5,000', '$10,000', '30%', '60%'], ['$5,000', '$10,000', '$15,000', '30%', '90%']]}}
    ]},
    {h: 'Other routes to ruin', blocks: [
      {p: 'Concentration is the second route: putting most of your savings in one share, one sector or one hot asset. Even good companies can fall 70% or more, and some never recover. The third route is investing money you need soon or can’t afford to lose, such as rent money or an emergency fund. Promises of quick, guaranteed returns are a common sign of scams, which regulators warn about often. A useful rule is to avoid any position where a bad outcome would change your life. Survival comes first, because staying invested is what lets compounding work.'},
      chk('You put in $4,000 and borrow $4,000. The position falls 25%. What share of your money is lost?', '50%', ['25%', '100%', '12.5%'], ['That ignores the borrowed half of the position.', 'That would need a 50% fall in the position.', 'That halves the fall instead of doubling it.'], 'The $8,000 position loses $2,000, which is half of your $4,000.')
    ]}
  ],
  terms: [['Leverage', 'Using borrowed money to increase your position.'], ['Margin loan', 'Money borrowed from a broker to invest.'], ['Ruin', 'A loss so large you can’t recover or keep investing.']],
  recap: ['Borrowing magnifies losses on your own money.', 'Concentration can cause permanent damage.', 'Never invest money you can’t afford to lose.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What does borrowing to invest do to losses on your own money?', 'Makes them larger', ['Makes them smaller', 'Leaves them unchanged', 'Removes them entirely'], 'Borrowing increases the position, so the same fall costs more of your money.'),
    q('F', 'concept', 'Which money should never be invested in risky assets?', 'Money you need for rent soon', ['Money for a goal 30 years away', 'Money already in a broad fund', 'Money set aside for long-term growth'], 'Money needed soon could be lost just when you need it.'),
    c('A', 'You use $3,000 of your own and $3,000 borrowed. The position falls 20%. What is the dollar loss?', 'share', [6000, 20], 'usd', [600, 3000, 1600], ok => `Take 20% of the $6,000 position: 6,000 × 0.20 = ${ok}.`),
    c('A', 'You invest $2,000 of your own plus $6,000 borrowed. The position falls 15%. What is the dollar loss?', 'share', [8000, 15], 'usd', [300, 900, 2000], ok => `Take 15% of the $8,000 position: 8,000 × 0.15 = ${ok}.`),
    q('A', 'scenario', 'Someone offers “guaranteed” 5% a week if you send money today. What fits?', 'Treat it as a likely scam and walk away', ['Send a small amount to test it', 'Borrow money to invest more of it', 'Ask them for a written guarantee before you pay'], 'Guaranteed high returns and pressure to act fast are classic scam signs.'),
    q('A', 'scenario', 'A share is 70% of your savings and you’re sure it will rise. What fits?', 'Cut it to a size a big fall wouldn’t ruin', ['Keep it, since you’re sure it will rise', 'Borrow to buy even more of it', 'Move the rest of your savings into it'], 'Even strong companies can fall sharply; a cap protects your future.'),
    q('N', 'reasoning', 'Why can a leveraged loss exceed your own money?', 'The loan must be repaid whatever happens', ['Brokers add a penalty to all losses', 'Borrowed money can’t fall in value', 'The broker covers losses beyond your own money'], 'If the position falls far enough, you still owe the loan after your money is gone.'),
    q('N', 'reasoning', 'Why does survival come first in investing?', 'Staying invested lets compounding work', ['Survival guarantees high returns', 'Losses never matter long-term', 'Only big, concentrated bets can build real wealth'], 'A ruinous loss stops compounding; avoiding it keeps your future options open.')
  ]
},
{
  title: 'Learning From a Loss', level: 'Applied', minutes: 5,
  objectives: ['Review a loss without blame.', 'Separate bad luck from bad decisions.', 'Turn a lesson into a rule.'],
  intro: 'A loss is expensive, so it should at least teach you something. A short, honest review afterwards helps you tell bad luck from a poor decision, and turns each loss into a better rule for next time.',
  sections: [
    {h: 'Decision versus outcome', blocks: [
      {p: 'A good decision can lose money, and a poor one can make money. If you bought a broad fund with a sound plan and the market fell, the decision may have been fine; the outcome was bad luck. If you put half your savings into a share because of a social-media tip and it fell, the decision was the problem, even if it had risen. Judging only by outcomes teaches the wrong lessons. A **post-trade review** looks at the decision: Did I follow my plan? Was my size within my caps? Did my reason make sense with what I knew at the time? Only then look at the result.'},
      {table: {head: ['', 'Good outcome', 'Bad outcome'], rows: [['Good decision', 'Deserved success', 'Bad luck: keep the process'], ['Poor decision', 'Lucky: fix the process', 'Deserved loss: fix the process']]}}
    ]},
    {h: 'From lesson to rule', blocks: [
      {p: 'Each review should end with one clear lesson and, where possible, a new rule. For example: “I bought after a 40% rally because of FOMO; new rule: wait one day before buying anything that rose more than 20% in a month.” Keep rules few and specific so you can follow them. Record the lesson in your journal with the date. Over a year, your rules become a personal guide built from your own mistakes. In TradeQuest, practice losses cost nothing real, which makes them ideal for this habit. Review your biggest practice loss each month, and see whether your rules would have prevented it.'},
      chk('You followed your plan, sized within your caps, and the market fell. How should you judge it?', 'Bad luck; keep the process', ['A poor decision that must change', 'A reason to abandon your plan', 'Proof that investing doesn’t work'], ['The decision followed the plan; the result came from the market.', 'One bad outcome isn’t proof that a sound plan is wrong.', 'Market falls are expected; one doesn’t disprove investing.'], 'A sound decision can still lose; the process deserves to be kept.')
    ]}
  ],
  terms: [['Post-trade review', 'A look back at a trade’s decision and result.'], ['Process', 'The steps and rules you follow to decide.'], ['Outcome bias', 'Judging a decision only by its result.']],
  recap: ['Good decisions can lose; poor ones can win.', 'Review the decision before the result.', 'End each review with one specific rule.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Judging a decision only by how it turned out is called what?', 'Outcome bias', ['Anchoring', 'Diversification', 'Averaging down'], 'Outcome bias ignores whether the decision made sense when you made it.'),
    q('F', 'concept', 'What should a post-trade review look at first?', 'Whether you followed your plan', ['How much money you made', 'What other people did', 'The share’s latest price'], 'The process comes first, because outcomes include luck.'),
    c('A', 'Of 12 losing practice trades, 9 broke one of your rules. What share broke a rule?', 'pctOf', [9, 12], 'pct1', [9, 25, 133.3], ok => `Divide rule-breaking trades by all losing trades: 9 ÷ 12 = ${ok}.`),
    c('A', 'Your rule-breaking trades lost $480 in total over 6 trades. What is the average loss?', 'ratio', [480, 6], 'usd', [6, 486, 2880], ok => `Divide the total loss by the number of trades: 480 ÷ 6 = ${ok} each.`),
    q('A', 'scenario', 'A tip made you money even though you broke your size cap. How should you judge it?', 'A lucky result from a poor decision', ['Proof that tips work', 'A reason to raise your caps', 'A good decision, since the trade made money'], 'Breaking your caps was the real lesson, whatever the outcome.'),
    q('A', 'scenario', 'Your review finds you often buy right after big rallies. What is a good next step?', 'Add a specific rule, like a one-day wait', ['Promise to try harder next time', 'Stop reviewing your trades', 'Buy only after even bigger rallies'], 'A specific rule is easier to follow than a vague promise.'),
    q('N', 'reasoning', 'Why do outcome-only reviews teach the wrong lessons?', 'Luck can reward poor decisions', ['Outcomes are always random', 'Outcomes never matter', 'Reviews can’t measure results'], 'Without checking the process, a lucky win can reinforce a bad habit.'),
    q('N', 'reasoning', 'Why keep your rules few and specific?', 'You can actually follow them under stress', ['Brokers limit the number of rules', 'More rules always mean fewer losses in practice', 'Vague rules work better in crashes'], 'Simple rules are easier to remember and apply when emotions run high.')
  ]
},
{
  title: 'A Risk Plan for Your Practice Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Write a one-page risk plan.', 'Set limits for single holdings and the whole portfolio.', 'Test the plan in TradeQuest.'],
  intro: 'This lesson pulls the unit together into a short written risk plan for your practice account. A good plan fits on one page, uses numbers you set in calm times, and tells you exactly what to do when things go wrong.',
  sections: [
    {h: 'The plan', blocks: [
      {p: 'Write five lines in your journal. **Position cap:** no single share above, say, 10% of the account. **Loss limit per idea:** for short-term trades, plan to lose no more than 1% of the account, sized to your stop distance. **Cash buffer:** keep some cash uninvested, for example 10%. **Exit rules:** a price stop for trades and a written thesis for longer holdings. **Portfolio check:** if the whole account falls a set amount, such as 15% from its peak, pause new trades and review. These numbers are examples to practise with, not advice; choose ones that fit how much loss you can handle calmly.'},
      {table: {head: ['Rule', 'Example setting', 'What it limits'], rows: [['Position cap', '10% per share', 'Single-company losses'], ['Loss limit', '1% per trade', 'Short-term trade losses'], ['Cash buffer', '10% in cash', 'Forced selling and big swings'], ['Portfolio check', 'Review after a 15% fall', 'Spiralling losses']]}}
    ]},
    {h: 'Testing it', blocks: [
      {p: 'For the next month, apply the plan to every practice trade. Before each trade, check the cap, the loss limit and the cash buffer. Write the stop price or thesis in your journal. Each week, look at the Portfolio page and note the total value and its highest point so far. If the account falls to your portfolio-check level, pause and review your last few trades. At the end of the month, list which rules were easy to follow and which you broke. Adjust the plan, but change numbers only during calm reviews, never in the middle of a loss.'},
      chk('Your account peaked at $120,000 and your check is a 15% fall. When do you pause?', '$102,000', ['$105,000', '$18,000', '$138,000'], ['That uses a fall of $15,000 rather than 15%.', 'That is the size of the fall, not the value.', 'That adds 15% instead of taking it away.'], 'A 15% fall from $120,000 is $18,000, leaving $102,000.')
    ]}
  ],
  terms: [['Risk plan', 'Written rules that limit losses in advance.'], ['Peak value', 'The highest value the account has reached.'], ['Portfolio check', 'A pause and review after a set total fall.']],
  recap: ['A one-page plan sets limits in calm times.', 'Caps, loss limits, cash and exits work together.', 'Change the numbers only in calm reviews.'],
  sources: [SRC.guide, SRC.orders],
  quiz: [
    q('F', 'concept', 'Which rule limits losses from one company failing?', 'A position cap', ['A cash buffer', 'A portfolio check', 'A weekly journal'], 'A cap keeps any one share small enough that its failure is survivable.'),
    q('F', 'concept', 'When should you change the numbers in your risk plan?', 'During a calm, scheduled review', ['In the middle of a big loss', 'Right after a big rally', 'Whenever a trade feels wrong'], 'Rules set in calm times are less likely to be driven by fear or excitement.'),
    c('A', 'Your account is $90,000 with a 10% cap. What is the most in one share?', 'share', [90000, 10], 'usd', [900, 10000, 81000], ok => `Take 10% of $90,000: 90,000 × 0.10 = ${ok}.`),
    c('A', 'Your account is $90,000 and your loss limit is 1%. What may one trade risk?', 'share', [90000, 1], 'usd', [9000, 90, 1000], ok => `Take 1% of $90,000: 90,000 × 0.01 = ${ok}.`),
    c('A', 'Your account peaked at $80,000 and your check is a 15% fall. At what value do you pause?', 'product', [80000, 0.85], 'usd', [12000, 65000, 92000], ok => `Take 85% of the peak: 80,000 × 0.85 = ${ok}.`),
    q('A', 'scenario', 'Your account hits your portfolio-check level. What does the plan say?', 'Pause new trades and review recent ones', ['Make a big trade to win it back', 'Sell everything at once', 'Ignore it and keep trading'], 'The check exists to stop a spiral of losses and force a calm review.'),
    q('N', 'reasoning', 'Why do the plan’s rules work better together?', 'Each one limits a different kind of loss', ['One rule is enough for any portfolio', 'Rules cancel each other out', 'More rules mean higher returns'], 'Caps, limits, cash and exits each cover gaps the others leave.'),
    q('N', 'reasoning', 'Why practise a risk plan with play money first?', 'You find hard-to-follow rules at no cost', ['Practice results show what real returns will be', 'Real money has no risk', 'Plans only work in practice'], 'Mistakes in practice teach the same lessons without real losses.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'A fund falls and later recovers fully. What kind of loss was it?', 'A temporary decline', ['A permanent loss', 'A forced sale', 'A locked-in loss'], 'The value came back, so the decline was temporary.'),
  xc(1, 'A', 'You invest $8,000 and it falls to $6,800. What is the loss in percent?', 'pctChange', [8000, 6800], 'pct1', [-12, 17.6, -17.6], ok => `Divide the $1,200 loss by the $8,000 invested: −1,200 ÷ 8,000 = ${ok}.`),
  xc(2, 'A', '$10,000 falls 30%, then rises 30%. What is it worth now?', 'product', [10000, 0.7, 1.3], 'usd', [10000, 7000, 13000], ok => `Fall to $7,000, then rise 30%: 10,000 × 0.7 × 1.3 = ${ok}.`),
  x(2, 'N', 'reasoning', 'After a 50% fall, why is a 100% rise needed to get back to even?', 'The gain applies to half the money', ['Fees double after a loss', 'Markets halve all gains', 'Losses are counted twice in percentage terms'], 'Half the money must double to get back to the start.'),
  x(3, 'F', 'concept', 'A stop-limit order is triggered. What does it become?', 'A limit order', ['A market order', 'A cancelled order', 'A buy order'], 'It becomes a limit order, which may not fill if the price falls past it.'),
  x(3, 'A', 'scenario', 'Your stop is at $70 and the share gaps down to open at $62. What happens?', 'It likely sells near $62', ['It sells at exactly $70', 'It never sells', 'It sells at $66, halfway'], 'A triggered stop becomes a market order and takes the next price.'),
  xc(4, 'A', 'Your limit is $500 and your stop is $2.50 below entry. How many shares fit?', 'ratio', [500, 2.5], 'int', [1250, 50, 2000], ok => `Divide the limit by the risk per share: 500 ÷ 2.50 = ${ok} shares.`),
  x(4, 'N', 'reasoning', 'Why does a wider stop call for fewer shares?', 'Each share risks more money', ['Wider stops cost more in fees', 'Brokers limit shares with wide stops', 'Wider stops always fill exactly'], 'With a fixed dollar limit, more risk per share means fewer shares.'),
  xc(5, 'A', 'One of 50 equal holdings goes to zero. What is the portfolio loss?', 'ratio', [100, 50], 'pct1', [50, 0.5, 20], ok => `Each holding is 100 ÷ 50 = ${ok} of the total.`),
  x(5, 'F', 'concept', 'Which risk can diversification across shares not remove?', 'Market risk', ['Single-company risk', 'The risk of one firm failing', 'Concentration in one share'], 'Broad market falls hit most shares together.'),
  x(6, 'F', 'concept', 'What does an emergency fund protect your investments from?', 'Forced selling at low prices', ['All market falls', 'Inflation', 'Company failures'], 'Cash for emergencies means you don’t have to sell investments in a downturn.'),
  xc(6, 'A', 'Your essential costs are $2,500 a month. What is a three-month fund?', 'target', [2500, 3], 'usd', [2503, 5000, 30000], ok => `Multiply monthly costs by three: 2,500 × 3 = ${ok}.`),
  xc(7, 'A', 'You bought 40 shares at $25 and 60 at $20. What is your average cost?', 'weighted', [[[40, 25], [60, 20]]], 'usd2', [22.5, 20, 45], ok => `Total cost $2,200 ÷ 100 shares = ${ok} a share.`),
  x(7, 'A', 'scenario', 'Your thesis broke but you want to buy more to lower your average cost. What fits?', 'Don’t average down on a broken thesis', ['Buy more, since it is cheaper', 'Buy more until it’s back to even', 'Double the position to recover the loss faster'], 'Adding money to an idea whose reason has failed can deepen the loss.'),
  xc(8, 'A', 'You invest $5,000 own and $5,000 borrowed. The position falls 40%. What share of your own money is lost?', 'pctOf', [4000, 5000], 'pct1', [40, 20, 100], ok => `The $10,000 position loses $4,000: 4,000 ÷ 5,000 = ${ok} of your money.`),
  x(8, 'N', 'reasoning', 'Why is “guaranteed high returns” a warning sign?', 'Higher returns come with higher risk', ['Guaranteed returns are a sign of a safe product', 'High returns are always safe', 'Regulators set the returns'], 'Real investments with high potential returns carry real risk; guarantees suggest fraud.'),
  x(9, 'F', 'concept', 'A sound decision lost money because the market fell. What was the outcome?', 'Bad luck', ['A poor decision', 'Proof the plan failed', 'A broken rule'], 'A good process can still meet a bad outcome.'),
  x(9, 'A', 'scenario', 'You broke your cap and won anyway. What should the review conclude?', 'Fix the process; the win was luck', ['Raise your cap permanently', 'Ignore the cap next time', 'Nothing, since the result shows the plan works'], 'Judging the decision, not the result, shows the real lesson.'),
  xc(10, 'A', 'Your account is $75,000 with an 8% cap. What is the most in one share?', 'share', [75000, 8], 'usd', [600, 8000, 69000], ok => `Take 8% of $75,000: 75,000 × 0.08 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why set your risk numbers before trading?', 'Calm choices beat ones made mid-loss', ['Numbers can’t change later', 'Brokers need them first', 'Rules set in advance guarantee profits'], 'Rules made in calm times hold up better under stress.')
];

module.exports = {unit: 58, tier: 'compact', status: 'complete', title: 'Managing Losses and Investment Risk', lessons, exam, sources: SRC};
