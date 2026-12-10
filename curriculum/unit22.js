/* Unit 22: Business Models and Competitive Advantages (compact tier).
   Introductory treatment; Unit 37 covers economic moats in depth. Concepts are standard business analysis.
   All companies and figures are fictional. Checked 2026-12-10. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'stocks', 'risk');

const lessons = [
{
  title: 'What a Business Model Includes', level: 'Foundational', minutes: 8,
  objectives: ['List the parts of a business model.', 'Describe a value proposition.', 'Explain how the parts fit together.'],
  intro: 'The last unit showed how money flows into and out of a business. A business model is the bigger picture: who the customers are, what problem the company solves for them and how it delivers that solution at a profit.',
  sections: [
    {h: 'The building blocks', blocks: [
      {p: 'A **business model** describes how a company creates, delivers and captures value. Its main parts are the **customers** it serves, the **value proposition** or reason customers choose it, the **channels** it uses to reach them, such as stores, websites or a sales team, the **revenue model** by which it charges, and the **cost structure** needed to deliver. A strong model has parts that reinforce each other: a low-price retailer needs low costs, efficient channels and high volume to make its value proposition work.'},
      {table: {head: ['Part', 'Question it answers'], rows: [['Customers', 'Who pays?'], ['Value proposition', 'Why do they choose this company?'], ['Channels', 'How does it reach them?'], ['Revenue model', 'How does it charge?'], ['Cost structure', 'What does delivery cost?']]}}
    ]},
    {h: 'Value proposition', blocks: [
      {p: 'A **value proposition** is the specific benefit customers get: lower price, higher quality, convenience, speed, reliability or a unique experience. Companies rarely win on all of these at once. A discount airline offers low fares but fewer comforts; a luxury brand offers prestige at a high price. When a company’s value proposition is clear and its costs fit that promise, it has a coherent model. When the parts conflict, such as promising luxury service at discount prices, profits usually suffer.'},
      chk('A discount store promises the lowest prices. Which cost structure fits that promise?', 'Lean, low costs', ['Lavish showrooms', 'Highest wages in retail', 'Premium packaging'], ['Expensive showrooms raise costs that low prices cannot cover.', 'Very high wages would strain low-price margins.', 'Premium packaging adds costs customers are not paying for.'], 'Low prices only work when the company keeps its costs low.')
    ]}
  ],
  terms: [['Business model', 'How a company creates, delivers and captures value.'], ['Value proposition', 'The specific benefit customers get from choosing a company.'], ['Channel', 'The way a company reaches its customers.']],
  recap: ['A business model links customers, value, channels, revenue and costs.', 'The value proposition explains why customers choose the company.', 'Strong models have parts that fit together.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does a value proposition describe?', 'Why customers choose the company', ['The company’s yearly tax rate', 'The letters in the stock’s ticker', 'The size of the CEO’s salary'], 'It is the benefit that makes customers buy.'),
    q('F', 'concept', 'Which is a channel?', 'An online store', ['A tax refund', 'A dividend', 'A stock split'], 'Channels are the ways a company reaches its customers.'),
    c('A', 'A retailer earns $3 profit on $60 of sales. What is its profit margin?', 'margin', [3, 60], 'pct1', [20, 0.5, 57], ok => `Divide profit by sales to get the margin: 3 ÷ 60 = ${ok}.`),
    c('A', 'A luxury brand earns $45 profit on $150 of sales. What is its profit margin?', 'margin', [45, 150], 'pct1', [3.3, 105, 45], ok => `Divide profit by sales to get the margin: 45 ÷ 150 = ${ok}.`),
    q('A', 'scenario', 'A budget hotel adds luxury spas but keeps budget prices. What risk arises?', 'Costs conflict with prices', ['Higher margins', 'Lower costs', 'Fewer guests'], 'Luxury costs do not fit the revenue that budget prices bring in.'),
    q('A', 'scenario', 'A software firm sells mainly through a large sales team. What part of its model is that?', 'Its channel', ['Its value proposition', 'Its tax policy', 'Its dividend'], 'The sales team is how it reaches customers.'),
    q('N', 'reasoning', 'Why do coherent business models tend to earn more?', 'The parts reinforce each other', ['They have no costs to pay at all', 'They avoid all competition forever', 'Their profits are always tax-free'], 'Costs, channels and prices that fit the promise support profits.'),
    q('N', 'reasoning', 'Why do companies rarely win on every value dimension?', 'Each benefit has costs', ['Customers dislike choice', 'Laws forbid it', 'Prices are fixed'], 'Low price and high luxury, for example, pull costs in opposite directions.')
  ]
},
{
  title: 'Common Types of Business Models', level: 'Foundational', minutes: 8,
  objectives: ['Describe common business model types.', 'Compare their typical strengths and weaknesses.', 'Classify companies by model.'],
  intro: 'Thousands of companies trade on stock exchanges, but many fall into a handful of familiar model types. Recognizing the type gives you an instant sense of how the business likely earns money and what risks it faces.',
  sections: [
    {h: 'Familiar types', blocks: [
      {table: {head: ['Type', 'How it works', 'Typical risk'], rows: [['Manufacturer', 'Makes and sells physical goods', 'High capital needs, input costs'], ['Retailer', 'Buys goods and resells them', 'Thin margins, competition'], ['Software or digital service', 'Sells access to code or content', 'Rapid change, competition'], ['Platform or marketplace', 'Connects users and charges fees', 'Must attract both sides'], ['Franchisor', 'Licenses its brand to operators', 'Depends on franchisee quality'], ['Regulated utility', 'Provides power or water under rules', 'Regulators limit returns']]}},
      {p: 'Large companies often run several models at once, such as a retailer that also runs an online marketplace and sells advertising. Breaking a company into its segments helps you see which model drives its profits.'}
    ]},
    {h: 'Why the type matters', blocks: [
      {p: 'Each model type has typical economics. Retailers usually have thin profit margins but high sales relative to their assets. Software firms often have high margins but must keep innovating. Utilities have stable demand but regulators limit what they can charge. Franchisors collect fees without owning most stores, which needs little capital but depends on others running the stores well. Comparing a company with others of the same type is fairer than comparing a retailer with a software firm.'},
      chk('Which model earns fees from independent operators using its brand?', 'Franchisor', ['Utility', 'Manufacturer', 'Retailer'], ['Utilities sell power or water directly under regulation.', 'Manufacturers make and sell goods themselves.', 'Retailers buy and resell goods themselves.'], 'A franchisor licenses its brand and systems to franchisees for fees.')
    ]}
  ],
  terms: [['Franchisor', 'A company that licenses its brand to independent operators.'], ['Regulated utility', 'A provider of essential services whose prices are set under regulation.'], ['Segment', 'A distinct part of a company’s business reported separately.']],
  recap: ['Common models: manufacturer, retailer, software, platform, franchisor, utility.', 'Each type has typical margins and risks.', 'Compare companies with others of the same type.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which model buys goods and resells them?', 'Retailer', ['Franchisor', 'Utility', 'Licensor'], 'Retailers earn the difference between buying and selling prices.'),
    q('F', 'concept', 'Who often limits what a utility can charge?', 'Regulators', ['Customers alone', 'Its competitors', 'Its shareholders'], 'Utility rates are usually set or approved by regulators.'),
    c('A', 'A retailer earns $2 million profit on $80 million sales. What is its margin?', 'margin', [2, 80], 'pct1', [40, 0.025, 25], ok => `Divide profit by sales to get the margin: 2 ÷ 80 = ${ok}.`),
    c('A', 'A software firm earns $24 million profit on $80 million sales. What is its margin?', 'margin', [24, 80], 'pct1', [3.3, 56, 24], ok => `Divide profit by sales to get the margin: 24 ÷ 80 = ${ok}.`),
    q('A', 'scenario', 'A ride app must attract both drivers and riders. What model is it?', 'A platform', ['A utility', 'A manufacturer', 'A franchisor'], 'Platforms connect two groups and must attract both.'),
    q('A', 'scenario', 'A company reports a store segment and an ad segment. Why look at each?', 'To see what drives profit', ['To find its logo', 'To check its ticker', 'To avoid reading'], 'Segments show which business model earns the money.'),
    q('N', 'reasoning', 'Why compare a retailer’s margin with other retailers?', 'Model types differ', ['All firms match', 'Margins never vary', 'Laws set margins'], 'Different model types have very different typical margins.'),
    q('N', 'reasoning', 'Why does a franchisor need little capital?', 'Franchisees own the stores', ['It owns every store', 'It has no brand', 'It pays all costs'], 'Independent operators fund and run most locations.')
  ]
},
{
  title: 'Asset-Light and Asset-Heavy Businesses', level: 'Analytical', minutes: 9,
  objectives: ['Distinguish asset-light from asset-heavy models.', 'Calculate return on assets.', 'Explain how capital needs affect growth.'],
  intro: 'Some companies need factories, fleets or networks worth billions; others grow with little more than software and people. How much capital a business needs shapes how fast it can grow and how much of its profit is left for owners.',
  sections: [
    {h: 'Capital needs', blocks: [
      {p: '**Asset-heavy** businesses, such as railroads, airlines, steelmakers and utilities, need large investments in physical assets that wear out and must be replaced. **Asset-light** businesses, such as software firms, franchisors and many service companies, need relatively little physical capital. Asset-light firms can often grow faster and return more cash to owners, while asset-heavy firms must keep reinvesting just to maintain their operations.'},
      {calc: {title: 'Worked example: return on assets (fictional)', given: ['Company A: profit $40 million, assets $800 million. Company B: profit $40 million, assets $200 million.'], steps: ['A: 40 ÷ 800 = 5%.', 'B: 40 ÷ 200 = 20%.'], result: 'Same profit, but B earns four times as much per dollar of assets.'}}
    ]},
    {h: 'Trade-offs', blocks: [
      {p: '**Return on assets (ROA)** measures profit relative to the assets used to earn it. Asset-light companies often show higher ROA. But heavy assets can also be a barrier: few competitors can afford to build a new railroad network. Asset-light models may face more competition, since rivals can enter easily. Investors look at both how much capital a business needs and how well that capital is protected from competition.'},
      chk('Which business is usually asset-heavy?', 'A railroad', ['A software firm', 'A consulting firm', 'A franchisor'], ['Software needs little physical capital.', 'Consultants mainly need people, not heavy assets.', 'Franchisees own most stores, so franchisors need little capital.'], 'Railroads need track, trains and yards worth enormous sums.')
    ]}
  ],
  terms: [['Asset-heavy', 'Needing large investments in physical assets.'], ['Asset-light', 'Needing relatively little physical capital.'], ['Return on assets', 'Profit divided by total assets.']],
  recap: ['Asset-heavy firms must keep reinvesting.', 'ROA = profit ÷ assets.', 'Heavy assets can also deter competitors.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How is return on assets calculated?', 'Profit divided by assets', ['Assets divided by sales', 'Sales minus assets', 'Profit times assets'], 'ROA shows profit earned per dollar of assets.'),
    q('F', 'concept', 'Which is usually asset-light?', 'A software company', ['An airline', 'A steel mill', 'A utility'], 'Software needs little physical capital to serve more users.'),
    c('A', 'A firm earns $15 million on $300 million of assets. What is its ROA?', 'pctOf', [15, 300], 'pct1', [20, 0.05, 15], ok => `Divide profit by assets: 15 ÷ 300 = ${ok}.`),
    c('A', 'A firm earns $27 million on $90 million of assets. What is its ROA?', 'pctOf', [27, 90], 'pct1', [3.3, 63, 27], ok => `Divide profit by assets: 27 ÷ 90 = ${ok}.`),
    q('A', 'scenario', 'An airline must replace aging planes to keep flying. What does this reflect?', 'Asset-heavy reinvestment', ['Asset-light growth', 'Zero capital needs', 'Franchise fees'], 'Heavy assets wear out and must be replaced.'),
    q('A', 'scenario', 'A new rival can copy an app in months. What weakness does this show?', 'Easy entry for competitors', ['Huge capital barriers', 'Regulated prices', 'Heavy assets'], 'Low capital needs can make it easy for rivals to enter.'),
    q('N', 'reasoning', 'Why can asset-light firms return more cash to owners?', 'They reinvest less', ['They earn no profit', 'They pay more taxes', 'They own more assets'], 'Lower capital needs leave more profit available.'),
    q('N', 'reasoning', 'Why can heavy assets protect a business?', 'Rivals cannot easily build them', ['Heavy assets never wear out', 'Heavy assets are always tax-free', 'Heavy assets raise customer prices'], 'The cost of duplicating heavy assets keeps competitors out.')
  ]
},
{
  title: 'Competition and Industry Structure', level: 'Foundational', minutes: 8,
  objectives: ['Describe how the number of competitors affects profits.', 'Explain price-takers and pricing power.', 'Recognize barriers to entry.'],
  intro: 'A company’s profits depend not only on its own decisions but on its rivals. Industries with many similar competitors tend to have thin profits; industries with few competitors or strong barriers can support higher profits.',
  sections: [
    {h: 'Many rivals or few', blocks: [
      {p: 'In industries where many firms sell nearly identical products, such as basic farm goods or simple manufactured parts, customers buy mainly on price. Each firm is largely a **price-taker**: it must accept the market price. Profits tend to be competed down. In industries with few large competitors, or where products are distinctive, firms may have **pricing power**, the ability to raise prices without losing many customers. Profits can be higher, though regulators watch for anticompetitive behavior.'},
      {table: {head: ['Industry feature', 'Effect on profits'], rows: [['Many similar rivals', 'Usually lower'], ['Few large rivals', 'Can be higher'], ['Identical products', 'Price competition'], ['Distinctive products', 'More pricing power'], ['High barriers to entry', 'Protects profits']]}}
    ]},
    {h: 'Barriers to entry', blocks: [
      {p: '**Barriers to entry** make it hard for new firms to join an industry. They include high start-up costs, government licenses, patents, strong brands, established distribution networks and economies of scale. High barriers can keep profits healthy for existing firms. When barriers fall, for example because technology lowers costs, new rivals arrive and profits often shrink. Investors ask how easily a newcomer could take a company’s customers.'},
      chk('In an industry selling identical products with many rivals, what usually drives buying?', 'Price', ['Brand loyalty', 'Patents', 'Network effects'], ['Identical products give little reason for loyalty.', 'Patents protect unique products, not identical ones.', 'Network effects come from connected users, not identical goods.'], 'When products are the same, customers mostly choose the cheapest.')
    ]}
  ],
  terms: [['Price-taker', 'A firm that must accept the market price.'], ['Pricing power', 'The ability to raise prices without losing many customers.'], ['Barrier to entry', 'Something that makes it hard for new firms to compete.']],
  recap: ['Many similar rivals compete profits down.', 'Distinctive products and few rivals support pricing power.', 'Barriers to entry protect profits.'],
  sources: [SRC.finraStatements, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a price-taker?', 'A firm accepting market price', ['A firm that sets every price it likes', 'A government tax authority', 'A stock exchange that lists firms'], 'Price-takers cannot charge more than the going rate.'),
    q('F', 'concept', 'Which is a barrier to entry?', 'A government license', ['A falling price', 'A new competitor', 'A customer review'], 'Licenses can limit who may operate in an industry.'),
    c('A', 'A firm raises prices 5% and loses 2% of units. By how much does revenue change?', 'pctChange', [1, 1.029], 'pct1', [3, 7, -2], ok => `New revenue is 1.05 × 0.98 = 1.029 of the old, a change of ${ok}.`),
    c('A', 'Profit margins in an industry fall from 12% to 7%. How many points did they fall?', 'diff', [12, 7], 'num1', [19, 1.7, 41.7], ok => `Subtract the new margin from the old: 12 − 7 = ${ok} points.`),
    q('A', 'scenario', 'New technology cuts the cost of starting a rival firm. What often happens?', 'Profits shrink', ['Profits soar', 'Prices rise', 'Rivals leave'], 'Lower barriers invite competitors who compete profits down.'),
    q('A', 'scenario', 'A drug maker holds a patent on a popular medicine. What does it have?', 'A barrier to entry', ['No protection', 'A price-taker role', 'A commodity product'], 'Patents legally block rivals from copying for a time.'),
    q('N', 'reasoning', 'Why do identical products lead to thin profits?', 'Customers buy on price', ['Customers pay extra', 'Costs vanish', 'Laws fix margins'], 'Rivals undercut each other until profits are small.'),
    q('N', 'reasoning', 'Why do regulators watch industries with few rivals?', 'To prevent abuse of power', ['To raise prices', 'To ban profits', 'To add rivals by force'], 'Concentrated industries can harm customers through anticompetitive behavior.')
  ]
},
{
  title: 'Cost Advantages', level: 'Analytical', minutes: 9,
  objectives: ['Explain how a cost advantage works.', 'Calculate margin differences from lower costs.', 'Identify sources of cost advantage.'],
  intro: 'If two companies sell the same product at the same price, the one with lower costs earns more. A durable cost advantage lets a company outlast rivals in price wars and still profit when others struggle.',
  sections: [
    {h: 'Sources of lower costs', blocks: [
      {p: 'A **cost advantage** means producing at lower cost than rivals. Sources include **scale**, which spreads fixed costs over more units and wins better supplier terms; superior **processes** or technology; favorable **locations**, such as being near raw materials or customers; and unique access to cheap inputs. A low-cost producer can either charge the same price and earn higher margins, or charge less and win more customers while still profiting.'},
      {calc: {title: 'Worked example: same price, different costs (fictional)', given: ['Both firms sell a part for $20. Firm A’s cost is $14; Firm B’s is $17.'], steps: ['A’s margin: (20 − 14) ÷ 20 = 30%.', 'B’s margin: (20 − 17) ÷ 20 = 15%.'], result: 'A earns twice B’s margin and could cut its price to $18 and still out-earn B.'}}
    ]},
    {h: 'Durability', blocks: [
      {p: 'Cost advantages last only if rivals cannot copy them. Scale is hard to match; a clever process might be copied within a few years. In downturns, low-cost producers often survive while high-cost rivals shrink or close, which can strengthen the leader. Investors ask whether a company’s cost edge comes from something lasting or from a temporary factor like cheap inputs that could rise.'},
      chk('A price war cuts prices 15%. Which firm is more likely to stay profitable?', 'The lowest-cost producer', ['The highest-cost producer', 'The newest firm', 'The smallest firm'], ['High costs leave no room when prices fall.', 'A new firm has no proven cost edge.', 'Small firms often lack scale and have higher costs.'], 'Low costs leave margin to absorb price cuts.')
    ]}
  ],
  terms: [['Cost advantage', 'Producing at lower cost than competitors.'], ['Low-cost producer', 'The firm with the lowest costs in its industry.'], ['Price war', 'Rivals repeatedly cutting prices to win customers.']],
  recap: ['Lower costs mean higher margins at the same price.', 'Scale, process, location and inputs create cost edges.', 'Lasting edges are hard for rivals to copy.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which is a source of cost advantage?', 'Large scale', ['Higher wages', 'Smaller output', 'More debt'], 'Scale spreads fixed costs and wins better supplier terms.'),
    q('F', 'concept', 'What can a low-cost producer do in a price war?', 'Stay profitable longer', ['Raise prices freely', 'Ignore competitors', 'Stop selling'], 'Lower costs leave room to absorb lower prices.'),
    c('A', 'A product sells for $50 and costs $35 to make. What is the margin?', 'margin', [15, 50], 'pct1', [70, 15, 42.9], ok => `Divide the $15 profit by the $50 price: 15 ÷ 50 = ${ok}.`),
    c('A', 'A rival makes the same $50 product for $42. What is its margin?', 'margin', [8, 50], 'pct1', [84, 8, 19], ok => `Divide the $8 profit by the $50 price: 8 ÷ 50 = ${ok}.`),
    c('A', 'Costs fall from $14 to $12.60 per unit. What is the percent change?', 'pctChange', [14, 12.6], 'pct1', [-1.4, 10, -14], ok => `Divide the change by the start: (12.60 − 14) ÷ 14 = ${ok}.`),
    q('A', 'scenario', 'A firm’s cost edge comes from a cheap supply contract ending next year. How durable is it?', 'Temporary', ['Permanent', 'Guaranteed', 'Growing'], 'An edge tied to an expiring contract may vanish.'),
    q('N', 'reasoning', 'Why can downturns strengthen low-cost leaders?', 'Weaker rivals shrink or exit', ['Leaders pay no costs', 'Prices always rise', 'Demand doubles'], 'High-cost competitors struggle, leaving more share for the leader.'),
    q('N', 'reasoning', 'Why is scale harder to copy than a process?', 'It takes years and capital', ['It is illegal to copy', 'It is patented', 'It is free'], 'Reaching large scale requires time, money and customers.')
  ]
},
{
  title: 'Differentiation and Brands', level: 'Analytical', minutes: 8,
  objectives: ['Explain differentiation as a competitive advantage.', 'Describe how brands support pricing power.', 'Calculate the value of a price premium.'],
  intro: 'Some companies win not by being cheapest but by being different. When customers believe a product is better or special, they pay more for it, and that premium can turn into lasting profits.',
  sections: [
    {h: 'Being different', blocks: [
      {p: '**Differentiation** means offering something customers see as distinct: better quality, unique features, superior service, design or a trusted **brand**. Differentiated products face less direct price competition, because customers are not comparing identical items. A strong brand can signal quality, reduce customers’ search effort and create loyalty, which supports a **price premium** over generic alternatives.'},
      {calc: {title: 'Worked example: a brand premium (fictional)', given: ['A branded item sells for $6 and costs $2.50. A generic sells for $4 and costs $2.20. Each sells 1 million units.'], steps: ['Branded profit: (6 − 2.50) × 1,000,000 = $3,500,000.', 'Generic profit: (4 − 2.20) × 1,000,000 = $1,800,000.'], result: 'The brand’s premium nearly doubles profit on the same volume.'}}
    ]},
    {h: 'Keeping it', blocks: [
      {p: 'Differentiation costs money to maintain: advertising, research, design and quality control. It can fade if rivals copy features, if quality slips or if customers’ tastes change. Investors look for signs that a premium is holding: stable or rising prices, steady margins and loyal repeat customers. A brand that must be heavily discounted to sell may be losing its advantage.'},
      chk('A famous brand must offer deep discounts every month to keep sales. What might this signal?', 'A weakening advantage', ['Rising pricing power', 'No competition', 'Higher margins'], ['Pricing power would let it hold prices, not cut them.', 'Discounting suggests strong competition.', 'Deep discounts usually lower margins.'], 'Needing discounts suggests customers no longer pay the premium.')
    ]}
  ],
  terms: [['Differentiation', 'Offering something customers see as distinct.'], ['Brand', 'A name and reputation customers associate with a product.'], ['Price premium', 'The extra price customers pay over alternatives.']],
  recap: ['Differentiation reduces direct price competition.', 'Brands support price premiums and loyalty.', 'Advantages fade if quality slips or rivals copy.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What lets a differentiated product avoid price wars?', 'Customers see it as distinct', ['It costs nothing to make', 'Laws set its price', 'It has no rivals ever'], 'When products are not identical, price is not the only factor.'),
    q('F', 'concept', 'What can a strong brand support?', 'A price premium', ['Lower quality', 'Higher taxes', 'Fewer customers'], 'Trusted brands can charge more than generic products.'),
    c('A', 'A branded drink sells for $3.20 and a generic for $2.00. What is the premium percent?', 'pctChange', [2, 3.2], 'pct1', [1.2, 37.5, 160], ok => `Divide the $1.20 premium by $2.00: 1.20 ÷ 2.00 = ${ok}.`),
    c('A', 'A brand earns $3.50 per unit on 400,000 units. What is total profit?', 'product', [3.5, 400000], 'usd', [400350, 114286, 140000], ok => `Multiply profit per unit by units: 3.50 × 400,000 = ${ok}.`),
    q('A', 'scenario', 'A rival copies a phone maker’s key feature. What may happen to its premium?', 'It may shrink', ['It must grow', 'It is guaranteed', 'It becomes a tax'], 'Copied features reduce what makes the product special.'),
    q('A', 'scenario', 'A clothing brand holds prices steady for years and keeps loyal buyers. What does this suggest?', 'A durable premium', ['A failing brand', 'No pricing power', 'Rising costs only'], 'Holding prices with loyal customers shows lasting differentiation.'),
    q('N', 'reasoning', 'Why does differentiation require ongoing spending?', 'Brands and quality must be maintained', ['Brands last forever once they are built', 'Product quality never slips by itself', 'Customers’ tastes never change over time'], 'Advertising, research and quality control keep the edge alive.'),
    q('N', 'reasoning', 'Why do brands reduce customers’ search effort?', 'They signal known quality', ['They lower prices', 'They hide products', 'They require research'], 'A trusted name tells customers what to expect.')
  ]
},
{
  title: 'Network Effects and Switching Costs', level: 'Analytical', minutes: 8,
  objectives: ['Define network effects.', 'Define switching costs.', 'Explain how each protects a business.'],
  intro: 'Some products become more valuable as more people use them. Others are hard to leave once you start. Both features can keep customers loyal and make it very difficult for rivals to compete.',
  sections: [
    {h: 'Network effects', blocks: [
      {p: 'A **network effect** exists when a product becomes more valuable as more people use it. A payment network is more useful when more stores accept it and more shoppers carry it; a marketplace attracts more buyers when it has more sellers, and vice versa. Once a network is large, a newcomer struggles to attract users, because its smaller network offers less value. Network effects can make leaders very hard to dislodge, though they can also reverse if users begin leaving.'},
      {table: {head: ['Advantage', 'How it protects', 'How it can weaken'], rows: [['Network effects', 'Bigger networks are more useful', 'Users leave and value falls'], ['Switching costs', 'Leaving is costly or disruptive', 'Easier data transfer, rules'], ['Brand', 'Trust supports premiums', 'Quality slips, tastes change']]}}
    ]},
    {h: 'Switching costs', blocks: [
      {p: '**Switching costs** are the money, time, effort or risk of changing to a competitor. A business that runs on a particular accounting system would need to move data, retrain staff and risk errors to change. High switching costs let companies keep customers and raise prices modestly without losing many. They can weaken if new tools make switching easy or if rules require that data be portable.'},
      chk('A company’s staff spent years learning its software and storing data in it. What protects the software vendor?', 'Switching costs', ['Low prices', 'Patents only', 'Government rules'], ['The protection is not about price.', 'Patents may exist, but the lock-in comes from effort and risk to switch.', 'No rule requires the company to stay.'], 'Retraining and moving data make leaving costly and risky.')
    ]}
  ],
  terms: [['Network effect', 'A product gaining value as more people use it.'], ['Switching cost', 'The cost or effort of changing to a competitor.'], ['Lock-in', 'Customers staying because leaving is costly.']],
  recap: ['Network effects make big networks more valuable.', 'Switching costs keep customers from leaving.', 'Both can weaken as technology and rules change.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is a network effect?', 'Value rising with users', ['Costs rising with users', 'Taxes rising with size', 'Prices falling with time'], 'More users make the product more useful to each user.'),
    q('F', 'concept', 'Which is a switching cost?', 'Retraining staff', ['A lower price', 'A free trial', 'A discount'], 'Retraining takes time and money, discouraging a switch.'),
    c('A', 'Switching software costs $40,000 to save $8,000 a year. How many years to break even?', 'ratio', [40000, 8000], 'num1', [0.2, 32, 48], ok => `Divide the switching cost by yearly savings: 40,000 ÷ 8,000 = ${ok} years.`),
    c('A', 'A marketplace grows from 2 million to 3.2 million users. What is the growth?', 'pctChange', [2, 3.2], 'pct1', [1.2, 37.5, 160], ok => `Divide the 1.2 million rise by 2 million: 1.2 ÷ 2 = ${ok}.`),
    q('A', 'scenario', 'A new payment app has few stores accepting it. What challenge does it face?', 'A small network', ['Too many users', 'High switching costs', 'Excess pricing power'], 'Fewer stores and users make it less useful than the leader.'),
    q('A', 'scenario', 'A new rule lets customers move their data to rivals easily. What weakens?', 'Switching costs', ['Network size', 'Brand history', 'Patents'], 'Easier data transfer lowers the cost of leaving.'),
    q('N', 'reasoning', 'Why can network effects reverse?', 'Departing users reduce value', ['Networks never shrink', 'Users are locked forever', 'Value rises as users leave'], 'As users leave, the network becomes less useful, prompting more to leave.'),
    q('N', 'reasoning', 'Why can high switching costs support modest price rises?', 'Leaving costs more than paying', ['Customers like higher prices', 'Laws allow any price', 'Rivals charge more'], 'If switching is costly, many customers accept small increases.')
  ]
},
{
  title: 'Customers and Suppliers', level: 'Analytical', minutes: 8,
  objectives: ['Assess customer concentration risk.', 'Assess supplier power.', 'Calculate concentration shares.'],
  intro: 'A company that depends on one huge customer or one critical supplier carries risks that do not show up in a single year’s profit. Looking at who a company sells to and buys from reveals hidden vulnerabilities.',
  sections: [
    {h: 'Customer concentration', blocks: [
      {p: 'If a large share of revenue comes from a few customers, the company has **customer concentration**. Those customers can demand lower prices, and losing one could cut revenue sharply. Public companies often disclose customers that account for a large share of revenue. A supplier whose biggest customer is 40% of sales faces very different risks than one with thousands of small customers.'},
      {calc: {title: 'Worked example: losing a big customer (fictional)', given: ['Revenue: $250 million. The largest customer buys $90 million.'], steps: ['Share: 90 ÷ 250 = 36%.', 'Revenue without that customer: 250 − 90 = $160 million.'], result: 'Losing one customer would cut revenue by more than a third.'}}
    ]},
    {h: 'Supplier power', blocks: [
      {p: '**Supplier power** is the ability of suppliers to raise prices or limit supply. It is high when there are few suppliers of a critical input and few substitutes. A company relying on one supplier for a key component may face price increases or shortages that disrupt production. Diversified supply, long-term contracts or owning key inputs can reduce this risk. Investors read risk-factor sections in annual reports for these dependencies.'},
      chk('A device maker buys a key chip from a single supplier with no alternatives. What risk is this?', 'Supplier power', ['Customer churn', 'Network effects', 'Brand premium'], ['Churn concerns customers leaving, not supply.', 'Network effects relate to users, not suppliers.', 'Brand premium is a strength, not a supply risk.'], 'A sole supplier of a critical part can raise prices or limit supply.')
    ]}
  ],
  terms: [['Customer concentration', 'Reliance on a few customers for much of revenue.'], ['Supplier power', 'Suppliers’ ability to raise prices or limit supply.'], ['Risk factors', 'Section of reports describing major risks.']],
  recap: ['Big customers can demand lower prices or leave.', 'Few suppliers of key inputs means supplier power.', 'Annual reports disclose these dependencies.'],
  sources: [SRC.finStatements, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is customer concentration?', 'Relying on few customers', ['Having many small customers', 'Selling one product', 'Paying high taxes'], 'Much of revenue coming from a few buyers is concentration.'),
    q('F', 'concept', 'When is supplier power high?', 'Few suppliers, no substitutes', ['Many suppliers', 'Cheap inputs everywhere', 'Many substitutes'], 'Scarce, critical inputs give suppliers leverage.'),
    c('A', 'A firm’s top customer buys $45 million of $150 million revenue. What share is that?', 'pctOf', [45, 150], 'pct1', [3.3, 70, 45], ok => `Divide the customer’s purchases by revenue: 45 ÷ 150 = ${ok}.`),
    c('A', 'Revenue is $150 million and a $45 million customer leaves. What revenue remains?', 'diff', [150, 45], 'num1', [195, 45, 3.3], ok => `Subtract the lost sales: 150 − 45 = ${ok} million.`),
    q('A', 'scenario', 'A supplier gets 50% of its sales from one retailer. What can the retailer do?', 'Demand lower prices', ['Pay higher prices', 'Ignore the supplier', 'Buy nothing ever'], 'A dominant customer has leverage to negotiate.'),
    q('A', 'scenario', 'A carmaker signs long contracts with several chip suppliers. What does this reduce?', 'Supplier power', ['Customer loyalty', 'Brand value', 'Revenue'], 'Diversified, contracted supply limits any one supplier’s leverage.'),
    q('N', 'reasoning', 'Why might one year’s profit hide concentration risk?', 'The big customer may leave later', ['A year’s profit reveals every risk', 'Big customers never leave suppliers', 'Concentration risk is fixed and known'], 'A single loss could change results sharply in a future year.'),
    q('N', 'reasoning', 'Why read the risk factors in annual reports?', 'They disclose dependencies', ['They set prices', 'They list dividends', 'They show tickers'], 'Companies describe major customer and supplier risks there.')
  ]
},
{
  title: 'Disruption and Durability', level: 'Analytical', minutes: 8,
  objectives: ['Explain how disruption threatens advantages.', 'Recognize signs of a fading advantage.', 'Assess how durable an advantage is.'],
  intro: 'Even powerful companies can be overtaken. New technology, changing habits or a cheaper approach can erode advantages that once seemed permanent. Judging how long an advantage will last is central to valuing a business.',
  sections: [
    {h: 'How advantages erode', blocks: [
      {p: '**Disruption** happens when a new approach makes an established business model less valuable, often starting with a cheaper or simpler product that incumbents ignore. Digital photography hurt film; streaming changed how people rent and buy video. Advantages also erode more slowly through copying, shifting tastes, regulation or complacency. High profits attract competitors, so any advantage faces constant pressure.'},
      {table: {head: ['Warning sign', 'What it may indicate'], rows: [['Falling prices or margins', 'Competition is rising'], ['Shrinking market share', 'Customers are switching'], ['Rising customer churn', 'The product is less essential'], ['Heavy discounting', 'The premium is fading'], ['New rivals growing fast', 'A new model is gaining']]}}
    ]},
    {h: 'Judging durability', blocks: [
      {p: 'A durable advantage usually rests on something hard to copy: scale, network effects, switching costs, patents, licenses or a deeply trusted brand. Companies that keep investing, listen to customers and adapt can extend their advantages. Investors should ask what could make a company’s customers leave, and how long it would take a well-funded rival to compete. No advantage lasts forever, so prices paid for shares should reflect realistic durability.'},
      {calc: {title: 'Worked example: margin erosion (fictional)', given: ['A firm’s margin falls from 18% to 14% to 11% over three years on $400 million of yearly revenue.'], steps: ['Profit at 18%: 0.18 × 400 = $72 million.', 'Profit at 11%: 0.11 × 400 = $44 million.'], result: 'Falling margins cut profit by $28 million even though revenue held steady.'}},
      chk('A firm’s market share falls three years in a row as a cheaper rival grows. What should an investor suspect?', 'Its advantage is eroding', ['Its advantage is growing', 'Nothing has changed', 'It is a monopoly'], ['Losing share is not a sign of a growing edge.', 'Three years of decline is a real change.', 'A monopoly would not keep losing share to a rival.'], 'Steady share losses to a rival suggest customers find a better alternative.')
    ]}
  ],
  terms: [['Disruption', 'A new approach that undermines an established business model.'], ['Market share', 'A company’s share of total industry sales.'], ['Durability', 'How long an advantage is likely to last.']],
  recap: ['Disruption and copying erode advantages.', 'Watch margins, share, churn and discounting.', 'Durable edges are hard to copy and actively maintained.'],
  sources: [SRC.risk, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is market share?', 'A firm’s share of industry sales', ['The company’s current stock price', 'The company’s yearly tax rate', 'The company’s dividend yield'], 'Market share shows how much of total sales a company captures.'),
    q('F', 'concept', 'Which is a warning sign of a fading advantage?', 'Shrinking margins', ['Rising prices', 'Growing share', 'Falling churn'], 'Thinning margins often signal more competition.'),
    c('A', 'A firm’s share falls from 32% to 24%. What is the percent change?', 'pctChange', [32, 24], 'pct1', [-8, 33.3, -75], ok => `Divide the change by the start: (24 − 32) ÷ 32 = ${ok}.`),
    c('A', 'Revenue is $600 million and margin falls from 15% to 10%. How much profit is lost?', 'share', [600, 5], 'num1', [5, 150, 90], ok => `The margin fell 5 points: 5% × 600 = ${ok} million.`),
    q('A', 'scenario', 'A taxi firm loses riders to an app-based rival. What is this an example of?', 'Disruption', ['Pricing power', 'Network lock-in', 'Supplier power'], 'A new model is pulling customers from an established one.'),
    q('A', 'scenario', 'A leader keeps investing in research and adapting products. What does this do?', 'Extends its advantage', ['Ends its advantage', 'Raises churn', 'Lowers quality'], 'Continuous improvement helps defend against rivals.'),
    q('N', 'reasoning', 'Why do high profits attract competition?', 'Rivals want a share', ['Profits are illegal', 'Rivals avoid profits', 'Taxes repel rivals'], 'Attractive profits draw new entrants seeking the same returns.'),
    q('N', 'reasoning', 'Why should share prices reflect realistic durability?', 'No advantage lasts forever', ['Advantages are permanent', 'Prices never change', 'Profits are fixed'], 'Paying for permanent profits risks overpaying when advantages fade.')
  ]
},
{
  title: 'Evaluating a Business Model', level: 'Analytical', minutes: 9,
  objectives: ['Apply a checklist to a business model.', 'Weigh strengths against risks.', 'Write a short business-model summary.'],
  intro: 'This lesson combines the unit into a practical checklist. With it, you can summarize any company’s model and its competitive position in a few sentences, which is the first step before looking at its financial statements.',
  sections: [
    {h: 'A checklist', blocks: [
      {list: ['**Model**: who pays, for what, through which channel?', '**Capital**: asset-heavy or asset-light?', '**Industry**: many rivals or few, and how high are barriers?', '**Advantage**: cost, differentiation, network effects or switching costs?', '**Dependencies**: big customers or critical suppliers?', '**Durability**: what could disrupt it, and how soon?']},
      {p: 'Write one or two sentences for each point. If an answer is “I don’t know,” that is a research task, not a reason to guess. The summary should explain why the company can keep earning good profits, and what would make that stop.'}
    ]},
    {h: 'A worked summary', blocks: [
      {p: 'Consider a fictional company, ParcelPoint, which runs lockers where online shoppers pick up packages. Retailers pay a fee per parcel, so revenue is transaction-based. The lockers are moderately asset-heavy. ParcelPoint has a network effect: more locker locations attract more retailers, and more retailers justify more locations. Its biggest retailer provides 30% of revenue, a clear concentration risk. A disruptor could be home-delivery drones or retailers building their own lockers.'},
      {calc: {title: 'Worked example: ParcelPoint’s numbers (fictional)', given: ['Parcels: 50 million a year at a $1.20 fee. Largest retailer: 15 million parcels.'], steps: ['Revenue: 50,000,000 × 1.20 = $60 million.', 'Largest retailer’s share: 15 ÷ 50 = 30%.'], result: 'A strong network, but one customer drives nearly a third of revenue.'}},
      chk('Which part of the checklist flags ParcelPoint’s 30% customer?', 'Dependencies', ['Capital', 'Model', 'Industry'], ['Capital concerns how much physical investment is needed.', 'Model concerns who pays and how, not concentration.', 'Industry concerns rivals and barriers, not one customer.'], 'Reliance on one large customer is a dependency risk.')
    ]}
  ],
  terms: [['Business-model summary', 'A short description of how a company earns and protects profits.'], ['Competitive position', 'How a company stands relative to rivals.'], ['Research task', 'An open question to answer before investing.']],
  recap: ['Use the six-point checklist.', 'Explain why profits can last and what could stop them.', 'Unknown answers are research tasks.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What should a business-model summary explain?', 'Why profits can last', ['The CEO’s hobbies', 'The office address', 'The ticker’s origin'], 'It explains how the company earns and protects profits.'),
    q('F', 'concept', 'What should you do when you cannot answer a checklist item?', 'Research it', ['Guess', 'Skip it forever', 'Buy anyway'], 'Unknown answers are tasks to investigate before investing.'),
    c('A', 'A firm handles 30 million parcels at a $1.50 fee. What is its revenue?', 'product', [30000000, 1.5], 'usd', [31500000, 20000000, 4500000], ok => `Multiply parcels by the fee: 30 million × 1.50 = ${ok}.`),
    c('A', 'A firm’s largest customer is 12 million of 48 million parcels. What share is that?', 'pctOf', [12, 48], 'pct1', [400, 36, 12], ok => `Divide the customer’s parcels by the total: 12 ÷ 48 = ${ok}.`),
    q('A', 'scenario', 'Retailers start building their own pickup lockers. Which checklist point does this affect?', 'Durability', ['Capital', 'Channels', 'Taxes'], 'A competing approach threatens how long the advantage lasts.'),
    q('A', 'scenario', 'A company has many rivals and no clear edge. What does the checklist suggest?', 'Profits may stay thin', ['Profits will soar', 'No risk exists', 'Prices will rise'], 'Without an advantage, competition tends to limit profits.'),
    q('N', 'reasoning', 'Why summarize the model before reading financial statements?', 'It gives the numbers context', ['Statements are useless', 'It avoids all risk', 'It sets the price'], 'Knowing the model explains what the numbers should show.'),
    q('N', 'reasoning', 'Why include what could stop profits?', 'Risks matter as much as strengths', ['Company profits never stop growing', 'Listing risks is illegal for investors', 'Writing risks down raises returns'], 'A balanced view guards against overpaying for fragile profits.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which part of a business model asks how a company reaches customers?', 'Channels', ['Cost structure', 'Revenue model', 'Value proposition'], 'Channels are the routes, such as stores or websites, to customers.'),
  xc(1, 'A', 'A shop earns $9 profit on $120 of sales. What is its profit margin?', 'margin', [9, 120], 'pct1', [13.3, 9, 111], ok => `Divide profit by sales to get the margin: 9 ÷ 120 = ${ok}.`),
  x(2, 'A', 'scenario', 'A burger chain licenses its brand to local owners for fees. What model is it using?', 'Franchising', ['Utility service', 'Manufacturing', 'Licensing software'], 'The franchisor earns fees while franchisees run the stores.'),
  x(2, 'N', 'reasoning', 'Why are retail margins usually compared only with other retailers?', 'Model types have different norms', ['All margins are equal', 'Retailers have no costs', 'Margins are set by law'], 'Each model type has typical margins, so cross-type comparisons mislead.'),
  xc(3, 'A', 'A firm earns $36 million on $240 million of assets. What is its ROA?', 'pctOf', [36, 240], 'pct1', [6.7, 66.7, 36], ok => `Divide profit by assets: 36 ÷ 240 = ${ok}.`),
  x(3, 'F', 'concept', 'Which is asset-heavy?', 'A steel mill', ['A franchisor', 'An app maker', 'A consultancy'], 'Steel mills require large, costly physical plants.'),
  x(4, 'F', 'concept', 'What usually happens to profits when many firms sell identical goods?', 'They are competed down', ['They soar', 'They are fixed', 'They double'], 'Price competition among identical products squeezes profits.'),
  x(4, 'N', 'reasoning', 'Why do high barriers to entry protect profits?', 'Newcomers struggle to compete', ['They raise taxes on all newcomers', 'They ban customers from switching', 'They fix every firm’s costs'], 'Barriers keep new rivals from taking customers.'),
  xc(5, 'A', 'A part sells for $30; Firm A’s cost is $21. What is A’s margin?', 'margin', [9, 30], 'pct1', [70, 9, 42.9], ok => `Divide the $9 profit by the $30 price: 9 ÷ 30 = ${ok}.`),
  x(5, 'A', 'scenario', 'A low-cost firm cuts prices and still profits while rivals lose money. What advantage is shown?', 'Cost advantage', ['Network effect', 'Switching cost', 'Customer concentration'], 'Lower costs let it profit at prices rivals cannot match.'),
  xc(6, 'A', 'A brand sells for $9 and a generic for $6. What is the premium percent?', 'pctChange', [6, 9], 'pct1', [3, 33.3, 150], ok => `Divide the $3 premium by $6: 3 ÷ 6 = ${ok}.`),
  x(6, 'F', 'concept', 'What weakens a brand premium?', 'Falling quality', ['Loyal customers', 'Steady prices', 'Trusted reputation'], 'If quality slips, customers stop paying extra.'),
  x(7, 'F', 'concept', 'Which business shows a network effect?', 'A payment network', ['A corner bakery', 'A steel mill', 'A gold mine'], 'More stores and shoppers make a payment network more useful.'),
  xc(7, 'A', 'Switching costs $60,000 to save $15,000 a year. How many years to break even?', 'ratio', [60000, 15000], 'num1', [0.3, 45, 75], ok => `Divide the switching cost by yearly savings: 60,000 ÷ 15,000 = ${ok} years.`),
  xc(8, 'A', 'A firm’s top customer buys $70 million of $200 million revenue. What share is that?', 'pctOf', [70, 200], 'pct1', [2.9, 130, 70], ok => `Divide the customer’s purchases by revenue: 70 ÷ 200 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why does a sole supplier create risk?', 'It can raise prices or cut supply', ['It must lower its prices each year', 'A sole supplier has no leverage', 'A sole supplier guarantees supply'], 'With no alternatives, the supplier holds power over the company.'),
  x(9, 'A', 'scenario', 'An established firm ignores a cheaper new product that later takes its customers. What happened?', 'Disruption', ['Pricing power', 'Economies of scale', 'Switching costs'], 'A simpler, cheaper approach undermined the incumbent.'),
  x(9, 'F', 'concept', 'Which signals a fading advantage?', 'Shrinking market share', ['Rising margins', 'Falling churn', 'Steady premiums'], 'Losing share means customers are moving to rivals.'),
  x(10, 'N', 'reasoning', 'Why treat unknown checklist answers as research tasks?', 'Guessing hides real risks', ['Answers are optional', 'All firms are alike', 'Research is illegal'], 'Investing without answers risks missing what could go wrong.'),
  x(10, 'A', 'scenario', 'A company has strong network effects but one customer is 40% of revenue. How should Ivy summarize it?', 'Strong edge, concentration risk', ['A business with no risks at all', 'A company with no advantage', 'A regulated utility business'], 'A good summary weighs the advantage against the dependency.')
];

module.exports = {unit: 21, tier: 'compact', status: 'complete', title: 'Business Models and Competitive Advantages', lessons, exam, sources: SRC};
