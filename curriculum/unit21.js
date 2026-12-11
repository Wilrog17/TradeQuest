/* Unit 21: How Businesses Make Money (compact tier).
   Opens the "Understanding Businesses" phase. Concepts are standard business arithmetic (revenue = price x quantity,
   fixed and variable costs, contribution margin, break-even, customer lifetime value). All companies, prices, costs
   and volumes are fictional. Checked 2026-12-10. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'stocks', 'intro');

const lessons = [
{
  title: 'What a Business Does', level: 'Foundational', minutes: 8,
  objectives: ['Explain how businesses create value.', 'Define revenue, cost and profit.', 'Connect business profits to stock investing.'],
  intro: 'When you buy a stock, you buy a slice of a business. Understanding how that business earns money is the foundation of judging whether its shares are worth owning. This unit starts with the simplest question: where does the money come from?',
  sections: [
    {h: 'Creating value', blocks: [
      {p: 'A business exists to provide something customers are willing to pay for: a product, a service or access to something useful. It spends money on materials, workers, buildings and marketing to deliver that value. The money it receives from customers is **revenue**. The money it spends is **costs** or **expenses**. What is left after costs is **profit**. A business that consistently earns more than it spends can grow, pay its owners and survive hard times. One that does not will eventually need new money or fail.'},
      {calc: {title: 'Worked example: a coffee cart (fictional)', given: ['The cart sells 8,000 coffees a year at $4 each. Yearly costs: $22,000.'], steps: ['Revenue: 8,000 × 4 = $32,000.', 'Profit: 32,000 − 22,000 = $10,000.'], result: 'The cart earns $10,000 a year in profit.'}}
    ]},
    {h: 'Why investors care', blocks: [
      {p: 'Over long periods, a company’s stock price tends to follow its ability to produce profits and cash. Shareholders benefit when profits grow, because the company can reinvest, pay dividends or buy back shares. Investors therefore study how a business makes money, how reliable that money is and how much of it turns into profit. A popular product is not enough; the business must earn more than it costs to deliver.'},
      chk('A company sells many products but spends more than it earns every year. What is true?', 'It is losing money', ['It is highly profitable', 'Its profit equals revenue', 'Costs do not matter'], ['Spending more than it earns means losses, not profits.', 'Profit is revenue minus costs, not revenue alone.', 'Costs decide whether revenue becomes profit.'], 'Popular products do not guarantee profit if costs exceed revenue.')
    ]}
  ],
  terms: [['Revenue', 'Money received from customers for goods or services.'], ['Expenses', 'Money a business spends to operate.'], ['Profit', 'Revenue minus expenses.']],
  recap: ['Businesses earn revenue by delivering value.', 'Profit = revenue − expenses.', 'Stock prices tend to follow profits over time.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a business’s revenue?', 'Money from customers', ['Money spent on wages', 'Money owed to banks', 'Money paid in taxes'], 'Revenue is what customers pay for goods and services.'),
    q('F', 'concept', 'How is profit calculated?', 'Revenue minus expenses', ['Revenue plus expenses', 'Expenses minus taxes', 'Price times dividends paid'], 'Profit is what remains after costs are paid.'),
    c('A', 'A shop sells 2,500 items at $18 each. What is its revenue?', 'product', [2500, 18], 'usd', [4500, 25000, 2518], ok => `Multiply units by price: 2,500 × 18 = ${ok}.`),
    c('A', 'A firm has $340,000 revenue and $295,000 expenses. What is its profit?', 'diff', [340000, 295000], 'usd', [635000, 295000, 4500], ok => `Subtract expenses from revenue: 340,000 − 295,000 = ${ok}.`),
    c('A', 'A firm has $120,000 revenue and $135,000 expenses. What is its profit?', 'diff', [120000, 135000], 'usd', [15000, 255000, 135000], ok => `Subtract expenses from revenue: 120,000 − 135,000 = ${ok}, a loss.`),
    q('A', 'scenario', 'A start-up has a hit app but loses money each year. What does it need to survive?', 'New money or profits', ['Nothing at all', 'More losses', 'Lower revenue from users'], 'Persistent losses must be covered by outside funding until profits arrive.'),
    q('N', 'reasoning', 'Why do stock prices tend to follow profits over time?', 'Profits reward owners', ['Prices are set by law', 'Profits never change', 'Revenue is all that counts'], 'Profits fund growth, dividends and buybacks that benefit shareholders.'),
    q('N', 'reasoning', 'Why is a popular product not enough?', 'Costs can exceed revenue', ['Popularity guarantees profit', 'Costs never rise', 'Customers pay costs'], 'A business must earn more than it spends to deliver its product.')
  ]
},
{
  title: 'Revenue: Price Times Quantity', level: 'Foundational', minutes: 8,
  objectives: ['Break revenue into price and quantity.', 'Calculate revenue growth.', 'Explain how price and volume changes interact.'],
  intro: 'Every dollar of revenue comes from selling something at some price. Splitting revenue into price and quantity helps investors see why sales grew or shrank, and whether growth came from more customers or simply higher prices.',
  sections: [
    {h: 'Two levers', blocks: [
      {p: 'Revenue equals **price** times **quantity** sold. A business can grow revenue by selling more units, raising prices or both. Raising prices can backfire if customers buy less or switch to rivals, which depends on how much customers need the product and what alternatives exist. Volume growth can come from new customers, existing customers buying more or entering new markets. Investors want to know which lever is doing the work, because growth from more customers often lasts longer than growth from price increases alone.'},
      {calc: {title: 'Worked example: price and volume (fictional)', given: ['Last year: 100,000 units at $20. This year: 110,000 units at $21.'], steps: ['Last year: 100,000 × 20 = $2,000,000.', 'This year: 110,000 × 21 = $2,310,000.', 'Growth: 310,000 ÷ 2,000,000 = 15.5%.'], result: 'Volume rose 10% and price 5%, together lifting revenue 15.5%.'}}
    ]},
    {h: 'Reading revenue growth', blocks: [
      {p: 'Revenue growth can also come from buying other companies, which adds sales without showing the core business is doing better. Companies often report **organic growth**, which excludes acquisitions and currency effects, to show underlying demand. A fall in revenue might reflect lost customers, lower prices or a weak economy. Comparing several years shows whether growth is steady or a one-off.'},
      chk('A company raises prices 10% and sells 10% fewer units. What happens to revenue?', 'It falls slightly', ['It rises 10%', 'It doubles', 'It is unchanged exactly'], ['The volume loss offsets the price rise, so it does not rise 10%.', 'Nothing here would double revenue.', '1.10 × 0.90 = 0.99, so revenue dips about 1%.'], 'Higher price on fewer units: 1.10 × 0.90 = 0.99, a 1% decline.')
    ]}
  ],
  terms: [['Volume', 'The number of units sold.'], ['Organic growth', 'Revenue growth excluding acquisitions and currency effects.'], ['Pricing power', 'The ability to raise prices without losing many customers.']],
  recap: ['Revenue = price × quantity.', 'Growth can come from price, volume or acquisitions.', 'Organic growth shows underlying demand.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Revenue equals price times what?', 'Quantity sold', ['Profit margin', 'Tax rate', 'Share count'], 'Revenue is the price of each unit multiplied by units sold.'),
    q('F', 'concept', 'What does organic growth exclude?', 'Acquisitions', ['All price changes', 'All customers', 'All revenue'], 'Organic growth removes sales added by buying other companies.'),
    c('A', 'Revenue grows from $4.0 million to $4.6 million. What is the growth rate?', 'pctChange', [4, 4.6], 'pct1', [0.6, 13, 6], ok => `Divide the $0.6 million rise by $4.0 million: 0.6 ÷ 4.0 = ${ok}.`),
    c('A', 'A firm sells 45,000 units at $32. What is its revenue?', 'product', [45000, 32], 'usd', [45032, 144000, 1406], ok => `Multiply units by price: 45,000 × 32 = ${ok}.`),
    c('A', 'Units fall from 50,000 to 47,000 and price rises from $10 to $11. What is the new revenue?', 'product', [47000, 11], 'usd', [500000, 550000, 470000], ok => `Multiply new units by new price: 47,000 × 11 = ${ok}.`),
    q('A', 'scenario', 'A company’s sales jump 40% after buying a rival. What should Ava check?', 'Organic growth', ['The logo', 'The ticker', 'Nothing, growth is growth'], 'Organic growth shows whether the original business grew.'),
    q('N', 'reasoning', 'Why can volume growth be more durable than price growth?', 'Price rises can drive customers away', ['Prices can rise forever', 'Volume never falls', 'Customers prefer higher prices'], 'More customers build a lasting base; repeated price hikes may push them to rivals.'),
    q('N', 'reasoning', 'Why does pricing power matter to investors?', 'It protects revenue and margins', ['It lowers all of a firm’s costs', 'It lets the firm set its tax rate', 'It ends all competition for good'], 'Firms that can raise prices can offset rising costs.')
  ]
},
{
  title: 'Common Revenue Models', level: 'Foundational', minutes: 8,
  objectives: ['Describe common ways businesses charge customers.', 'Compare the reliability of different models.', 'Match companies to their revenue models.'],
  intro: 'Businesses charge customers in different ways: per item, per month, per click or per transaction. The method, called a revenue model, shapes how predictable and scalable a company’s income is.',
  sections: [
    {h: 'Ways to charge', blocks: [
      {table: {head: ['Model', 'How it charges', 'Example (generic)'], rows: [['Product sales', 'Per item sold', 'A furniture maker'], ['Subscription', 'Regular recurring fee', 'A streaming service'], ['Advertising', 'Advertisers pay for audience attention', 'A free news website'], ['Transaction fees', 'A cut of each payment or sale', 'A payment processor'], ['Licensing and royalties', 'Fees for using intellectual property', 'A software or brand licensor'], ['Services', 'Per hour or per project', 'A consulting firm']]}},
      {p: 'Many companies combine models. A video game company might sell games, charge subscriptions and sell in-game items. A **marketplace** connects buyers and sellers and earns a fee on each transaction without owning the goods.'}
    ]},
    {h: 'Why the model matters', blocks: [
      {p: 'Revenue models differ in **predictability**. Subscriptions and long contracts give steady, recurring revenue that is easier to forecast. Product sales and advertising can swing with the economy, because customers delay purchases and advertisers cut budgets in downturns. Models also differ in **scalability**: software and licensing can serve more customers at little extra cost, while services usually need more workers for more revenue. Investors often value predictable, scalable revenue more highly, though it still depends on keeping customers.'},
      chk('A free app earns money when companies pay to show messages to its users. What model is this?', 'Advertising', ['Subscription', 'Licensing', 'Product sales'], ['Users pay nothing on a recurring basis here.', 'No one is paying to use intellectual property.', 'No product is being sold to users.'], 'Advertisers pay for access to the app’s audience.')
    ]}
  ],
  terms: [['Revenue model', 'How a business charges customers.'], ['Subscription', 'A recurring fee for ongoing access.'], ['Marketplace', 'A business connecting buyers and sellers for a fee.']],
  recap: ['Businesses charge per item, per period, per transaction or per use.', 'Recurring models are more predictable.', 'Scalable models add customers at low extra cost.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which model charges a regular recurring fee?', 'Subscription', ['Product sales', 'Advertising', 'Licensing'], 'Subscriptions bill customers on a schedule for ongoing access.'),
    q('F', 'concept', 'How does a marketplace usually earn money?', 'A fee on transactions', ['Owning all goods it sells', 'Selling ads only', 'Charging rent'], 'Marketplaces take a cut of sales between buyers and sellers.'),
    c('A', 'A service has 40,000 subscribers paying $12 a month. What is the monthly revenue?', 'product', [40000, 12], 'usd', [40012, 48000, 4800000], ok => `Multiply subscribers by the fee: 40,000 × 12 = ${ok}.`),
    c('A', 'A processor takes 2.5% of $80 million in payments. What is its revenue?', 'share', [80000000, 2.5], 'usd', [20000000, 200000, 8000000], ok => `Multiply volume by the fee: 2.5% × 80 million = ${ok}.`),
    q('A', 'scenario', 'Advertisers cut budgets in a recession. Which model is hit first?', 'Advertising', ['Licensing', 'Long contracts', 'Royalties'], 'Ad spending is often among the first costs businesses cut.'),
    q('A', 'scenario', 'A consulting firm wants to double revenue. What does it usually need?', 'More consultants', ['No extra staff at all', 'Fewer clients', 'Lower prices'], 'Service revenue usually scales with the number of workers.'),
    q('N', 'reasoning', 'Why do investors often prize recurring revenue?', 'It is more predictable', ['It never ends', 'It is tax-free', 'It is guaranteed by law'], 'Recurring fees make future revenue easier to forecast.'),
    q('N', 'reasoning', 'Why is software often more scalable than services?', 'Extra customers cost little', ['Software is free to build', 'Services need no staff', 'Customers write the code'], 'Once built, software can serve more users at low added cost.')
  ]
},
{
  title: 'Fixed and Variable Costs', level: 'Foundational', minutes: 8,
  objectives: ['Distinguish fixed and variable costs.', 'Calculate total costs at different volumes.', 'Explain why cost structure matters.'],
  intro: 'Some costs stay the same whether a business sells one item or a million; others rise with every sale. Knowing which is which explains why some companies’ profits swing wildly while others stay steady.',
  sections: [
    {h: 'Two kinds of cost', blocks: [
      {p: '**Fixed costs** do not change with sales volume in the short run: rent, salaried staff, insurance and equipment. **Variable costs** rise with each unit sold: materials, packaging, shipping and sales commissions. Total cost equals fixed costs plus variable cost per unit times units sold. In the long run, almost all costs can change, but the short-run split shapes how profits respond to sales.'},
      {calc: {title: 'Worked example: total costs (fictional)', given: ['Fixed costs: $50,000 a year. Variable cost: $6 per unit.'], steps: ['At 5,000 units: 50,000 + 6 × 5,000 = $80,000.', 'At 10,000 units: 50,000 + 6 × 10,000 = $110,000.'], result: 'Doubling volume raised total costs only 37.5%, because fixed costs did not change.'}}
    ]},
    {h: 'Cost structure', blocks: [
      {p: 'A business with mostly fixed costs, such as a software firm or an airline, sees profits jump when sales rise and plunge when sales fall. A business with mostly variable costs, such as a retailer buying goods to resell, sees steadier but often thinner profits. Neither is better in general, but knowing a company’s cost structure helps investors predict how it will fare in booms and recessions.'},
      {table: {head: ['Cost', 'Fixed or variable?'], rows: [['Office rent', 'Fixed'], ['Raw materials', 'Variable'], ['Salaried managers', 'Fixed'], ['Shipping per order', 'Variable'], ['Sales commissions', 'Variable']]}},
      chk('Which is usually a variable cost?', 'Raw materials', ['Office rent', 'Insurance premium', 'Manager salaries'], ['Rent stays the same regardless of sales.', 'Insurance usually does not change with each sale.', 'Salaries do not rise with each unit sold.'], 'Materials are needed for every unit, so they rise with volume.')
    ]}
  ],
  terms: [['Fixed cost', 'A cost that does not change with volume in the short run.'], ['Variable cost', 'A cost that rises with each unit sold.'], ['Cost structure', 'The mix of fixed and variable costs.']],
  recap: ['Fixed costs stay flat; variable costs rise with volume.', 'Total cost = fixed + variable per unit × units.', 'Cost structure shapes profit swings.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which cost stays the same when sales double, in the short run?', 'Office rent', ['Packaging', 'Shipping', 'Materials used in each product'], 'Rent does not change with each unit sold.'),
    q('F', 'concept', 'What is a cost structure?', 'The mix of fixed and variable costs', ['A company’s tax bracket for the year', 'A split of the company’s stock', 'The firm’s policy for paying dividends'], 'It describes how costs respond to changes in volume.'),
    c('A', 'Fixed costs are $30,000 and variable cost $4 per unit. What is total cost at 8,000 units?', 'sum', [30000, 32000], 'usd', [32000, 30004, 240000], ok => `Add fixed and variable: 30,000 + 4 × 8,000 = ${ok}.`),
    c('A', 'Fixed costs are $200,000 and variable cost $15 per unit. What is total cost at 20,000 units?', 'sum', [200000, 300000], 'usd', [300000, 215000, 3000000], ok => `Add fixed and variable: 200,000 + 15 × 20,000 = ${ok}.`),
    c('A', 'Total cost is $90,000 at 10,000 units with $40,000 fixed. What is variable cost per unit?', 'ratio', [50000, 10000], 'usd2', [9, 4, 50], ok => `Variable total is 90,000 − 40,000 = 50,000; per unit: 50,000 ÷ 10,000 = ${ok}.`),
    q('A', 'scenario', 'An airline’s passengers fall 20% but most costs stay. What happens to profit?', 'It falls sharply', ['It rises', 'It stays exactly flat', 'It doubles'], 'High fixed costs mean lost revenue hits profit hard.'),
    q('N', 'reasoning', 'Why do high-fixed-cost firms swing more in recessions?', 'Costs do not fall with sales', ['Costs fall faster', 'Revenue is fixed', 'They pay no wages'], 'When sales drop, fixed costs remain, squeezing profit.'),
    q('N', 'reasoning', 'Why can almost all costs change in the long run?', 'Firms can resize operations', ['Costs are set by law', 'Rent is variable daily', 'Salaries vary per unit'], 'Over time, firms can move, hire, fire or change equipment.')
  ]
},
{
  title: 'Unit Economics', level: 'Analytical', minutes: 9,
  objectives: ['Define contribution margin per unit.', 'Calculate contribution margin ratio.', 'Explain why each sale must make money.'],
  intro: 'Unit economics asks a simple question: does each sale make money before fixed costs? If the answer is no, selling more only makes losses bigger. If yes, growth can eventually cover fixed costs and produce profit.',
  sections: [
    {h: 'Contribution margin', blocks: [
      {p: 'The **contribution margin per unit** is the price minus the variable cost of one unit. It is how much each sale contributes toward covering fixed costs and then profit. The **contribution margin ratio** divides that amount by the price. A company with a high ratio keeps most of each sale; one with a thin or negative ratio must be careful about growing, because each sale adds little or even loses money.'},
      {calc: {title: 'Worked example: per-unit economics (fictional)', given: ['Price: $50. Variable cost: $30 per unit.'], steps: ['Contribution margin: 50 − 30 = $20.', 'Ratio: 20 ÷ 50 = 40%.'], result: 'Each sale contributes $20, or 40% of its price, to fixed costs and profit.'}}
    ]},
    {h: 'When growth hurts', blocks: [
      {p: 'Some fast-growing businesses sell below their variable cost to win customers, hoping to raise prices or cut costs later. If those hopes fail, more sales mean more losses. Investors examining a growth company look for evidence that unit economics are positive or clearly improving: falling variable costs, rising prices or customers who buy repeatedly. Revenue growth with negative unit economics is a warning sign, not a strength.'},
      chk('A delivery service charges $8 per order but spends $10 on each one. What happens if orders double?', 'Losses grow', ['Profits double', 'Losses disappear', 'Nothing changes'], ['Each order loses $2, so more orders mean more losses.', 'Losses grow with volume when each sale loses money.', 'Doubling orders doubles the per-order losses.'], 'Negative unit economics mean every extra sale deepens the loss.')
    ]}
  ],
  terms: [['Contribution margin', 'Price minus variable cost per unit.'], ['Contribution margin ratio', 'Contribution margin divided by price.'], ['Unit economics', 'The revenue and costs of a single unit or customer.']],
  recap: ['Contribution margin = price − variable cost.', 'Ratio = contribution margin ÷ price.', 'Negative unit economics make growth costly.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'How is contribution margin per unit calculated?', 'Price minus variable cost', ['Price plus fixed cost', 'Revenue minus taxes', 'Fixed cost divided by units'], 'It is what each sale contributes before fixed costs.'),
    q('F', 'concept', 'What does a negative contribution margin mean?', 'Each sale loses money', ['Each sale is profitable', 'Fixed costs are zero', 'Prices are too high'], 'Variable costs exceed the price, so every sale loses money.'),
    c('A', 'A product sells for $80 with $52 variable cost. What is the contribution margin?', 'diff', [80, 52], 'usd', [132, 52, 35], ok => `Subtract variable cost from price: 80 − 52 = ${ok}.`),
    c('A', 'An $80 item costs $52 per unit to make and ship. What share of its price is contribution margin?', 'margin', [28, 80], 'pct1', [65, 28, 53.8], ok => `Divide the $28 margin by the $80 price: 28 ÷ 80 = ${ok}.`),
    c('A', 'A $25 item has a 60% contribution margin ratio. What is the variable cost?', 'product', [25, 0.4], 'usd2', [15, 60, 1.5], ok => `Variable cost is 40% of price: 25 × 0.40 = ${ok}.`),
    q('A', 'scenario', 'A meal-kit firm loses $3 per box and plans to grow tenfold. What should Jo ask?', 'How unit costs will fall', ['Nothing at all', 'How to lose more', 'How to raise losses'], 'Growth only helps if per-unit economics turn positive.'),
    q('N', 'reasoning', 'Why can revenue growth be a warning sign?', 'Each sale may lose money', ['Growth is always bad', 'Revenue is fake', 'Costs are fixed'], 'If unit economics are negative, more sales mean bigger losses.'),
    q('N', 'reasoning', 'Why do high contribution ratios help a business?', 'More of each sale covers fixed costs', ['Fixed costs vanish as sales grow', 'Prices fall with every extra sale', 'Taxes disappear on high-margin sales'], 'Each sale contributes more toward fixed costs and profit.')
  ]
},
{
  title: 'The Break-Even Point', level: 'Analytical', minutes: 9,
  objectives: ['Calculate a break-even volume.', 'Calculate break-even revenue.', 'Use break-even to judge risk.'],
  intro: 'How many units must a business sell before it stops losing money? The break-even point answers that question. It is a quick way to gauge how risky a business is and how far sales could fall before losses begin.',
  sections: [
    {h: 'Finding break-even', blocks: [
      {p: 'The **break-even point** is where total revenue equals total costs, so profit is zero. In units, it equals fixed costs divided by the contribution margin per unit. Each unit sold beyond that point adds its contribution margin to profit; each unit short of it leaves part of the fixed costs uncovered. Break-even revenue equals fixed costs divided by the contribution margin ratio.'},
      {calc: {title: 'Worked example: break-even (fictional)', given: ['Fixed costs: $120,000. Price: $40. Variable cost: $25.'], steps: ['Contribution margin: 40 − 25 = $15.', 'Break-even units: 120,000 ÷ 15 = 8,000.', 'Break-even revenue: 8,000 × 40 = $320,000.'], result: 'The business must sell 8,000 units to cover its costs.'}}
    ]},
    {h: 'Margin of safety', blocks: [
      {p: 'The **margin of safety** is how far actual sales exceed break-even, often as a percent of sales. A business selling 10,000 units with an 8,000-unit break-even could lose 20% of its sales before losing money. A thin margin of safety means even a small drop in demand could cause losses. High fixed costs raise the break-even point, which is one reason capital-intensive businesses can be riskier in downturns.'},
      chk('Fixed costs rise while price and variable cost stay the same. What happens to break-even?', 'It rises', ['It falls', 'It stays the same', 'It disappears'], ['More fixed costs need more units to cover them.', 'Higher fixed costs change the break-even point.', 'Break-even always exists when there are fixed costs.'], 'Break-even units = fixed costs ÷ contribution margin, so higher fixed costs raise it.')
    ]}
  ],
  terms: [['Break-even point', 'The sales level where profit is zero.'], ['Margin of safety', 'How far sales exceed break-even.'], ['Break-even revenue', 'Fixed costs divided by contribution margin ratio.']],
  recap: ['Break-even units = fixed costs ÷ contribution margin.', 'Sales above break-even add profit.', 'A thin margin of safety means higher risk.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'At break-even, what is profit?', 'Zero', ['Maximum', 'Negative', 'Equal to revenue'], 'Revenue exactly covers costs at break-even.'),
    q('F', 'concept', 'What does the margin of safety measure?', 'How far sales exceed break-even', ['The tax rate on yearly profit', 'The company’s current stock price', 'The size of the yearly dividend'], 'It shows how much sales could fall before losses begin.'),
    c('A', 'Fixed costs are $90,000 and contribution margin $18 per unit. What is break-even in units?', 'ratio', [90000, 18], 'int', [1620000, 90018, 500], ok => `Divide fixed costs by contribution margin: 90,000 ÷ 18 = ${ok}.`),
    c('A', 'Fixed costs are $240,000 and the contribution margin ratio is 40%. What is break-even revenue?', 'ratio', [240000, 0.4], 'usd', [96000, 240040, 6000], ok => `Divide fixed costs by the ratio: 240,000 ÷ 0.40 = ${ok}.`),
    c('A', 'Sales are 12,500 units and break-even is 10,000. What is the margin of safety?', 'pctOf', [2500, 12500], 'pct1', [25, 80, 12.5], ok => `Divide the 2,500-unit cushion by sales: 2,500 ÷ 12,500 = ${ok}.`),
    q('A', 'scenario', 'A gym sells just 2% above break-even. What happens if members fall 5%?', 'It loses money', ['Profits rise', 'Nothing changes', 'Costs vanish'], 'A 5% drop pushes sales below break-even.'),
    q('N', 'reasoning', 'Why are capital-intensive firms often riskier in downturns?', 'High fixed costs raise break-even', ['They have no costs to cover', 'Their revenue is guaranteed by contracts', 'Their prices never fall in recessions'], 'More fixed costs require more sales just to avoid losses.'),
    q('N', 'reasoning', 'Why does raising contribution margin lower break-even?', 'Each sale covers more cost', ['Fixed costs rise', 'Prices fall', 'Units become free'], 'A bigger margin per unit means fewer units are needed.')
  ]
},
{
  title: 'Customers: Acquisition Cost and Lifetime Value', level: 'Analytical', minutes: 9,
  objectives: ['Define customer acquisition cost.', 'Estimate customer lifetime value.', 'Compare the two to judge growth quality.'],
  intro: 'Many businesses spend heavily to win customers who then pay over months or years. Whether that spending pays off depends on how much each customer is worth compared with what it cost to win them.',
  sections: [
    {h: 'Cost to acquire', blocks: [
      {p: '**Customer acquisition cost (CAC)** is the total spent on sales and marketing in a period divided by the number of new customers won. **Customer lifetime value (LTV)** estimates the contribution a typical customer brings over the whole relationship. A simple version multiplies the monthly contribution margin per customer by the average number of months customers stay. If LTV is well above CAC, spending to grow creates value; if LTV is below CAC, growth destroys value.'},
      {calc: {title: 'Worked example: a subscription app (fictional)', given: ['Marketing: $200,000 wins 4,000 customers. Each pays $15 a month with $5 of variable cost. Customers stay 24 months on average.'], steps: ['CAC: 200,000 ÷ 4,000 = $50.', 'Monthly contribution: 15 − 5 = $10.', 'LTV: 10 × 24 = $240.', 'LTV ÷ CAC = 4.8.'], result: 'Each customer brings about $4.80 of contribution per $1 spent to win them.'}}
    ]},
    {h: 'Churn', blocks: [
      {p: '**Churn** is the share of customers who leave in a period. Higher churn shortens customer lifetimes and shrinks LTV. A company with rising churn may need to spend ever more on marketing just to stay the same size. Investors watch churn and acquisition costs closely in subscription businesses, because small changes can turn a profitable growth engine into a costly one. These figures are estimates and companies define them differently, so read definitions carefully.'},
      chk('LTV is $90 and CAC is $120. What does growth do?', 'It destroys value', ['It creates value', 'It has no effect', 'It doubles profit'], ['Each customer is worth less than it costs to win.', 'Spending more than a customer returns has a cost.', 'Profits shrink when CAC exceeds LTV.'], 'Spending $120 to win $90 of value loses money on each customer.')
    ]}
  ],
  terms: [['Customer acquisition cost', 'Sales and marketing spending per new customer.'], ['Lifetime value', 'Estimated contribution from a customer over the relationship.'], ['Churn', 'The share of customers who leave in a period.']],
  recap: ['CAC = marketing spend ÷ new customers.', 'LTV = monthly contribution × months retained.', 'Growth creates value only when LTV exceeds CAC.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'In a subscription business, what does churn measure?', 'Customers leaving', ['New customers joining', 'Price increases', 'Tax payments'], 'Churn measures the share of customers who cancel or stop buying.'),
    q('F', 'concept', 'What does customer acquisition cost divide by?', 'New customers won', ['Total revenue', 'Fixed costs', 'Share count'], 'CAC spreads marketing spending across new customers.'),
    c('A', 'A firm spends $150,000 to win 3,000 customers. What is the CAC?', 'ratio', [150000, 3000], 'usd', [450, 5, 153000], ok => `Divide spending by new customers: 150,000 ÷ 3,000 = ${ok}.`),
    c('A', 'A customer contributes $12 a month and stays 30 months. What is the LTV?', 'product', [12, 30], 'usd', [42, 18, 3600], ok => `Multiply monthly contribution by months: 12 × 30 = ${ok}.`),
    c('A', 'LTV is $360 and CAC is $90. What is the LTV-to-CAC ratio?', 'ratio', [360, 90], 'num1', [0.3, 270, 32.4], ok => `Divide lifetime value by acquisition cost: 360 ÷ 90 = ${ok}.`),
    q('A', 'scenario', 'Churn doubles at a streaming service. What happens to LTV?', 'It falls', ['It rises', 'It stays fixed', 'It becomes infinite'], 'Shorter customer lifetimes mean less value per customer.'),
    q('N', 'reasoning', 'Why can high churn trap a company?', 'It must keep replacing customers', ['Churn raises the prices it can charge', 'Churn cuts its marketing costs', 'Churn costs the business nothing'], 'Losing customers fast requires constant spending just to stay the same size.'),
    q('N', 'reasoning', 'Why read how a company defines LTV?', 'Definitions vary', ['It is set by law', 'All firms match', 'It is audited daily'], 'Different assumptions can make the same business look better or worse.')
  ]
},
{
  title: 'Scale and Operating Leverage', level: 'Analytical', minutes: 9,
  objectives: ['Define economies of scale.', 'Explain operating leverage.', 'Calculate how profit responds to sales changes.'],
  intro: 'Some businesses get more profitable as they grow, because fixed costs are spread across more sales. That effect, called operating leverage, can make profits soar in good times and sink in bad times.',
  sections: [
    {h: 'Economies of scale', blocks: [
      {p: '**Economies of scale** occur when the average cost per unit falls as volume rises. Fixed costs are spread over more units, and large firms may buy materials more cheaply. Scale can become a competitive advantage, because rivals with less volume have higher costs per unit. But scale has limits: very large organizations can become slow and costly to manage.'},
      {calc: {title: 'Worked example: operating leverage (fictional)', given: ['Fixed costs: $400,000. Contribution margin: 60% of revenue. Revenue rises from $1,000,000 to $1,200,000.'], steps: ['Profit before: 0.60 × 1,000,000 − 400,000 = $200,000.', 'Profit after: 0.60 × 1,200,000 − 400,000 = $320,000.', 'Profit change: 120,000 ÷ 200,000 = 60%.'], result: 'A 20% rise in revenue produced a 60% rise in profit.'}}
    ]},
    {h: 'Operating leverage cuts both ways', blocks: [
      {p: '**Operating leverage** means profit changes by a larger percent than revenue, because fixed costs do not change with sales. In the example, a 20% fall in revenue would cut profit from $200,000 to $80,000, a 60% drop. Companies with high operating leverage can deliver exciting profit growth in expansions and painful declines in recessions. Investors should expect bigger swings in their earnings and share prices.'},
      chk('Revenue falls 10% at a firm with high fixed costs. What usually happens to profit?', 'It falls more than 10%', ['It falls less than 10%', 'It rises', 'It is unchanged'], ['High fixed costs magnify the drop, not soften it.', 'Lower revenue rarely raises profit with fixed costs.', 'Profit changes when revenue changes.'], 'Fixed costs stay while revenue falls, so profit drops by a larger percent.')
    ]}
  ],
  terms: [['Economies of scale', 'Falling average cost per unit as volume rises.'], ['Operating leverage', 'Profit changing faster than revenue because of fixed costs.'], ['Average cost', 'Total cost divided by units produced.']],
  recap: ['Scale spreads fixed costs over more units.', 'Operating leverage magnifies profit changes.', 'High leverage means bigger earnings swings.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What are economies of scale?', 'Falling unit costs with volume', ['Rising taxes with size', 'Higher prices with size', 'Lower revenue with growth'], 'Spreading fixed costs over more units lowers average cost.'),
    q('F', 'concept', 'What causes operating leverage?', 'Fixed costs', ['Variable costs only', 'Dividends', 'Taxes only'], 'Fixed costs do not move with sales, magnifying profit changes.'),
    c('A', 'Fixed costs are $60,000 and variable cost $5 per unit. What is average cost at 12,000 units?', 'ratio', [120000, 12000], 'usd2', [5, 12, 60], ok => `Total cost is 60,000 + 5 × 12,000 = 120,000; per unit: 120,000 ÷ 12,000 = ${ok}.`),
    c('A', 'Profit rises from $150,000 to $240,000. What is the percent change?', 'pctChange', [150000, 240000], 'pct1', [90, 37.5, 160], ok => `Divide the $90,000 rise by $150,000: 90,000 ÷ 150,000 = ${ok}.`),
    c('A', 'Revenue is $500,000, contribution margin 50%, fixed costs $150,000. What is profit?', 'diff', [250000, 150000], 'usd', [350000, 250000, 400000], ok => `Contribution is 0.50 × 500,000 = 250,000; less fixed costs: ${ok}.`),
    q('A', 'scenario', 'A software firm’s sales rise 15% and profits rise 45%. What explains it?', 'Operating leverage', ['Higher taxes', 'Rising variable costs', 'Lower prices'], 'Mostly fixed costs let profit grow faster than sales.'),
    q('N', 'reasoning', 'Why can scale become a competitive advantage?', 'Rivals have higher unit costs', ['Large firms pay no costs at all', 'Growing past a certain size is illegal', 'Prices are fixed for every competitor'], 'Smaller competitors spread fixed costs over fewer units.'),
    q('N', 'reasoning', 'Why should investors expect bigger swings at high-leverage firms?', 'Profits magnify sales changes', ['Their sales never change from year to year', 'All of their costs vanish in booms', 'Their profits are fixed by contracts'], 'Small revenue changes become large profit changes.')
  ]
},
{
  title: 'Recurring and One-Time Revenue', level: 'Analytical', minutes: 8,
  objectives: ['Distinguish recurring from one-time revenue.', 'Explain why recurring revenue is valued.', 'Spot one-time items in results.'],
  intro: 'Not all revenue is equally dependable. A subscription renewed every month differs from a one-off sale of a building. Telling them apart helps investors judge how much of today’s revenue is likely to continue.',
  sections: [
    {h: 'Dependable revenue', blocks: [
      {p: '**Recurring revenue** is expected to continue: subscriptions, maintenance contracts, regular supply agreements and repeat purchases of essentials. **One-time revenue** comes from single events, such as a large project, a legal settlement or the sale of an asset. Recurring revenue lets a company plan, invest and weather downturns more confidently. Investors often value a dollar of reliable recurring revenue more highly than a dollar of one-time revenue.'},
      {calc: {title: 'Worked example: the recurring share (fictional)', given: ['Total revenue: $50 million. Subscriptions: $38 million. One-time projects: $12 million.'], steps: ['Recurring share: 38 ÷ 50 = 76%.'], result: 'About three-quarters of revenue is likely to repeat next year if customers renew.'}}
    ]},
    {h: 'Watching for one-time items', blocks: [
      {p: 'Companies sometimes report gains from selling a division, receiving insurance money or settling a lawsuit. These can make a single year look much better than the underlying business. Good financial reports separate such items, and investors should ask what results would look like without them. Recurring revenue still depends on keeping customers, so retention and renewal rates matter too.'},
      chk('A company’s revenue jumps because it sold a factory. How should investors treat that gain?', 'As one-time', ['As recurring', 'As guaranteed growth', 'As subscriptions'], ['A factory can only be sold once.', 'A sale does not promise future growth.', 'Subscriptions are recurring fees, not asset sales.'], 'Selling an asset is a single event unlikely to repeat.')
    ]}
  ],
  terms: [['Recurring revenue', 'Revenue expected to continue period after period.'], ['One-time item', 'A gain or loss from a single event.'], ['Retention rate', 'The share of customers who stay.']],
  recap: ['Recurring revenue is more dependable.', 'One-time items can flatter a single year.', 'Retention still matters for recurring revenue.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which is recurring revenue?', 'Monthly subscriptions', ['A lawsuit settlement', 'Selling a factory', 'A one-off project'], 'Subscriptions renew period after period.'),
    q('F', 'concept', 'What does a retention rate measure?', 'Customers who stay', ['Taxes paid', 'Assets sold', 'Prices raised'], 'Retention shows the share of customers kept over a period.'),
    c('A', 'Revenue is $80 million, of which $56 million is recurring. What is the recurring share?', 'pctOf', [56, 80], 'pct1', [30, 142.9, 56], ok => `Divide recurring by total: 56 ÷ 80 = ${ok}.`),
    c('A', 'Profit is $9 million including a $4 million one-time gain. What is profit without it?', 'diff', [9, 4], 'num1', [13, 4, 2.3], ok => `Subtract the one-time gain: 9 − 4 = ${ok} million.`),
    q('A', 'scenario', 'A firm’s profit doubles due to an insurance payout. What should Ty ask?', 'Results without the payout', ['Nothing more', 'How to buy more', 'Next year’s payout'], 'Removing the one-time item shows underlying performance.'),
    q('A', 'scenario', 'Two firms each earn $10 million; one is 90% subscriptions. Which is more dependable?', 'The subscription firm', ['The other firm', 'They are equal', 'Neither'], 'Recurring revenue is more likely to continue.'),
    q('N', 'reasoning', 'Why do investors value recurring revenue more?', 'It is more predictable', ['It is tax-free', 'It never ends', 'It is insured'], 'Predictable revenue supports planning and steadier results.'),
    q('N', 'reasoning', 'Why can one-time gains mislead?', 'They will not repeat', ['They always repeat', 'They are losses', 'They are taxes'], 'A single event can make one year look unusually strong.')
  ]
},
{
  title: 'Reading a Business Model as an Investor', level: 'Analytical', minutes: 9,
  objectives: ['Summarize a business model in a few sentences.', 'Apply key questions to a company.', 'Connect the business model to investment risk.'],
  intro: 'Before looking at a single financial ratio, a good investor can explain in plain words how a company makes money. This lesson pulls the unit together into a checklist you can apply to any business.',
  sections: [
    {h: 'Five questions', blocks: [
      {list: ['**Who pays, and for what?** The customer and the revenue model.', '**Will they keep paying?** Recurring revenue, churn and retention.', '**Does each sale make money?** Unit economics and contribution margin.', '**How do costs behave?** Fixed versus variable and break-even.', '**Can it grow profitably?** Scale, LTV versus CAC and pricing power.']},
      {p: 'If you cannot answer these questions in simple language, you may not understand the business well enough to invest in it. Company annual reports, especially the business description and management’s discussion, usually explain the model, the main customers and the key risks.'}
    ]},
    {h: 'A worked summary', blocks: [
      {p: 'Consider a fictional company, CloudDesk, that sells project-management software by monthly subscription to small businesses. Customers pay $40 a month; serving each costs about $8, giving a high contribution margin. Most costs are fixed engineering salaries, so operating leverage is high. CAC is $300 and customers stay about 30 months, so LTV of 32 × 30 = $960 is about 3.2 times CAC. The main risks are rising churn if small businesses struggle in a recession, and competition that forces lower prices.'},
      {calc: {title: 'Worked example: CloudDesk’s numbers (fictional)', given: ['Price: $40 a month. Variable cost: $8. Months retained: 30. CAC: $300.'], steps: ['Contribution: 40 − 8 = $32 a month.', 'LTV: 32 × 30 = $960.', 'LTV ÷ CAC: 960 ÷ 300 = 3.2.'], result: 'Each customer returns about $3.20 of contribution for every $1 spent to win them.'}},
      chk('Which source best explains a company’s business model?', 'Its annual report', ['A social media rumor', 'A stock chat room', 'A price chart alone'], ['Rumors are unreliable and unverified.', 'Chat rooms mix opinion with misinformation.', 'Prices show trading, not how the business earns money.'], 'Annual reports describe the business, its customers and its risks.')
    ]}
  ],
  terms: [['Business model', 'How a company creates value and earns money.'], ['Annual report', 'A company’s yearly report to shareholders.'], ['Key risk', 'A major factor that could hurt the business.']],
  recap: ['Explain who pays, for what and whether they will keep paying.', 'Check unit economics and cost behavior.', 'Use annual reports to confirm the model and risks.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What should an investor be able to explain before buying a stock?', 'How the company makes money', ['Its logo history', 'Its ticker meaning', 'Its office colors'], 'Understanding the business model comes first.'),
    q('F', 'concept', 'Where do companies describe their business and risks?', 'In annual reports', ['In social media ads', 'On price charts', 'In chat rooms'], 'Annual reports include business descriptions and risk factors.'),
    c('A', 'A customer pays $40 monthly with $8 variable cost. What is the monthly contribution?', 'diff', [40, 8], 'usd', [48, 8, 5], ok => `Subtract variable cost from price: 40 − 8 = ${ok}.`),
    c('A', 'Monthly contribution is $32 and customers stay 30 months. What is LTV?', 'product', [32, 30], 'usd', [62, 1.07, 9600], ok => `Multiply contribution by months: 32 × 30 = ${ok}.`),
    c('A', 'LTV is $960 and CAC is $300. What is the LTV-to-CAC ratio?', 'ratio', [960, 300], 'num1', [0.3, 660, 28.8], ok => `Divide lifetime value by acquisition cost: 960 ÷ 300 = ${ok}.`),
    q('A', 'scenario', 'CloudDesk’s small-business customers struggle in a recession. Which risk rises?', 'Churn', ['Pricing power', 'Retention', 'Scale benefits'], 'Struggling customers are more likely to cancel subscriptions.'),
    q('N', 'reasoning', 'Why might you skip a stock you cannot explain?', 'You cannot judge its risks', ['It must be fraud', 'It will surely fall', 'It pays no dividends'], 'Without understanding the model, you cannot evaluate what could go wrong.'),
    q('N', 'reasoning', 'Why does high operating leverage matter for CloudDesk?', 'Profits swing with sales', ['Costs are all variable', 'Revenue is fixed', 'Churn is zero'], 'Mostly fixed costs magnify the effect of revenue changes.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is profit?', 'Revenue minus expenses', ['Revenue plus debt', 'Price times shares', 'Expenses minus taxes'], 'Profit is what remains after a business pays its costs.'),
  xc(1, 'A', 'A bakery sells 12,000 loaves at $6. What is its revenue?', 'product', [12000, 6], 'usd', [12006, 2000, 720000], ok => `Multiply loaves by price: 12,000 × 6 = ${ok}.`),
  xc(2, 'A', 'Revenue grows from $2.5 million to $3.0 million. What is the growth rate?', 'pctChange', [2.5, 3], 'pct1', [0.5, 16.7, 5], ok => `Divide the $0.5 million rise by $2.5 million: 0.5 ÷ 2.5 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why do investors separate organic growth?', 'Acquisitions can mask weakness', ['Acquisitions are illegal', 'Organic growth is taxed', 'Prices never change'], 'Bought revenue can hide a shrinking core business.'),
  x(3, 'F', 'concept', 'Which model earns a cut of each payment?', 'Transaction fees', ['Subscriptions', 'Licensing', 'Product sales'], 'Payment processors and marketplaces take a fee per transaction.'),
  x(3, 'A', 'scenario', 'A firm switches from one-off software sales to monthly plans. What changes?', 'Revenue becomes recurring', ['Revenue becomes one-time', 'Costs vanish', 'Customers leave'], 'Subscriptions turn single sales into repeating payments.'),
  xc(4, 'A', 'Fixed costs are $75,000 and variable cost $9 per unit. What is total cost at 5,000 units?', 'sum', [75000, 45000], 'usd', [45000, 75009, 375000], ok => `Add fixed and variable: 75,000 + 9 × 5,000 = ${ok}.`),
  x(4, 'F', 'concept', 'Which is a fixed cost?', 'Factory rent', ['Raw materials', 'Shipping per order', 'Sales commissions'], 'Rent does not change with each unit produced.'),
  xc(5, 'A', 'A product sells for $120 with $78 variable cost. What is the contribution margin ratio?', 'margin', [42, 120], 'pct1', [65, 42, 53.8], ok => `Divide the $42 margin by the $120 price: 42 ÷ 120 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why is negative unit economics dangerous for a growing firm?', 'More sales mean more losses', ['Growth fixes everything', 'Costs fall to zero', 'Prices rise automatically'], 'Every extra sale adds to losses until unit economics improve.'),
  xc(6, 'A', 'Fixed costs are $180,000 and contribution margin $45 per unit. What is break-even in units?', 'ratio', [180000, 45], 'int', [8100000, 180045, 400], ok => `Divide fixed costs by contribution margin: 180,000 ÷ 45 = ${ok}.`),
  x(6, 'F', 'concept', 'What does a thin margin of safety signal?', 'Losses are close', ['Profits are huge', 'Costs are zero', 'Sales are fixed'], 'A small drop in sales could push the business below break-even.'),
  xc(7, 'A', 'A firm spends $96,000 to win 1,200 customers. What is the CAC?', 'ratio', [96000, 1200], 'usd', [800, 8, 97200], ok => `Divide spending by new customers: 96,000 ÷ 1,200 = ${ok}.`),
  x(7, 'A', 'scenario', 'A firm’s LTV is $200 and CAC is $260. What should it do before growing?', 'Improve unit economics', ['Spend more on ads', 'Ignore the numbers', 'Raise churn'], 'Growth with CAC above LTV destroys value.'),
  x(8, 'N', 'reasoning', 'Why does operating leverage magnify profit changes?', 'Fixed costs do not move with sales', ['Variable costs are zero', 'Taxes are fixed', 'Prices double'], 'Revenue changes flow through to profit while fixed costs stay put.'),
  xc(8, 'A', 'Profit falls from $200,000 to $80,000. What is the percent change?', 'pctChange', [200000, 80000], 'pct1', [-40, 60, -120], ok => `Divide the change by the start: −120,000 ÷ 200,000 = ${ok}.`),
  x(9, 'F', 'concept', 'Which is one-time revenue?', 'A legal settlement', ['Monthly subscriptions', 'Maintenance contracts', 'Repeat purchases'], 'A settlement is a single event unlikely to repeat.'),
  x(9, 'N', 'reasoning', 'Why do investors look past one-time gains?', 'They hide underlying results', ['They always repeat', 'They are recurring', 'They are fees'], 'Removing one-time items shows how the core business performed.'),
  x(10, 'A', 'scenario', 'Mo cannot explain how a company earns money. What is wise?', 'Research before investing', ['Buy more shares', 'Use leverage', 'Follow a rumor'], 'Understanding the business model comes before investing.'),
  x(10, 'F', 'concept', 'Which document describes a company’s business and risks?', 'The annual report', ['A price chart', 'A social post', 'A chat thread'], 'Annual reports explain the business model and key risks.')
];

module.exports = {unit: 20, tier: 'compact', status: 'complete', title: 'How Businesses Make Money', lessons, exam, sources: SRC};
