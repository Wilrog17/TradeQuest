/* Unit 55: Position Sizing and Capital Allocation (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - A stop order becomes a market order once the stop price is reached, so the sale price can differ from the stop
     price, especially when prices gap (Investor.gov, Types of Orders; FINRA, Order Up: Six Common Types of Stock
     Orders).
   - Diversification and asset allocation spread risk; concentration raises it (Investor.gov, Asset Allocation and
     Diversification; SEC, Beginners’ Guide).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Sizing rules such as “risk 1% per position” or “cap any one share at 5%” are taught as examples people use, not as
   recommendations or facts. TradeQuest practice trades are market orders only, so planned exit prices are tracked by
   hand. Every calculation is done in the lesson; no lesson depends on the Premium position-sizing drill. All
   companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'alloc', 'guide', 'risk');

const lessons = [
{
  title: 'What Position Sizing Is', level: 'Foundational', minutes: 5,
  objectives: ['Define position sizing.', 'Explain why size matters as much as selection.', 'Link size to possible loss.'],
  intro: 'Position sizing is deciding how much money to put into each investment. It often matters as much as which investments you choose, because the size of a position sets how much a mistake can cost.',
  sections: [
    {h: 'Size sets the damage', blocks: [
      {p: 'Two investors buy the same share, and it falls 40%. One put 5% of their portfolio in it and loses 2% overall. The other put 50% in it and loses 20% overall. Same pick, very different outcome. **Position sizing** is the decision behind that difference. Every investment can go wrong, so the size of each position should reflect how much you could afford to lose if it does.'},
      {table: {head: ['Position size', 'Share falls 40%', 'Portfolio loss'], rows: [['5%', '−40%', '−2%'], ['10%', '−40%', '−4%'], ['25%', '−40%', '−10%'], ['50%', '−40%', '−20%']]}}
    ]},
    {h: 'Why beginners overlook it', blocks: [
      {p: 'It is natural to focus on finding good investments and to give little thought to how much to put in each one. But no one is right all the time. A sensible sizing approach means your worst ideas can’t sink you, while your good ones can still help. In this unit, every calculation is done by hand, using your TradeQuest practice account and the free Portfolio page to check weights.'},
      chk('A position is 20% of a portfolio and falls 30%. How much does the portfolio lose from it?', '6%', ['30%', '20%', '50%'], ['That is the share’s own fall, not the portfolio’s.', 'That is the position size, not the loss.', 'That adds the two numbers together.'], 'Multiply size by fall: 20% × 30% = 6% of the portfolio.')
    ]}
  ],
  terms: [['Position', 'The amount you hold in one investment.'], ['Position sizing', 'Deciding how much to put into each investment.'], ['Portfolio loss', 'The effect of a holding’s fall on the whole.']],
  recap: ['Size sets how much a mistake costs.', 'Portfolio loss ≈ size × fall.', 'Good sizing stops one idea sinking you.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is position sizing?', 'Deciding how much to put in each investment', ['Choosing which share to buy from a list of ideas', 'Setting a share’s price', 'Paying a fee'], 'Size is the amount committed to each holding.'),
    q('F', 'concept', 'Why does size matter as much as selection?', 'It sets how much a mistake costs', ['It decides the share’s future price', 'It removes risk', 'It lowers fees'], 'The same bad pick hurts more when it is a larger position.'),
    c('A', 'A position is 8% of a portfolio and falls 50%. How many points does the portfolio lose?', 'product', [0.08, 50], 'num1', [50, 8, 0.4], ok => `Multiply size by fall: 0.08 × 50 = ${ok} points.`),
    c('A', 'You put $3,000 of a $60,000 portfolio into one share. What is its size?', 'pctOf', [3000, 60000], 'pct1', [3, 20, 0.5], ok => `Divide the position by the total: 3,000 ÷ 60,000 = ${ok}.`),
    q('A', 'scenario', 'Two investors pick the same failing share. One loses 3% overall, one 30%. Why?', 'Their position sizes differed', ['One of them chose a much better share to buy', 'Fees differed', 'The market treated them differently'], 'Same pick, different size, different damage.'),
    q('A', 'scenario', 'A friend is sure about one share and wants to put 80% in it. What is the main concern?', 'One mistake could do huge damage', ['They will certainly earn more than everyone else', 'There is no concern', 'Fees will rise'], 'Even confident picks can fail, and 80% in one share magnifies that.'),
    q('N', 'reasoning', 'Why should size reflect what you could afford to lose?', 'Every investment can go wrong', ['Losses are always refunded', 'Size sets future prices', 'Bigger is always safer'], 'Planning for failure keeps losses survivable.'),
    q('N', 'reasoning', 'Why do beginners often overlook sizing?', 'They focus on picking winners', ['Sizing is illegal for beginners', 'Sizing only matters for funds', 'Brokers set it for them'], 'Attention goes to selection, while size decides the damage.')
  ]
},
{
  title: 'Setting a Maximum Size', level: 'Foundational', minutes: 5,
  objectives: ['Use a cap on any one position.', 'Calculate a position limit.', 'Handle positions that grow past the cap.'],
  intro: 'A simple sizing rule is a cap: no single share can be more than a set percentage of your portfolio. The number is a personal choice, but having one prevents accidental concentration.',
  sections: [
    {h: 'Choosing a cap', blocks: [
      {p: 'Some investors cap any single share at 5% or 10% of their portfolio; others use different limits. Broad funds usually get higher limits because they already spread risk across many companies. The cap is a personal rule, not a fact or a recommendation. What matters is that you set it in advance and write it in your plan, so a strong feeling about one share doesn’t decide your size in the moment.'},
      {table: {head: ['Portfolio', 'Cap per share', 'Most in one share'], rows: [['$10,000', '5%', '$500'], ['$10,000', '10%', '$1,000'], ['$50,000', '5%', '$2,500'], ['$50,000', '10%', '$5,000']]}}
    ]},
    {h: 'When a winner grows', blocks: [
      {p: 'A share that rises a lot can grow past your cap without any new purchases. At that point you face a choice: trim it back to the cap, or let it run and accept more concentration. Either can be reasonable, but it should be a decision, not an accident. Writing a rule, such as “trim when a share exceeds twice my cap,” makes the decision easier. Check your largest weights on the free Portfolio page during each review.'},
      chk('Your cap is 8% of a $25,000 portfolio. What is the most you can put in one share?', '$2,000', ['$200', '$8,000', '$3,125'], ['That uses 0.8%, not 8%.', 'That uses 32%, not 8%.', 'That divides instead of multiplying.'], 'Take 8% of $25,000: 25,000 × 0.08 = $2,000.')
    ]}
  ],
  terms: [['Position cap', 'The most any one holding may be, as a share of the portfolio.'], ['Trim', 'Sell part of a position to reduce its size.'], ['Let it run', 'Keep a winner even as it grows past the cap.']],
  recap: ['A cap prevents accidental concentration.', 'Set it in advance and write it down.', 'Decide what to do when a winner grows past it.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is a position cap?', 'The most one holding may be', ['The lowest price you will pay for any share', 'A fee limit', 'A tax rate'], 'It limits any single position’s share of the portfolio.'),
    q('F', 'concept', 'Why do broad funds often get higher caps?', 'They already spread risk', ['They can never fall in value at all', 'They have no fees', 'They are required to'], 'A fund holding many firms carries less single-company risk.'),
    c('A', 'Your cap is 5% of a $40,000 portfolio. What is the most for one share?', 'share', [40000, 5], 'usd', [200, 8000, 4000], ok => `Take 5% of $40,000: 40,000 × 0.05 = ${ok}.`),
    c('A', 'A share grew to $6,600 in a $55,000 portfolio. What is its weight now?', 'pctOf', [6600, 55000], 'pct1', [6.6, 83.3, 8.3], ok => `Divide the position by the total: 6,600 ÷ 55,000 = ${ok}.`),
    c('A', 'Your cap is 10% of $55,000. The share is worth $6,600. How much must you sell to trim to the cap?', 'diff', [6600, 5500], 'usd', [660, 5500, 12100], ok => `Subtract the cap from the value: $6,600 − $5,500 = ${ok}.`),
    q('A', 'scenario', 'A share doubled and is now 18% of your portfolio. Your cap is 10%. What fits?', 'Decide whether to trim or let it run', ['Ignore it completely, since it is a winner', 'Buy more of it', 'Sell everything else'], 'Growth past the cap calls for a deliberate decision.'),
    q('N', 'reasoning', 'Why set the cap in advance?', 'So feelings don’t set your size', ['Caps change share prices', 'Caps are required by law', 'Caps raise returns'], 'A written rule resists in-the-moment excitement.'),
    q('N', 'reasoning', 'Why is letting a winner run a real choice?', 'It accepts more concentration', ['Winners never fall', 'It lowers risk', 'It is always wrong'], 'Keeping a big winner raises single-company risk.')
  ]
},
{
  title: 'Risk per Position', level: 'Applied', minutes: 6,
  objectives: ['Define risk per position.', 'Calculate a dollar risk budget.', 'Compare it with a simple size cap.'],
  intro: 'Another approach sizes positions by how much you are willing to lose on each one, rather than how much you put in. This is often called risk per position.',
  sections: [
    {h: 'A risk budget', blocks: [
      {p: 'Decide what share of your portfolio you are willing to lose if one idea goes wrong; some traders use about 1% as an example. On a $20,000 portfolio, 1% is $200. That $200 is your **risk budget** for the position. The amount you actually invest can be larger, because you plan to sell before losing everything. This approach is common among traders who plan exit prices in advance; long-term investors often use simple caps instead.'},
      {table: {head: ['Portfolio', 'Risk per position', 'Risk budget'], rows: [['$10,000', '1%', '$100'], ['$20,000', '1%', '$200'], ['$20,000', '2%', '$400'], ['$50,000', '0.5%', '$250']]}}
    ]},
    {h: 'Why use it', blocks: [
      {p: 'A risk budget keeps every idea’s worst planned loss similar, whatever the share’s price or volatility. A string of mistakes then costs a known amount: ten losses at 1% each is about 10%, painful but survivable. The weakness is that losses can be bigger than planned, because a price can gap past your exit point. A risk budget is a plan for the usual case, not a guarantee. Write the budget in your plan so it stays the same from one idea to the next.'},
      chk('Your portfolio is $30,000 and you risk 1.5% per position. What is your risk budget?', '$450', ['$45', '$4,500', '$300'], ['That uses 0.15%, not 1.5%.', 'That uses 15%, not 1.5%.', 'That uses 1%, not 1.5%.'], 'Take 1.5% of $30,000: 30,000 × 0.015 = $450.')
    ]}
  ],
  terms: [['Risk per position', 'The share of the portfolio you plan to lose at most on one idea.'], ['Risk budget', 'That amount in dollars.'], ['Gap', 'A jump in price past a level with no trades in between.']],
  recap: ['Choose a planned loss per idea.', 'Risk budget = portfolio × risk %.', 'Gaps can make real losses larger.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What is a risk budget?', 'The most you plan to lose on one idea', ['The total amount you invest in the position', 'A fee for trading', 'A tax'], 'It is the planned worst loss, in dollars.'),
    q('F', 'concept', 'Can a real loss be bigger than the risk budget?', 'Yes, if the price gaps', ['No, the budget sets a strict and guaranteed limit', 'Only for funds', 'Only on weekends'], 'Prices can jump past your planned exit, so losses can exceed the plan.'),
    c('A', 'Your portfolio is $25,000 and you risk 1% per position. What is the risk budget?', 'share', [25000, 1], 'usd', [2500, 25, 2000], ok => `Take 1% of $25,000: 25,000 × 0.01 = ${ok}.`),
    c('A', 'You risk 1% per idea and lose on 8 ideas in a row. Roughly how much of the portfolio is lost?', 'product', [8, 1], 'num1', [1, 80, 0.8], ok => `Multiply losses by risk each: 8 × 1% = about ${ok}%.`),
    q('A', 'scenario', 'A trader risks 10% per idea. What is the danger?', 'A few losses could do great harm', ['There is no danger with a 10% limit', 'Fees fall', 'Gains are capped'], 'Large risk per idea makes a losing streak very costly.'),
    q('A', 'scenario', 'A long-term investor in index funds asks if they need a risk budget per fund. What fits?', 'A simple cap and mix may suit them', ['Every investor must use a 1% budget', 'Funds need daily exit prices', 'Index funds can’t fall'], 'Risk budgets suit traders with planned exits more than long-term fund holders.'),
    q('N', 'reasoning', 'Why does a risk budget keep losses similar across ideas?', 'Each idea’s planned loss is the same', ['Each share has the same price', 'Every trade wins', 'Fees are equal'], 'Sizing to the same planned loss evens out the damage.'),
    q('N', 'reasoning', 'Why is a risk budget a plan, not a guarantee?', 'Prices can jump past exits', ['Brokers ignore plans', 'Budgets expire', 'It is illegal to plan'], 'Gaps and fast markets can cause bigger losses.')
  ]
},
{
  title: 'From Risk Budget to Share Count', level: 'Applied', minutes: 6,
  objectives: ['Calculate loss per share.', 'Calculate a share count from a risk budget.', 'Check the result against your cap.'],
  intro: 'With a risk budget and a planned exit price, you can work out how many shares to buy. The arithmetic is short: divide the budget by the loss per share.',
  sections: [
    {h: 'The calculation', blocks: [
      {p: 'First, choose an entry price and a planned **exit price** below it, where you would admit the idea was wrong. The gap is your **loss per share**. Then divide your risk budget by it. If you buy at $50, plan to exit at $46 and have a $200 budget, the loss per share is $4, so you can buy 50 shares. The position costs 50 × $50 = $2,500. Then check that $2,500 doesn’t break your position cap.'},
      {table: {head: ['Step', 'Example'], rows: [['Risk budget', '$200'], ['Entry price', '$50'], ['Planned exit', '$46'], ['Loss per share', '$4'], ['Shares', '200 ÷ 4 = 50'], ['Position cost', '50 × $50 = $2,500']]}}
    ]},
    {h: 'Exit prices and stop orders', blocks: [
      {p: 'Some brokers offer **stop orders**: once the stop price is reached, the order becomes a market order. Investor.gov and FINRA explain that the fill can be worse than the stop price, especially if the price gaps. TradeQuest practice trades are market orders, so write your planned exit in your journal and sell yourself if it is reached. A wider exit means fewer shares for the same budget; a closer exit means more shares but more chance of being stopped out by normal swings.'},
      chk('Budget $300, entry $30, planned exit $27. How many shares?', '100', ['10', '1,000', '90'], ['That divides by the entry price.', 'That divides by $0.30.', 'That divides by the exit price.'], 'Loss per share is $3, so 300 ÷ 3 = 100 shares.')
    ]}
  ],
  terms: [['Exit price', 'The price where you plan to sell if the idea fails.'], ['Loss per share', 'Entry price minus exit price.'], ['Stop order', 'An order that becomes a market order at a set price.']],
  recap: ['Loss per share = entry − exit.', 'Shares = risk budget ÷ loss per share.', 'Check the cost against your cap.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'How is loss per share found?', 'Entry price minus exit price', ['Entry price plus the planned exit price', 'Budget times price', 'Shares times fees'], 'The gap between entry and exit is the planned loss.'),
    q('F', 'concept', 'What happens when a stop order’s price is reached?', 'It becomes a market order', ['It is cancelled automatically and never fills', 'It fills at exactly the stop', 'It becomes a limit order'], 'The fill can differ from the stop price.'),
    c('A', 'Budget $240, entry $40, planned exit $37. How many shares?', 'ratio', [240, 3], 'int', [6, 600, 24], ok => `Loss per share is $3, so 240 ÷ 3 = ${ok} shares.`),
    c('A', 'You buy 60 shares at $25. What is the position cost?', 'product', [60, 25], 'usd', [85, 2.4, 150], ok => `Multiply shares by price: 60 × $25 = ${ok}.`),
    c('A', 'Your cap is $5,000 and the share costs $50. How many shares fit within the cap?', 'ratio', [5000, 50], 'int', [10, 250, 1000], ok => `Divide the cap by the price: 5,000 ÷ 50 = ${ok} shares.`),
    q('A', 'scenario', 'Your exit is very close to your entry. What is the risk?', 'Normal swings may trigger it', ['The position will certainly be a large winner', 'No shares can be bought', 'Fees vanish'], 'A tight exit is easily reached by ordinary moves.'),
    q('N', 'reasoning', 'Why does a wider exit mean fewer shares?', 'Each share risks more', ['Wider exits raise prices', 'Brokers limit it', 'Fees go up'], 'The same budget covers fewer shares at a bigger loss each.'),
    q('N', 'reasoning', 'Why check the cost against your position cap?', 'A tight exit can make positions huge', ['Caps set the exit', 'Caps change prices', 'It is required'], 'Small loss per share can mean too large a position.')
  ]
},
{
  title: 'Conviction Is Not a Size Rule', level: 'Applied', minutes: 5,
  objectives: ['Recognize overconfidence in sizing.', 'Limit how much conviction changes size.', 'Size for uncertainty.'],
  intro: 'It is tempting to bet big on ideas you feel sure about. But feeling sure is not the same as being right, and the biggest losses often come from the ideas people were most confident in.',
  sections: [
    {h: 'Confidence and mistakes', blocks: [
      {p: 'Earlier units covered **overconfidence**: people tend to overrate their own knowledge and predictions. In sizing, it shows up as putting far more into a favourite idea. Because you can’t know which confident idea is wrong, large confident positions concentrate risk exactly where you are least likely to look for problems. Many investors allow a modest increase for strong research, within a fixed cap, rather than letting conviction set the size.'},
      {table: {head: ['Idea', 'Feeling', 'Size if conviction rules', 'Size within a 6% cap'], rows: [['A', 'Very sure', '40%', '6%'], ['B', 'Fairly sure', '15%', '4%'], ['C', 'Unsure', '5%', '2%']]}}
    ]},
    {h: 'Sizing for uncertainty', blocks: [
      {p: 'A useful question before sizing is: what would I lose if this idea were completely wrong, and could I live with it? Writing your reasons and the evidence that would prove you wrong also helps keep conviction honest. In TradeQuest, try sizing three ideas within a cap and compare the results with what you would have done by feel. The difference is often surprising.'},
      chk('You feel certain about a share and want 40% in it. Your cap is 6%. What fits?', 'Stay within the cap', ['Ignore the cap because you feel certain', 'Put 100% in it', 'Borrow to buy more'], ['Feeling certain is when caps matter most.', 'That removes all diversification.', 'Borrowing adds more risk.'], 'Caps exist to stop strong feelings from setting your size.')
    ]}
  ],
  terms: [['Overconfidence', 'Overrating your own knowledge or predictions.'], ['Conviction', 'How strongly you believe in an idea.'], ['Uncertainty', 'Not knowing how things will turn out.']],
  recap: ['Feeling sure is not being right.', 'Let conviction adjust size only within a cap.', 'Ask what you’d lose if completely wrong.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is overconfidence?', 'Overrating your own knowledge', ['Having too little information to decide at all', 'Paying high fees', 'Holding cash'], 'People often believe they know more than they do.'),
    q('F', 'concept', 'How should conviction affect size?', 'Only modestly, within a cap', ['It should decide the size entirely on its own', 'It should double the cap', 'Not at all, ever'], 'A cap keeps strong feelings in check while allowing small adjustments.'),
    c('A', 'A 40% position falls 50%. How many points does the portfolio lose?', 'product', [0.4, 50], 'num1', [50, 40, 90], ok => `Multiply size by fall: 0.4 × 50 = ${ok} points.`),
    c('A', 'A 6% position falls 50%. How many points does the portfolio lose?', 'product', [0.06, 50], 'num1', [50, 6, 0.3], ok => `Multiply size by fall: 0.06 × 50 = ${ok} points.`),
    q('A', 'scenario', 'Your most confident idea is the one you’ve researched least lately. What fits?', 'Check it before sizing it up', ['Size it up quickly before the price rises further', 'Ignore research', 'Sell your other holdings'], 'Confident ideas still need checking before they get a bigger size.'),
    q('A', 'scenario', 'Before sizing, you ask what you’d lose if the idea were completely wrong. Why?', 'To keep losses survivable', ['To make the idea more likely to succeed', 'To raise fees', 'It is required'], 'Planning for failure keeps size sensible.'),
    q('N', 'reasoning', 'Why do the biggest losses often come from confident ideas?', 'They tend to be sized largest', ['Confident ideas always fail', 'They have high fees', 'They are illegal'], 'Large positions turn mistakes into big losses.'),
    q('N', 'reasoning', 'Why write the evidence that would prove you wrong?', 'It keeps conviction honest', ['It changes the share price', 'It earns XP', 'It removes risk'], 'Clear exit conditions let evidence test your belief honestly.')
  ]
},
{
  title: 'Sizing for Volatility', level: 'Applied', minutes: 6,
  objectives: ['Explain why volatile holdings get smaller sizes.', 'Compare typical swings.', 'Balance risk across positions.'],
  intro: 'A very volatile share can swing much more than a steady one. Giving it the same dollar amount means it contributes far more risk. Adjusting size for volatility evens things out.',
  sections: [
    {h: 'Same money, different risk', blocks: [
      {p: 'Suppose Share A typically swings about 15% a year and Share B about 45%. Putting $3,000 in each means B’s swings affect your portfolio about three times as much. One approach is to give the more volatile share a smaller size, so each position contributes a similar amount of swing. TradeQuest company profiles show a **typical yearly swing** for each fictional company, which you can use for this.'},
      {table: {head: ['Share', 'Typical yearly swing', 'Equal dollars', 'Volatility-adjusted'], rows: [['A', '15%', '$3,000', '$4,500'], ['B', '45%', '$3,000', '$1,500'], ['Swing contribution', '', 'B is 3× A', 'About equal']]}}
    ]},
    {h: 'Limits of the idea', blocks: [
      {p: 'Typical swings come from past prices and can change suddenly. A calm share can become volatile overnight on bad news. Volatility-based sizing also doesn’t judge whether the business is good. Use it as a way to keep one jumpy holding from dominating your portfolio, alongside your cap and your research. For beginners, a simpler version is enough: give your most volatile holdings smaller positions, and check their typical swing on each company profile before you buy any shares.'},
      chk('$4,500 in a share with a 15% typical swing gives how many dollars of typical swing?', '$675', ['$67.50', '$6,750', '$300'], ['That uses 1.5%, not 15%.', 'That uses 150%, not 15%.', 'That uses a different amount.'], 'Multiply amount by swing: 4,500 × 0.15 = $675.')
    ]}
  ],
  terms: [['Typical yearly swing', 'A rough measure of how much a share moves in a year.'], ['Volatility-adjusted size', 'Smaller sizes for more volatile holdings.'], ['Swing contribution', 'How much one position adds to portfolio swings.']],
  recap: ['Volatile holdings add more swing per dollar.', 'Smaller sizes for jumpier holdings even out risk.', 'Past swings can change suddenly.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Why give a volatile share a smaller position?', 'So it doesn’t dominate portfolio swings', ['Because it will certainly fall soon', 'To lower its price', 'Because it pays no dividend'], 'Equal dollars in a jumpy share add more risk.'),
    q('F', 'concept', 'Where does TradeQuest show a fictional company’s typical yearly swing?', 'On its company profile', ['On your XP page with your badges', 'In the lesson list', 'Nowhere'], 'Profiles show simulated beta and typical swing.'),
    c('A', '$1,500 in a share with a 45% typical swing gives how many dollars of swing?', 'share', [1500, 45], 'usd', [3333, 6750, 1455], ok => `Multiply amount by swing: 1,500 × 0.45 = ${ok}.`),
    c('A', 'Share C swings 20% a year and Share D 60%. How many times more does D swing?', 'ratio', [60, 20], 'num1', [40, 0.3, 1.2], ok => `Divide D’s swing by C’s: 60 ÷ 20 = ${ok} times.`),
    c('A', 'You want $900 of swing from a share that swings 30% a year. How much should you invest?', 'ratio', [900, 0.3], 'usd', [270, 300, 930], ok => `Divide the target swing by the swing rate: 900 ÷ 0.30 = ${ok}.`),
    q('A', 'scenario', 'A calm practice share suddenly doubles its typical swing after bad news. What fits?', 'Review its size', ['Keep it exactly the same, since history is fixed', 'Buy much more', 'Ignore the news'], 'Changing volatility can change how much risk a position adds.'),
    q('N', 'reasoning', 'Why can volatility-based sizing mislead?', 'Past swings can change suddenly', ['Swings never change at all', 'It sets prices', 'It is illegal'], 'Calm shares can turn volatile on news, so past swings may mislead.'),
    q('N', 'reasoning', 'Why isn’t volatility sizing a judgment of the business?', 'It only looks at price swings', ['It reads the 10-K', 'It counts profits', 'It checks management'], 'Swings say little about business quality.')
  ]
},
{
  title: 'Positions That Move Together', level: 'Applied', minutes: 5,
  objectives: ['Recognize correlated positions.', 'Add up combined exposure.', 'Size groups, not just single holdings.'],
  intro: 'Several small positions can act like one big one if they tend to move together. Sizing well means looking at groups of related holdings, not just each one alone.',
  sections: [
    {h: 'Hidden big bets', blocks: [
      {p: 'Five shares at 6% each look modest. But if all five are chip makers, they may rise and fall together on the same news, acting like a single 30% position. Positions that tend to move together are **correlated**. When sizing, add up related holdings, by sector, theme or main driver, and apply a cap to the group as well as to each share. The free Portfolio page’s sector chart helps you see these groups.'},
      {table: {head: ['Holding', 'Size', 'Sector'], rows: [['Chip maker 1', '6%', 'Technology'], ['Chip maker 2', '6%', 'Technology'], ['Chip maker 3', '6%', 'Technology'], ['Software firm', '6%', 'Technology'], ['Technology total', '24%', '']]}}
    ]},
    {h: 'Group caps', blocks: [
      {p: 'A group cap, such as “no more than 25% in one sector,” works like a single-share cap but for related holdings. It is a personal rule, not a fact. Be aware that some groups are less obvious: shares of firms that all depend on low interest rates, or on one big customer, can move together too. When a single piece of news could hit several holdings at once, treat them as one position for sizing.'},
      chk('You hold four related shares at 7% each. What is the combined exposure?', '28%', ['7%', '4%', '11%'], ['That is one holding only.', 'That is the number of holdings.', 'That adds the count and the size.'], 'Add the related holdings together: 4 × 7% = 28% of the portfolio.')
    ]}
  ],
  terms: [['Correlated positions', 'Holdings that tend to move together.'], ['Combined exposure', 'The total size of related holdings.'], ['Group cap', 'A limit on related holdings together.']],
  recap: ['Related holdings can act as one big bet.', 'Add them up and cap the group.', 'Look for shared drivers, not just sectors.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What are correlated positions?', 'Holdings that tend to move together', ['Holdings bought on the same day of the week', 'Holdings with the same price', 'Holdings with no fees'], 'They react to the same drivers, so they rise and fall together.'),
    q('F', 'concept', 'What does a group cap limit?', 'Related holdings combined', ['Each share’s price on any day', 'The number of trades', 'Your fees'], 'It caps the total of holdings that move together.'),
    c('A', 'Three energy shares are 8%, 9% and 6% of your portfolio. What is the energy total?', 'sum', [8, 9, 6], 'num1', [9, 7.7, 432], ok => `Add the related sizes: 8 + 9 + 6 = ${ok}%.`),
    q('A', 'scenario', 'Your five holdings all rely on one large customer. What fits?', 'Treat them as one bet for sizing', ['They are well diversified across five companies', 'Ignore the customer', 'Buy a sixth like them'], 'A shared driver makes them move together.'),
    c('A', 'Your sector cap is 25%. Tech is 31% of a $40,000 portfolio. How many dollars over the cap?', 'share', [40000, 6], 'usd', [12400, 10000, 600], ok => `The excess is 6 points: 40,000 × 0.06 = ${ok}.`),
    q('A', 'scenario', 'Rates jump and several of your holdings fall together, though in different sectors. What does this show?', 'They shared a hidden driver', ['It was pure coincidence across all of them', 'Sectors don’t matter', 'Rates never matter'], 'Some groups depend on a common factor like rates.'),
    q('N', 'reasoning', 'Why can small positions add up to a big bet?', 'They may react to the same news', ['Small positions grow automatically', 'Fees add up', 'They are illegal'], 'Correlated holdings act like one larger position.'),
    q('N', 'reasoning', 'Why look beyond sectors for groups?', 'Other shared drivers exist', ['Sectors are always wrong', 'It lowers fees', 'It is required'], 'Rates, customers or themes can link firms across sectors.')
  ]
},
{
  title: 'Building Positions Gradually', level: 'Applied', minutes: 5,
  objectives: ['Explain scaling into a position.', 'Calculate an average cost.', 'Avoid adding to losers without a reason.'],
  intro: 'You don’t have to buy a full position all at once. Building it in parts over time can reduce the regret of a badly timed entry, though it has trade-offs of its own.',
  sections: [
    {h: 'Scaling in', blocks: [
      {p: '**Scaling in** means buying a planned position in several parts. For example, a planned $3,000 position might be bought in three parts of $1,000 over a few weeks. If the price falls after the first part, later parts buy more cheaply; if it rises, later parts cost more. Your **average cost** ends up between the prices you paid. The main benefit is lowering the chance that all your money goes in at one badly timed moment.'},
      {table: {head: ['Part', 'Price', 'Amount', 'Shares'], rows: [['1', '$50', '$1,000', '20'], ['2', '$40', '$1,000', '25'], ['3', '$45', '$1,000', '22'], ['Total', '', '$3,000', '67 (average about $44.78)']]}}
    ]},
    {h: 'Averaging down with care', blocks: [
      {p: 'Buying more after a fall, called **averaging down**, lowers your average cost, but it also adds money to an idea that is currently losing. Do it only if your plan said you would and your reasons still hold, and only within your position cap. Adding to a loser just to “get back to even” is a common mistake. The planned total size, not the price move, should decide how much you put in.'},
      chk('You bought 20 shares at $50 and 25 at $40. What is your average cost per share?', '$44.44', ['$45.00', '$40.00', '$90.00'], ['That averages the prices, not the shares.', 'That is the lower price only.', 'That adds the two prices.'], 'Total cost (20 × 50 + 25 × 40 = $2,000) ÷ 45 shares = $44.44.')
    ]}
  ],
  terms: [['Scaling in', 'Buying a planned position in parts.'], ['Average cost', 'Total spent divided by total shares.'], ['Averaging down', 'Buying more after a price fall.']],
  recap: ['Buying in parts lowers timing regret.', 'Average cost = total spent ÷ shares.', 'Average down only if your plan and reasons hold.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is scaling in?', 'Buying a planned position in parts', ['Selling a position in parts over many weeks', 'Paying fees in parts', 'Splitting a share'], 'It spreads purchases of a planned position over time.'),
    q('F', 'concept', 'What is averaging down?', 'Buying more after a price fall', ['Selling at the lowest price of the year', 'Lowering your fees', 'Averaging two funds'], 'It lowers your average cost but adds to a loser.'),
    c('A', 'You bought 10 shares at $30 and 30 shares at $26. What is the average cost?', 'ratio', [1080, 40], 'usd2', [28, 26, 56], ok => `Total cost (10 × 30 + 30 × 26 = $1,080) ÷ 40 shares = ${ok}.`),
    c('A', 'You invest $1,200 at $24 a share. How many shares do you get?', 'ratio', [1200, 24], 'int', [24, 1176, 500], ok => `Divide the amount by the price: 1,200 ÷ 24 = ${ok} shares.`),
    q('A', 'scenario', 'A share fell 30% and you want to buy more “to get back to even.” What is the risk?', 'Adding to a loser without a reason', ['There is no risk once a share has fallen', 'It guarantees a recovery', 'It lowers fees'], 'Wanting to break even is not a reason to add.'),
    q('A', 'scenario', 'Your plan was three parts of $1,000. The price rose after part one. What fits?', 'Follow the plan, within your cap', ['Put everything in at once to catch up', 'Cancel the plan', 'Borrow more'], 'The planned size, not the move, decides the amount.'),
    q('N', 'reasoning', 'Why does scaling in reduce regret?', 'Not all money goes in at once', ['It guarantees a lower price', 'It removes risk', 'It avoids fees'], 'Spreading purchases avoids one badly timed entry.'),
    q('N', 'reasoning', 'Why should the plan, not the price move, set the amount?', 'Moves tempt emotional decisions', ['Plans set prices', 'Moves are fake', 'It is required'], 'A plan keeps size consistent with your risk.')
  ]
},
{
  title: 'Allocating Capital Across the Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Split capital between core and satellite.', 'Keep a reserve.', 'Write a simple allocation plan.'],
  intro: 'Capital allocation is position sizing for the whole portfolio: deciding how much goes to broad funds, how much to individual ideas and how much stays in reserve.',
  sections: [
    {h: 'Three parts', blocks: [
      {p: 'One common structure has three parts. A **core** of broad, low-cost funds holds most of the money and provides diversification. A **satellite** part holds individual shares or narrower ideas, with each position sized by your rules. A **reserve** of cash covers near-term needs and gives flexibility. The split is personal. A beginner might keep the satellite small while learning, so mistakes are affordable.'},
      {table: {head: ['Part', 'Example share', 'On $40,000', 'Purpose'], rows: [['Core funds', '80%', '$32,000', 'Broad diversification'], ['Satellite ideas', '15%', '$6,000', 'Research and learning'], ['Cash reserve', '5%', '$2,000', 'Flexibility']]}}
    ]},
    {h: 'Sizing inside the satellite', blocks: [
      {p: 'Within the satellite, apply your caps. With $6,000 and a cap of 2% of the whole portfolio per share ($800), you could hold up to about seven ideas. This keeps any single satellite mistake small relative to the whole. Write the split and caps in your investment plan. Review them yearly or when your goals change, not when one idea does well. In TradeQuest, you can practise the satellite part with fictional shares, keeping the same caps you would use with real money.'},
      chk('With $40,000 and a cap of 2% per share, what is the most for one satellite share?', '$800', ['$80', '$8,000', '$2,000'], ['That uses 0.2%, not 2%.', 'That uses 20%, not 2%.', 'That is the whole cash reserve.'], 'Take 2% of $40,000: 40,000 × 0.02 = $800.')
    ]}
  ],
  terms: [['Core', 'The main part of a portfolio, often broad funds.'], ['Satellite', 'A smaller part for individual ideas.'], ['Reserve', 'Cash kept for needs and flexibility.']],
  recap: ['Split capital into core, satellite and reserve.', 'Keep the satellite small while learning.', 'Apply caps inside the satellite.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'In a core-and-satellite plan, what usually holds most of the money?', 'The core of broad funds', ['The satellite of individual share ideas', 'The cash reserve', 'A single share'], 'The core provides broad diversification.'),
    q('F', 'concept', 'Why might a beginner keep the satellite small?', 'So mistakes are affordable', ['Because satellites are not allowed for beginners', 'To raise fees', 'Satellites can’t fall'], 'Learning mistakes cost less when the satellite is small.'),
    c('A', 'A $60,000 portfolio keeps 10% in the satellite. How much is that?', 'share', [60000, 10], 'usd', [600, 54000, 10000], ok => `Take 10% of $60,000: 60,000 × 0.10 = ${ok}.`),
    c('A', 'Your satellite is $6,000 and each idea is capped at $800. How many full ideas fit?', 'ratio', [6000, 800], 'num1', [48, 0.1, 6800], ok => `Divide the satellite by the cap: 6,000 ÷ 800 = ${ok}, so about seven full ideas.`),
    q('A', 'scenario', 'One satellite idea doubled, and you want to move half your core into it. What fits?', 'Stick to the written split', ['Move the money right away while it is working', 'Sell the whole core', 'Ignore your caps'], 'The plan, not one success, sets the split.'),
    q('A', 'scenario', 'Your goals changed and you need money sooner. What fits?', 'Revisit the split at review', ['Keep everything exactly the same forever', 'Put all money in the satellite', 'Ignore the goal'], 'A real change in goals is a reason to revise the plan.'),
    q('N', 'reasoning', 'Why keep a cash reserve?', 'For needs and flexibility', ['Cash always earns the most over time', 'It removes all risk', 'It is required by law'], 'A reserve avoids forced selling and allows planned buys.'),
    q('N', 'reasoning', 'Why apply caps inside the satellite?', 'To keep each mistake small', ['Caps raise returns', 'Caps set prices', 'It is required'], 'Caps limit the damage from any single idea.')
  ]
},
{
  title: 'Sizing Your Practice Trades', level: 'Applied', minutes: 6,
  objectives: ['Size practice trades by hand.', 'Record planned exits.', 'Review sizing decisions honestly.'],
  intro: 'TradeQuest’s practice account is a safe place to build a sizing habit. Every step in this lesson is done by hand, so you understand each number and can repeat it anywhere.',
  sections: [
    {h: 'A sizing routine', blocks: [
      {p: 'Before each practice trade, write five lines in your journal: (1) portfolio value, from the Portfolio page; (2) your cap per share; (3) your risk budget, if you use one; (4) entry price and planned exit price; (5) the share count and cost. Check that the cost fits the cap and that related holdings don’t break a group cap. Practice trades are market orders, so you will need to sell yourself if your planned exit is reached.'},
      {table: {head: ['Line', 'Example'], rows: [['Portfolio value', '$100,000'], ['Cap per share', '5% = $5,000'], ['Risk budget', '1% = $1,000'], ['Entry / exit', '$80 / $72'], ['Shares and cost', '1,000 ÷ 8 = 125 shares; $10,000 → too big, so cap at 62 shares ($4,960)']]}}
    ]},
    {h: 'Reviewing honestly', blocks: [
      {p: 'After a few weeks, review every trade. Did you follow your sizing lines? Did you sell when your exit was reached, or hope it would recover? Which positions hurt most, and were they the largest? These answers matter more than whether any single trade made money. Because prices are simulated and fills have no spreads or slippage, real results would differ, but the habit transfers.'},
      chk('Your risk budget allows 125 shares at $80 ($10,000), but your cap is $5,000. What should you do?', 'Buy fewer shares to fit the cap', ['Ignore the cap this time', 'Raise the cap to $10,000', 'Borrow the difference'], ['The cap is the upper limit.', 'Changing rules mid-trade defeats them.', 'Borrowing adds risk.'], 'The cap limits the cost, so buy about 62 shares ($4,960).')
    ]}
  ],
  terms: [['Sizing routine', 'Steps written before each trade.'], ['Planned exit', 'The price where you will sell if wrong.'], ['Sizing review', 'Checking whether you followed your rules.']],
  recap: ['Write five sizing lines before each trade.', 'Check caps and group caps.', 'Review whether you followed the rules.'],
  sources: [SRC.orders, SRC.guide],
  quiz: [
    q('F', 'concept', 'Where can you find your practice portfolio value?', 'On the Portfolio page', ['On the lesson map next to your progress', 'In the settings menu', 'On the badge list'], 'The Portfolio page shows the account total.'),
    q('F', 'concept', 'Why must you sell yourself at a planned exit in TradeQuest?', 'Practice trades are market orders', ['Stops are illegal in every market', 'Exits happen automatically', 'Prices never fall'], 'Write the exit down and act on it by hand.'),
    c('A', 'Portfolio $80,000 and a 5% cap per share. What is the cap in dollars?', 'share', [80000, 5], 'usd', [400, 16000, 8000], ok => `Take 5% of $80,000: 80,000 × 0.05 = ${ok}.`),
    c('A', 'Risk budget $600, entry $45, exit $41. How many shares?', 'ratio', [600, 4], 'int', [13, 2400, 60], ok => `Loss per share is $4, so 600 ÷ 4 = ${ok} shares.`),
    c('A', 'You buy 150 shares at $45. What is the cost?', 'product', [150, 45], 'usd', [195, 3.3, 600], ok => `Multiply shares by price: 150 × $45 = ${ok}.`),
    q('A', 'scenario', 'Your exit was reached, but you held, hoping for a recovery. What does the review show?', 'You broke your exit rule', ['You followed your plan exactly as written', 'Exits don’t matter', 'Hope is a plan'], 'Holding past a planned exit is a common sizing failure.'),
    q('N', 'reasoning', 'Why review whether you followed rules, not just profits?', 'Process matters more than one result', ['Profits are always random', 'Rules set prices', 'It earns badges'], 'Good habits matter more than single outcomes.'),
    q('N', 'reasoning', 'Why would real results differ from practice?', 'Real fills have costs and gaps', ['Real prices are fixed', 'Practice adds fees', 'Real orders always fill better'], 'Spreads, slippage and gaps change real outcomes.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Why does position size matter?', 'It sets how much a mistake costs', ['It decides the future price of the share', 'It removes all risk', 'It lowers fees'], 'Larger positions turn the same fall into a bigger loss.'),
  xc(1, 'A', 'A 15% position falls 40%. How many points does the portfolio lose?', 'product', [0.15, 40], 'num1', [40, 15, 55], ok => `Multiply size by fall: 0.15 × 40 = ${ok} points.`),
  xc(2, 'A', 'Your cap is 6% of a $45,000 portfolio. What is the most for one share?', 'share', [45000, 6], 'usd', [270, 7500, 4500], ok => `Take 6% of $45,000: 45,000 × 0.06 = ${ok}.`),
  x(2, 'A', 'scenario', 'A winner grew past your cap. What should happen?', 'A deliberate trim-or-keep decision', ['Nothing, since winners always keep rising', 'Sell all other holdings', 'Raise the cap forever'], 'Growth past the cap calls for a choice, not an accident.'),
  xc(3, 'A', 'Your portfolio is $40,000 and you risk 0.5% per idea. What is the risk budget?', 'share', [40000, 0.5], 'usd', [2000, 20, 400], ok => `Take 0.5% of $40,000: 40,000 × 0.005 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why can a real loss exceed a risk budget?', 'Prices can gap past exits', ['Budgets always shrink over time', 'Brokers add losses', 'Exits are illegal'], 'Gaps skip over planned exit prices, so fills can be worse.'),
  xc(4, 'A', 'Budget $400, entry $60, exit $55. How many shares?', 'ratio', [400, 5], 'int', [7, 2000, 8], ok => `Loss per share is $5, so 400 ÷ 5 = ${ok} shares.`),
  x(4, 'F', 'concept', 'When a stop order’s price is hit, what does it become?', 'A market order', ['A limit order at exactly that price', 'A cancelled order', 'A dividend'], 'The fill can differ from the stop price.'),
  x(5, 'A', 'scenario', 'You feel certain about one share and want 50% in it. What fits?', 'Keep within your cap', ['Follow the feeling, as certainty is rare', 'Borrow to buy more', 'Sell the rest'], 'Caps stop strong feelings from setting size.'),
  x(5, 'N', 'reasoning', 'Why do confident ideas often cause the biggest losses?', 'They tend to be sized largest', ['They always fail', 'They have high fees', 'They are illegal'], 'Their large size turns a single mistake into a big loss.'),
  xc(6, 'A', '$2,000 in a share with a 40% typical swing gives how many dollars of swing?', 'share', [2000, 40], 'usd', [80, 5000, 2040], ok => `Multiply amount by swing: 2,000 × 0.40 = ${ok}.`),
  x(6, 'F', 'concept', 'Which holding should usually get a smaller size?', 'The more volatile one', ['The calmer one with steady prices', 'The cheaper one', 'The newer one'], 'Jumpier holdings add more swing per dollar.'),
  xc(7, 'A', 'Four related shares are 5%, 7%, 6% and 4%. What is the combined exposure?', 'sum', [5, 7, 6, 4], 'num1', [7, 5.5, 840], ok => `Add the related sizes: 5 + 7 + 6 + 4 = ${ok}%.`),
  x(7, 'N', 'reasoning', 'Why cap groups of related holdings?', 'They can act like one big bet', ['Groups never move together', 'It lowers fees', 'It is required'], 'Shared drivers make related holdings fall together.'),
  xc(8, 'A', 'You bought 40 shares at $20 and 10 at $25. What is the average cost?', 'ratio', [1050, 50], 'usd2', [22.5, 20, 45], ok => `Total cost (40 × 20 + 10 × 25 = $1,050) ÷ 50 shares = ${ok}.`),
  x(8, 'A', 'scenario', 'You add to a falling share just to get back to even. What is this?', 'Averaging down without a reason', ['A careful plan that follows your rules', 'Rebalancing', 'Diversifying'], 'Breaking even is not a reason to add money.'),
  xc(9, 'A', 'A $50,000 portfolio keeps 80% in core funds. How much is that?', 'share', [50000, 80], 'usd', [4000, 10000, 62500], ok => `Take 80% of $50,000: 50,000 × 0.80 = ${ok}.`),
  x(9, 'F', 'concept', 'What is the satellite part of a portfolio?', 'A smaller part for individual ideas', ['The main part built from broad index funds', 'The cash reserve', 'A tax account'], 'The satellite holds research ideas within caps.'),
  x(10, 'A', 'scenario', 'Your planned exit was hit and you held, hoping. What does this show?', 'You broke your exit rule', ['You followed your plan exactly as written', 'Exits are optional', 'Hope works'], 'Holding past an exit undoes the sizing plan.'),
  xc(10, 'A', 'Risk budget $900, entry $50, exit $44. How many shares?', 'ratio', [900, 6], 'int', [18, 5400, 20], ok => `Loss per share is $6, so 900 ÷ 6 = ${ok} shares.`)
];

module.exports = {unit: 54, tier: 'compact', status: 'complete', title: 'Position Sizing and Capital Allocation', lessons, exam, sources: SRC};
