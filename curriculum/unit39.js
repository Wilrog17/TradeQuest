/* Unit 39: Industry and Sector Analysis (compact tier, plain-language standard).
   Builds on Unit 21 (business models) and Unit 38 (moats): the same questions, asked about a whole industry.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - The 10-K describes the business, its competition, regulation and risk factors (Investor.gov, How to Read a 10-K).
   - Revenue, margins and assets come from the financial statements (SEC, Beginners' Guide to Financial Statements).
   - Sector funds hold companies from one part of the economy and are less diversified (Investor.gov, ETFs).
   Industry life cycles, cyclical and defensive industries, and the five competitive forces are standard analytical
   frameworks described in general terms. No official sector counts or classification names are given, since no
   verified source for them is in the library. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('read10k', 'finStatements', 'stocks', 'etf');

const lessons = [
{
  title: 'Sectors and Industries', level: 'Foundational', minutes: 6,
  objectives: ['Tell a sector from an industry.', 'Explain why companies are grouped.', 'Use groups to find fair comparisons.'],
  intro: 'A company never competes alone. It sits inside an industry, and that industry sits inside a wider part of the economy. Knowing the group tells you which rivals to compare it with and which outside forces affect it.',
  sections: [
    {h: 'Two levels of grouping', blocks: [
      {p: 'A **sector** is a broad slice of the economy, such as health care, energy or technology. An **industry** is a narrower group of companies that sell similar products to similar customers, such as hospitals, oil refiners or video-game makers. One sector holds many industries.'},
      {p: 'Common classification systems sort listed companies into about a dozen sectors and many more industries. A company is usually placed by where most of its revenue comes from, so a firm with several businesses is filed under its biggest one.'},
      {table: {head: ['Fictional company', 'What it sells', 'Industry', 'Sector'], rows: [['Larkin Air', 'Passenger flights', 'Airlines', 'Industrials'], ['Pellan Foods', 'Packaged snacks', 'Packaged foods', 'Consumer staples'], ['Quorra Chips', 'Computer chips', 'Semiconductors', 'Technology']]}}
    ]},
    {h: 'Why grouping matters', blocks: [
      {p: 'Companies in the same industry face the same customers, costs and rules, so their numbers can be compared fairly. A 5% profit margin is poor for software but normal for a grocery chain. Without the industry, a number has no context.'},
      {p: 'Groups also share risks. When fuel prices jump, most airlines suffer together. Investors who buy several firms from one industry may be less diversified than they think, which is why sector funds are described as narrower than broad market funds.'},
      chk('Which pair is the best like-for-like comparison?', 'Two airlines', ['An airline and a bank', 'A bank and a snack maker', 'A chip maker and a hospital'], ['An airline and a bank face very different costs and rules.', 'Banks and food makers earn money in completely different ways.', 'These firms share neither customers nor costs.'], 'Firms in the same industry share customers, costs and rules, so their numbers can be compared fairly.')
    ]}
  ],
  terms: [['Sector', 'A broad part of the economy, such as energy or health care.'], ['Industry', 'A narrower group of firms selling similar things to similar customers.'], ['Peer', 'A company in the same industry, used for comparison.']],
  recap: ['A sector holds many industries.', 'Compare a company with peers in its own industry.', 'Firms in one industry often share the same risks.'],
  sources: [SRC.read10k, SRC.etf],
  quiz: [
    q('F', 'concept', 'What is an industry?', 'Firms selling similar things to similar buyers', ['Every company listed on the same stock exchange', 'All firms of a similar size or age', 'Companies that share the same owners'], 'An industry groups companies with similar products and customers.'),
    q('F', 'concept', 'How does a sector differ from an industry?', 'A sector is broader', ['A sector is narrower', 'They mean exactly the same', 'A sector is one company'], 'A sector is a wide slice of the economy holding many industries.'),
    q('A', 'scenario', 'A firm earns 70% of revenue from software and 30% from hardware. Where is it usually filed?', 'Software', ['Hardware', 'Both, split 70/30', 'Neither'], 'Companies are usually placed by their largest source of revenue.'),
    c('A', 'A firm earns $350M of its $500M revenue from software. What share is software?', 'pctOf', [350, 500], 'pct1', [30, 143, 35], ok => `Divide software sales by total revenue: 350 ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'A grocery chain has a 3% profit margin. How should you judge it?', 'Against other grocery chains', ['Against fast-growing software firms', 'Against the stock market', 'Against last year’s weather'], 'Margins only mean something next to peers in the same industry.'),
    q('A', 'scenario', 'You own four oil producers. What risk do you face?', 'They may fall together', ['No risk, since there are four', 'Only currency risk', 'Only interest rate risk'], 'Firms in one industry share risks like the oil price.'),
    q('N', 'reasoning', 'Why can a sector fund be riskier than a broad index fund?', 'It holds one part of the economy', ['It holds more companies than an index fund', 'It is guaranteed by the issuer', 'It cannot be sold quickly'], 'Concentrating in one sector means its shared risks hit the whole fund.'),
    q('N', 'reasoning', 'Why can’t you judge a 5% margin on its own?', 'Normal margins differ by industry', ['Margins are never reported in company filings', 'All firms earn 5%', 'Margins measure debt only'], 'A figure needs the industry’s normal range for context.')
  ]
},
{
  title: 'The Industry Life Cycle', level: 'Foundational', minutes: 6,
  objectives: ['Name the stages of an industry’s life.', 'Link each stage to growth and profits.', 'Place a fictional industry in its stage.'],
  intro: 'Industries are born, grow up, settle down and sometimes fade. Where an industry sits in that cycle shapes how fast its companies can grow and how hard they must fight for each customer.',
  sections: [
    {h: 'Four stages', blocks: [
      {p: 'In the **start-up** stage, products are new, sales are small and many firms lose money. In the **growth** stage, sales rise quickly as more customers adopt the product. In **maturity**, growth slows to about the pace of the economy and firms compete for share. In **decline**, sales shrink as customers move to something new.'},
      {table: {head: ['Stage', 'Sales growth', 'Profits', 'Typical behavior'], rows: [['Start-up', 'Small but rising', 'Often losses', 'Many new entrants'], ['Growth', 'Fast', 'Rising', 'Heavy investment'], ['Maturity', 'Slow', 'Steady', 'Price competition, dividends'], ['Decline', 'Falling', 'Shrinking', 'Firms merge or exit']]}}
    ]},
    {h: 'Using the stage', blocks: [
      {p: 'The stage sets expectations. A firm growing 4% a year is doing fine in a mature industry but lagging in a growth one. Mature industries often have fewer, larger firms that return cash to owners, while growth industries reinvest almost everything.'},
      {p: 'Stages are not fixed. A new technology can restart growth in an old industry or push a mature one into decline. Industries also move at different speeds, so treat the stage as a guide, not a rule.'},
      chk('Industry sales grew 25% a year for five years and new firms keep entering. Which stage fits?', 'Growth', ['Maturity', 'Decline', 'None of the stages'], ['Mature industries grow slowly, about as fast as the economy.', 'In decline, sales fall rather than rising fast.', 'Fast growth with new entrants matches the growth stage.'], 'Rapid sales growth and new entrants are signs of the growth stage.')
    ]}
  ],
  terms: [['Industry life cycle', 'The stages an industry passes through: start-up, growth, maturity, decline.'], ['Mature industry', 'One where growth has slowed to about the pace of the economy.'], ['Market share', 'A firm’s slice of total industry sales.']],
  recap: ['Start-up, growth, maturity and decline.', 'The stage shapes growth, profits and cash use.', 'Technology can move an industry between stages.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In which stage do sales rise fastest?', 'Growth', ['Start-up', 'Maturity', 'Decline'], 'In the growth stage, many new customers adopt the product.'),
    q('F', 'concept', 'What usually marks a mature industry?', 'Slow growth and price competition', ['Rapid growth and many new products arriving', 'Falling sales and many exits', 'Losses at most companies'], 'Growth slows, so firms fight for market share.'),
    c('A', 'Industry sales rose from $40B to $52B in a year. What was the growth rate?', 'pctChange', [40, 52], 'pct1', [12, 23.1, 130], ok => `Growth is the change divided by the start: (52 − 40) ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'A firm grows 4% a year in a mature industry. How does that look?', 'About normal for the stage', ['Far too slow to matter for any investor', 'A sign of decline', 'Impossible to judge at all'], 'Mature industries grow at roughly the economy’s pace.'),
    q('A', 'scenario', 'Most firms in an industry pay steady dividends and few new ones enter. What stage fits?', 'Maturity', ['Start-up', 'Growth', 'None'], 'Steady cash returns and few entrants are typical of maturity.'),
    c('A', 'Sales fell from $20B to $17B over a year. What is the change?', 'pctChange', [20, 17], 'pct1', [-3, 15, -17.6], ok => `Change ÷ start: (17 − 20) ÷ 20 = ${ok}.`),
    q('N', 'reasoning', 'Why do growth-stage firms rarely pay dividends?', 'They reinvest to keep growing', ['The law forbids dividends until a firm is mature', 'They have no shareholders', 'Their sales are falling'], 'Cash goes into expansion while growth opportunities are large.'),
    q('N', 'reasoning', 'Why treat the life cycle as a guide, not a rule?', 'Technology can change the stage', ['Industries never change once they are formed', 'Every industry is in decline', 'Stages last exactly ten years'], 'New products can restart growth or speed up decline.')
  ]
},
{
  title: 'Cyclical and Defensive Industries', level: 'Applied', minutes: 6,
  objectives: ['Define cyclical and defensive industries.', 'Explain why demand differs across the economy.', 'Sort fictional firms into each group.'],
  intro: 'Some businesses boom when the economy is strong and suffer badly in recessions. Others sell things people buy in good times and bad. Knowing which is which helps you understand why profits swing.',
  sections: [
    {h: 'Two kinds of demand', blocks: [
      {p: 'A **cyclical** industry sells things people can delay, such as cars, holidays, new homes or factory machines. When jobs are plentiful, sales rise; in a recession, buyers wait, and sales and profits can drop sharply.'},
      {p: 'A **defensive** industry sells necessities, such as basic food, household goods, electricity or medicines. Demand changes little with the economy, so profits are steadier, though they rarely grow fast in booms.'},
      {table: {head: ['Feature', 'Cyclical', 'Defensive'], rows: [['Sells', 'Things people can delay', 'Necessities'], ['Examples', 'Cars, holidays, new homes', 'Food, electricity, medicines'], ['In a boom', 'Sales and profits rise', 'Steady, slower growth'], ['In a recession', 'Sales and profits can drop sharply', 'Demand changes little']]}},
      {classify: {prompt: 'Cyclical or defensive?', labels: ['Cyclical', 'Defensive'], items: [['A maker of luxury cruises', 0, 'Holidays are easy to delay when money is tight.'], ['A toothpaste maker', 1, 'People keep buying toothpaste in a recession.'], ['A home builder', 0, 'New homes depend on jobs, confidence and loan rates.'], ['An electricity supplier', 1, 'Households need power whatever the economy does.']]}}
    ]},
    {h: 'What it means for investors', blocks: [
      {p: 'Cyclical firms can look cheap at the top of a boom, when profits are high, and expensive in a slump, when profits collapse. Comparing price with profits from one good year can mislead, so analysts look at profits across a whole cycle.'},
      {p: 'Defensive firms often fall less in downturns, but they are not risk-free: costs can rise, and their shares can still fall with the market. Neither group is better; they behave differently.'},
      chk('A car maker’s profits fell 60% in a recession while a soap maker’s fell 5%. Why?', 'Car buying can be delayed', ['Soap makers have no costs', 'Car makers pay more tax', 'Recessions skip soap makers by law'], ['Soap makers have costs; their sales just stay steadier.', 'Tax is not why profits fell so differently.', 'No rule protects any industry from recessions.'], 'People delay big purchases like cars in hard times but keep buying necessities.')
    ]}
  ],
  terms: [['Cyclical industry', 'One whose sales rise and fall with the economy.'], ['Defensive industry', 'One selling necessities, with steadier demand.'], ['Recession', 'A broad, lasting fall in economic activity.']],
  recap: ['Cyclical sales follow the economy.', 'Defensive firms sell necessities.', 'Judge cyclical profits over a whole cycle.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a cyclical industry?', 'Sales rise and fall with the economy', ['Sales never change, whatever the economy does', 'Sales only rise in winter', 'Sales are set by the government'], 'Cyclical demand depends on jobs and confidence.'),
    q('F', 'concept', 'Which is most likely defensive?', 'A maker of basic groceries', ['A maker of luxury sports cars', 'A cruise line', 'A home builder'], 'People keep buying basic food in a recession.'),
    c('A', 'Profits fell from $500M to $200M in a recession. What was the fall?', 'pctChange', [500, 200], 'pct1', [-30, -150, 60], ok => `Change ÷ start: (200 − 500) ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'A cyclical stock’s P/E looks very low at the top of a boom. What is a risk?', 'Profits may be at a peak', ['The P/E is always a reliable guide to value', 'The firm cannot borrow', 'Its sales are guaranteed'], 'Peak profits make the P/E look low before they fall.'),
    q('A', 'scenario', 'A recession is expected. Which tends to hold profits better?', 'A utility', ['A luxury hotel chain', 'A factory machine maker', 'A sports car maker'], 'Necessities like power keep selling in downturns.'),
    c('A', 'Profits over a cycle were $80M, $120M, $40M and $60M. What is the average?', 'weighted', [[[1, 80], [1, 120], [1, 40], [1, 60]]], 'int', [300, 120, 40], ok => `Add and divide by four: 300 ÷ 4 = ${ok} million.`),
    q('N', 'reasoning', 'Why use average profits across a cycle for a cyclical firm?', 'One year can be unusually high or low', ['Averages are required by accounting law', 'Profits never change', 'It removes all risk'], 'A whole-cycle view avoids judging from a peak or trough.'),
    q('N', 'reasoning', 'Why are defensive shares not risk-free?', 'Costs and markets can still hurt them', ['They are insured by the FDIC against losses', 'Their prices are fixed', 'They cannot lose money'], 'Steady demand doesn’t protect against every risk.')
  ]
},
{
  title: 'Competitive Forces in an Industry', level: 'Applied', minutes: 7,
  objectives: ['Name five forces that shape industry profits.', 'Explain how each can squeeze margins.', 'Judge which industries are easier places to earn money.'],
  intro: 'Why do some industries earn high profits year after year while others barely break even? A common framework looks at five forces that decide how much of the value an industry creates it gets to keep.',
  sections: [
    {h: 'The five forces', blocks: [
      {p: 'The forces are: **rivalry** among existing firms, the **threat of new entrants**, the **threat of substitutes** (different products that do the same job), the **bargaining power of buyers**, and the **bargaining power of suppliers**. Each force can push prices down or costs up.'},
      {table: {head: ['Force', 'Strong when…', 'Effect on profits'], rows: [['Rivalry', 'Many similar firms, slow growth', 'Price wars'], ['New entrants', 'Starting up is cheap and easy', 'New competition'], ['Substitutes', 'Another product does the job', 'Caps prices'], ['Buyer power', 'A few big customers', 'Customers demand discounts'], ['Supplier power', 'Few suppliers of a key input', 'Higher costs']]}}
    ]},
    {h: 'Reading an industry', blocks: [
      {p: 'An industry with weak forces is a good place to earn money: few rivals, hard to enter, no close substitutes, and many small customers. An industry where all five are strong tends to have thin margins, however good its products.'},
      {p: 'Use the forces as a checklist when you read a 10-K’s competition section. Ask who could take customers, who sets prices, and who controls key inputs. The answers often explain margins better than any single year’s results.'},
      chk('One giant retailer buys 60% of a supplier’s output. Which force is strong?', 'Buyer power', ['Supplier power', 'Threat of substitutes', 'Threat of new entrants'], ['Supplier power is about who sells inputs to the firm, not who buys from it.', 'Substitutes are other products, not one large customer.', 'New entrants are rivals, not customers.'], 'A customer that big can demand lower prices, squeezing the supplier’s margins.')
    ]}
  ],
  terms: [['Five forces', 'Rivalry, new entrants, substitutes, buyer power and supplier power.'], ['Substitute', 'A different product that meets the same need.'], ['Barrier to entry', 'Anything that makes it hard for new firms to start competing.']],
  recap: ['Five forces decide how much profit an industry keeps.', 'Strong forces mean thin margins.', 'Use them as a checklist when reading a 10-K.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a substitute?', 'A different product doing the same job', ['A rival selling exactly the identical item', 'A supplier of raw materials', 'A customer who buys in bulk'], 'Substitutes cap prices because buyers can switch.'),
    q('F', 'concept', 'What makes the threat of new entrants low?', 'High barriers to entry', ['Low start-up costs for new firms', 'Many small rivals', 'Fast industry growth'], 'Barriers keep newcomers out and protect profits.'),
    q('A', 'scenario', 'Only two firms make a chip every phone maker needs. Which force is strong?', 'Supplier power', ['Buyer power', 'Low rivalry among buyers', 'No force at all'], 'Few suppliers of a key input can raise prices.'),
    q('A', 'scenario', 'Ten similar firms sell the same product in a slow market. What is likely?', 'Price wars and thin margins', ['Rising prices for every firm in the market', 'No competition at all', 'Guaranteed high profits'], 'Strong rivalry in slow growth pushes prices down.'),
    q('A', 'scenario', 'Video calls replace some business flights. Which force is this?', 'Threat of substitutes', ['Supplier power', 'Buyer power', 'Rivalry between airlines'], 'A different product meets the same need.'),
    c('A', 'A supplier sells $300M of its $400M output to one buyer. What share is that?', 'pctOf', [300, 400], 'pct1', [133, 25, 30], ok => `Divide: 300 ÷ 400 = ${ok} of sales to one buyer.`),
    q('N', 'reasoning', 'Why can a great product still earn thin margins?', 'Industry forces may be strong', ['Great products are never sold at a profit', 'Margins depend only on taxes', 'Profits are set by law'], 'Rivals, buyers or suppliers can capture the value.'),
    q('N', 'reasoning', 'Why are weak forces good for profits?', 'Firms keep more of the value they create', ['Weak forces raise the taxes a firm must pay', 'Costs always rise', 'Customers pay late'], 'With little pressure, prices hold and costs stay in check.')
  ]
},
{
  title: 'Industry Economics: Margins and Capital', level: 'Applied', minutes: 7,
  objectives: ['Compare typical margins across industries.', 'Explain capital intensity.', 'Link fixed costs to profit swings.'],
  intro: 'Every industry has its own economics: how much it keeps from each sale, how much money it must tie up to operate, and how sharply profits move when sales change. These shape what “good” looks like.',
  sections: [
    {h: 'Margins and capital', blocks: [
      {p: 'Industries differ in their normal **profit margins**. Software can keep a large share of each sale because copying a program costs little. Grocery stores keep a small share but sell huge volumes. **Capital intensity** describes how much money in plants, equipment or stores a business needs for each dollar of sales.'},
      {table: {head: ['Fictional firm', 'Industry', 'Operating margin', 'Assets per $1 of sales'], rows: [['Tamsin Software', 'Software', '30%', '$0.60'], ['Corlan Rail', 'Railways', '25%', '$3.00'], ['Brightway Grocers', 'Grocery', '4%', '$0.40']]}}
    ]},
    {h: 'Fixed costs and swings', blocks: [
      {p: 'Industries with high **fixed costs**, like airlines or chip plants, must pay those costs whatever they sell. When sales rise, profits jump; when sales fall, profits can vanish. This effect is called **operating leverage**.'},
      {p: 'When you compare firms, compare them with peers that share the same economics. A railway will never have a software margin, and that is not a flaw. What matters is whether a firm does better or worse than others in its own industry over time.'},
      chk('Which business is most capital intensive?', 'A railway', ['A software firm', 'A tutoring app', 'A consulting firm'], ['Software needs little physical capital to grow.', 'An app mostly needs people and code, not track and trains.', 'Consultants rely on people more than equipment.'], 'Railways need huge amounts of track, trains and stations for each dollar of sales.')
    ]}
  ],
  terms: [['Capital intensity', 'How much invested money a firm needs per dollar of sales.'], ['Fixed cost', 'A cost that stays the same whatever the sales level.'], ['Operating leverage', 'How strongly profits swing when sales change, due to fixed costs.']],
  recap: ['Normal margins differ widely by industry.', 'Capital-heavy firms need more assets per sale.', 'High fixed costs make profits swing more.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is capital intensity?', 'Assets needed per dollar of sales', ['Profit earned per employee each year', 'Debt per share', 'Sales per store'], 'Capital-heavy firms tie up lots of money to operate.'),
    q('F', 'concept', 'In industry analysis, what does operating leverage describe?', 'Profits swinging more than sales', ['Borrowing money to buy more shares', 'Paying more dividends', 'Cutting the number of shares'], 'Fixed costs magnify the effect of sales changes on profit.'),
    c('A', 'Operating profit is $30M on sales of $100M. What is the operating margin?', 'pctOf', [30, 100], 'pct1', [3.3, 70, 300], ok => `Divide operating profit by sales: 30 ÷ 100 = ${ok}.`),
    c('A', 'A firm needs $3,000M of assets for $1,000M of sales. What is assets per $1 of sales?', 'ratio', [3000, 1000], 'usd2', [0.33, 2000, 4], ok => `Divide: 3,000 ÷ 1,000 = ${ok} of assets per dollar of sales.`),
    q('A', 'scenario', 'An airline’s sales fall 10% and profits fall 60%. Why so much?', 'High fixed costs', ['Low fixed costs', 'Rising ticket prices', 'Fewer competitors'], 'Fixed costs stay while revenue falls, so profit drops sharply.'),
    q('A', 'scenario', 'A grocer earns a 4% margin. Is that a red flag?', 'Not by itself; grocers run thin margins', ['Yes, every firm’s margin should exceed 20%', 'Yes, grocers should match software', 'No, margins never matter at all'], 'Judge a margin against the industry’s normal range.'),
    q('N', 'reasoning', 'Why compare firms only with peers of similar economics?', 'Normal margins and capital needs differ', ['All industries are identical, so it makes no difference', 'Peers share the same owners', 'Regulators require it'], 'Different economics make cross-industry comparisons misleading.'),
    q('N', 'reasoning', 'Why can a high-fixed-cost firm see profits jump in a boom?', 'Extra sales add little extra cost', ['Fixed costs vanish when the economy booms', 'Prices are set by law', 'Taxes fall to zero'], 'Once fixed costs are covered, extra sales are mostly profit.')
  ]
},
{
  title: 'Market Size and Market Share', level: 'Applied', minutes: 6,
  objectives: ['Estimate the size of a market.', 'Calculate market share.', 'Explain why share trends matter.'],
  intro: 'A company’s growth depends on two things: how fast its market grows and whether it wins a bigger slice. Measuring both tells you where growth is really coming from.',
  sections: [
    {h: 'Size and share', blocks: [
      {p: '**Market size** is the total yearly sales of all firms in an industry. **Market share** is one firm’s sales divided by that total. A firm can grow by riding a growing market, by taking share from rivals, or both.'},
      {table: {head: ['Fictional firm', 'Sales last year', 'Sales this year'], rows: [['Pellan Foods', '$300M', '$330M'], ['Rival A', '$500M', '$520M'], ['Rival B', '$200M', '$190M'], ['Market total', '$1,000M', '$1,040M']]}}
    ]},
    {h: 'Reading the trend', blocks: [
      {p: 'In the table the market grew 4%, but Pellan grew 10%, so its share rose from 30% to about 32%. Growth that beats the market means the firm is winning customers. Growth that trails it means the firm is losing ground even if its sales rise. Share trends over several years say more than one year’s change.'},
      {p: 'Market size estimates in company presentations can be generous, because a bigger market makes the story sound better. Check how the market is defined and whether the firm could really reach all of it.'},
      chk('A market grew 4% while a firm’s sales grew 10%. What happened to its share?', 'It rose', ['It fell', 'It stayed the same', 'It cannot change'], ['Growing faster than the market means taking a bigger slice.', 'Share changes whenever a firm grows faster or slower than the market.', 'Share moves as firms win and lose customers.'], 'Growing faster than the whole market means a rising share.')
    ]}
  ],
  terms: [['Market size', 'Total yearly sales of all firms in an industry.'], ['Market share', 'One firm’s sales as a percent of the market.'], ['Share gain', 'Growing faster than the market as a whole.']],
  recap: ['Share = firm sales ÷ market sales.', 'Growth comes from the market, from share, or both.', 'Check how big-market claims are defined.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How is a firm’s market share worked out?', 'A firm’s sales as a percent of the market', ['A firm’s profit divided by its total costs each year', 'The number of shares a firm issues', 'A firm’s share price over time'], 'It shows one firm’s slice of industry sales.'),
    c('A', 'A firm sells $330M in a $1,040M market. What is its share?', 'pctOf', [330, 1040], 'pct1', [3.2, 315, 30], ok => `Divide the firm’s sales by the market total: 330 ÷ 1,040 = ${ok}.`),
    c('A', 'A market grew from $1,000M to $1,040M. What was its growth?', 'pctChange', [1000, 1040], 'pct1', [40, 104, 3.8], ok => `Growth is the change divided by the start: 40 ÷ 1,000 = ${ok}.`),
    q('A', 'scenario', 'A firm’s sales rose 2% while its market grew 6%. What is true?', 'It lost market share', ['It gained market share', 'Its share did not move', 'Its profits must have doubled'], 'Growing slower than the market means a smaller slice.'),
    q('F', 'concept', 'A presentation claims a “$500 billion market.” What should you check?', 'How the market is defined', ['The company’s share price', 'The CEO’s age', 'The stock’s ticker'], 'Broad definitions can overstate what a firm can reach.'),
    c('A', 'Rival B’s sales fell from $200M to $190M. What was the change?', 'pctChange', [200, 190], 'pct1', [-10, 5, -5.3], ok => `The change divided by the start: −10 ÷ 200 = ${ok}, a fall.`),
    q('N', 'reasoning', 'Why is share gain a useful sign?', 'It shows customers choosing the firm', ['It guarantees higher profits for every future year', 'It means the market is shrinking', 'It removes all competition'], 'Winning share suggests an edge over rivals, though profit still matters.'),
    q('N', 'reasoning', 'Why can sales growth hide a weakening firm?', 'The market may be growing faster', ['Sales are never reported by public companies', 'Growth always means strength', 'Share cannot be measured'], 'Rising sales can still mean losing ground to rivals.')
  ]
},
{
  title: 'Key Industry Metrics', level: 'Applied', minutes: 6,
  objectives: ['Explain why industries use their own measures.', 'Calculate a few common ones.', 'Use them to compare peers.'],
  intro: 'Beyond sales and profit, each industry has a few numbers that best show how its businesses are doing. Knowing them lets you read a company’s results the way industry insiders do.',
  sections: [
    {h: 'Measures that fit the business', blocks: [
      {p: 'Retailers often report **same-store sales**, the growth in stores open at least a year, which removes the effect of opening new stores. Subscription businesses report **churn**, the share of customers who cancel. Airlines report how full their planes are, called the **load factor**.'},
      {table: {head: ['Industry', 'Metric', 'What it shows'], rows: [['Retail', 'Same-store sales growth', 'Growth from existing stores'], ['Subscriptions', 'Monthly churn', 'Share of customers leaving'], ['Airlines', 'Load factor', 'Share of seats filled'], ['Hotels', 'Occupancy', 'Share of rooms filled']]}}
    ]},
    {h: 'Using them wisely', blocks: [
      {p: 'These measures often reveal problems before profits do. Rising churn means a subscription firm must win more new customers just to stand still. Falling same-store sales can be hidden by opening many new stores.'},
      {p: 'Companies define their own metrics, and definitions can differ or change. Read how each is calculated in the filing, and compare like with like across peers and years. A metric that suddenly changes its definition deserves a closer look.'},
      chk('A retailer’s total sales grew 8% but same-store sales fell 2%. What does this suggest?', 'Growth came from new stores', ['Existing stores are thriving', 'Prices rose 8%', 'Nothing can be learned'], ['Falling same-store sales means existing stores are selling less.', 'Prices aren’t measured by this metric alone.', 'The gap shows where growth came from.'], 'Total growth with falling same-store sales means new stores are covering weaker existing ones.')
    ]}
  ],
  terms: [['Same-store sales', 'Sales growth at stores open at least a year.'], ['Churn', 'The share of customers who cancel in a period.'], ['Load factor', 'The share of an airline’s seats that are filled.']],
  recap: ['Each industry has its own key measures.', 'They can show problems before profits do.', 'Check how each company defines them.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does same-store sales growth measure?', 'Growth at stores open a year or more', ['Growth from opening brand-new stores this year', 'Total sales across all stores', 'Sales at competitors’ stores'], 'It removes the effect of new store openings on growth.'),
    q('F', 'concept', 'What does churn measure for a subscription business?', 'The share of customers who cancel', ['The share of new customers who signed up', 'Price increases each year', 'Staff leaving the company'], 'High churn means a firm must replace many customers.'),
    c('A', 'A service had 10,000 subscribers and 300 cancelled this month. What is churn?', 'pctOf', [300, 10000], 'pct1', [30, 0.3, 97], ok => `Divide cancellations by subscribers: 300 ÷ 10,000 = ${ok} a month.`),
    c('A', 'A plane has 180 seats and 153 are filled. What is the load factor?', 'pctOf', [153, 180], 'pct1', [27, 117.6, 15], ok => `Divide: 153 ÷ 180 = ${ok} of seats filled.`),
    q('A', 'scenario', 'Churn rose from 2% to 4% a month. What is the main concern?', 'More customers must be replaced', ['Prices must be far too low to cover costs', 'The firm is growing faster', 'Nothing has changed'], 'Higher churn raises the cost of standing still.'),
    q('A', 'scenario', 'Two retailers define same-store sales differently. What should you do?', 'Read each definition first', ['Compare the two numbers directly anyway', 'Ignore both companies', 'Assume both are equal'], 'Different definitions can make comparisons misleading.'),
    q('N', 'reasoning', 'Why can industry metrics warn before profits fall?', 'They track customers and use directly', ['They are audited more often than the profits are', 'They are set by regulators', 'They never change'], 'Measures like churn move before revenue does.'),
    q('N', 'reasoning', 'Why might new store openings hide weakness?', 'Total sales rise while old stores shrink', ['New stores lower the company’s costs to zero', 'Openings raise same-store sales', 'Stores can’t be compared'], 'Same-store sales separate old-store results from expansion.')
  ]
},
{
  title: 'Comparing Companies in an Industry', level: 'Analytical', minutes: 7,
  objectives: ['Build a simple peer comparison.', 'Spot leaders and laggards.', 'Explain gaps between peers.'],
  intro: 'Once you know the industry, the next step is to line up its main companies side by side. A peer table shows quickly who is growing, who is profitable and who is priced higher.',
  sections: [
    {h: 'A peer table', blocks: [
      {p: 'A useful table lists each peer’s sales growth, operating margin, return on invested capital and a valuation ratio such as P/E. Use the same year and the same definitions for every company so the comparison is fair.'},
      {table: {head: ['Fictional firm', 'Sales growth', 'Operating margin', 'ROIC', 'P/E'], rows: [['Pellan Foods', '10%', '14%', '16%', '22'], ['Rival A', '4%', '11%', '12%', '17'], ['Rival B', '−5%', '6%', '5%', '11']]}}
    ]},
    {h: 'Reading the gaps', blocks: [
      {p: 'Pellan grows fastest, earns the best margin and return, and trades at the highest P/E. Rival B is cheapest but shrinking and barely earning its cost of capital. A low P/E is not automatically a bargain if the business is weaker.'},
      {p: 'Always ask why gaps exist. A better margin might come from a strong brand, a lower-cost plant or a one-off gain. The reason matters more than the number, because only lasting reasons will keep the gap open.'},
      chk('Rival B has the lowest P/E but shrinking sales and a 5% ROIC. What is fair?', 'Its low P/E may reflect weakness', ['It is clearly the best buy', 'Its ROIC is the highest', 'Its P/E proves it is undervalued'], ['A cheap price can be justified by a weaker business.', 'Its ROIC is the lowest of the three.', 'A low ratio alone doesn’t prove value.'], 'A low valuation can be a fair price for a weaker, shrinking business.')
    ]}
  ],
  terms: [['Peer comparison', 'A side-by-side table of similar companies.'], ['Leader', 'A firm ahead of peers on key measures.'], ['Laggard', 'A firm behind peers on key measures.']],
  recap: ['Line up peers on growth, margin, return and price.', 'Use the same year and definitions.', 'Ask why gaps exist before acting.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a peer comparison?', 'A side-by-side table of similar firms', ['A list of a firm’s largest owners and their stakes', 'A chart of a single firm’s price', 'A comparison across unrelated firms'], 'It lines up firms from one industry on the same measures.'),
    q('F', 'concept', 'One peer uses 2025 figures and another 2024. What is the problem?', 'The comparison isn’t fair', ['There is no problem with mixing years at all', 'It improves accuracy', 'It lowers the P/E'], 'Use the same period for every firm, or the gaps may just reflect timing.'),
    c('A', 'Pellan’s P/E is 22 and Rival A’s is 17. How many points higher is Pellan?', 'diff', [22, 17], 'num1', [39, 1.3, 17], ok => `Subtract the two ratios: 22 − 17 = ${ok} points higher.`),
    c('A', 'Margins are 14%, 11% and 6%. What is the average margin?', 'weighted', [[[1, 14], [1, 11], [1, 6]]], 'pct1', [31, 11, 14], ok => `Add and divide by three: 31 ÷ 3 = ${ok}.`),
    q('A', 'scenario', 'A peer’s margin jumped due to a one-off land sale. How should you treat it?', 'Adjust for the one-off gain', ['Treat it as a permanent part of the margin', 'Raise its P/E', 'Ignore the firm entirely'], 'One-off gains don’t show ongoing performance.'),
    q('A', 'scenario', 'The fastest grower also has the highest P/E. What is a likely reason?', 'Investors expect more growth', ['Its profits are falling faster than its peers’', 'It has the most debt', 'It pays no taxes'], 'Higher expected growth often means a higher multiple.'),
    q('N', 'reasoning', 'Why ask why a margin gap exists?', 'Only lasting reasons keep the gap', ['Gaps between peers never change over time', 'Margins don’t matter', 'All gaps are errors'], 'A brand or cost edge can last; a one-off cannot.'),
    q('N', 'reasoning', 'Why isn’t the lowest P/E always the best buy?', 'The business may be weaker', ['Low P/E stocks never rise in price over time', 'P/E is not a real ratio', 'Low P/E means high debt'], 'Price must be judged against quality and growth.')
  ]
},
{
  title: 'Regulation, Technology and Disruption', level: 'Analytical', minutes: 7,
  objectives: ['Explain how rules shape an industry.', 'Describe how technology can disrupt.', 'List signs an industry is changing.'],
  intro: 'Industries don’t stand still. New rules can open or close markets, and new technology can make an old way of doing business obsolete. Spotting change early is one of the most valuable skills in industry analysis.',
  sections: [
    {h: 'Rules and technology', blocks: [
      {p: 'Some industries, such as utilities, banks and drug makers, are heavily **regulated**. Rules can protect existing firms by making entry hard, but they can also cap prices or add costs. A 10-K’s risk factors often describe the rules a firm depends on.'},
      {p: '**Disruption** happens when a new technology or business model meets customers’ needs in a cheaper or easier way. Streaming changed video rental; digital cameras changed film. The old leaders often saw the change but found it hard to move away from their profitable business.'},
      {table: {head: ['Force', 'What changes', 'Effect on existing firms'], rows: [['Regulation', 'Rules on entry, prices or costs', 'Can protect them, or cap prices and add costs'], ['Disruption', 'A cheaper or easier way to meet needs', 'Old leaders often struggle to move away']]}},
      {classify: {prompt: 'Regulation or technology?', labels: ['Regulation', 'Technology'], items: [['A new law caps what utilities can charge', 0, 'A rule set by government limits prices.'], ['Online banking cuts the need for branches', 1, 'A new way of serving customers changes the business.'], ['A license is required to sell a medicine', 0, 'Approval rules control who may enter the market.'], ['Electric cars need fewer engine parts', 1, 'A new product changes what suppliers sell.']]}}
    ]},
    {h: 'Signs of change', blocks: [
      {p: 'Watch for falling prices with no fall in demand, young firms growing fast from a small base, customers switching to a different kind of product, and incumbents cutting prices to hold share. Any one sign can be noise; several together deserve attention.'},
      {p: 'Disruption is hard to time. New technologies often take years to spread, and many hyped ones never do. Focus on evidence that customers are actually changing behavior.'},
      chk('Which is the strongest sign an industry is being disrupted?', 'Customers switching to a new kind of product', ['A single bad quarter for a leader', 'A rumor about a new start-up', 'A leader changing its logo'], ['One weak quarter can have many causes.', 'Rumors are not evidence that customers are changing.', 'A logo change says nothing about customer behavior.'], 'Real disruption shows up as customers changing what they buy.')
    ]}
  ],
  terms: [['Regulation', 'Rules set by government that shape how an industry works.'], ['Disruption', 'A new technology or model that changes how customers are served.'], ['Incumbent', 'An established firm already leading the industry.']],
  recap: ['Rules can protect or squeeze an industry.', 'Disruption changes how customers are served.', 'Look for evidence of customers changing behavior.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In an industry, what does disruption mean?', 'A new model serving customers better', ['A short delay in deliveries', 'A rise in interest rates', 'A drop in a share price'], 'It changes how customers are served, often hurting incumbents.'),
    q('F', 'concept', 'What is an incumbent?', 'An established industry leader', ['A brand-new start-up', 'A government regulator', 'A short-term trader'], 'Incumbents lead today but may be threatened by change.'),
    q('A', 'scenario', 'A rule makes new banks get a costly license. How does it affect existing banks?', 'It protects them from entrants', ['It removes all their profits', 'It forces them to close', 'It has no effect'], 'A costly license raises the barrier to entry, which protects existing banks.'),
    q('A', 'scenario', 'Prices are falling while demand holds and young firms grow fast. What may be happening?', 'The industry may be changing', ['Nothing important', 'A guaranteed boom for incumbents', 'A rise in barriers to entry'], 'Several signs together suggest disruption.'),
    c('A', 'A new rival grew sales from $20M to $50M in a year. What was its growth?', 'pctChange', [20, 50], 'pct1', [30, 250, 60], ok => `Growth is the change divided by the start: 30 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A regulator may cap a utility’s prices. Where would a 10-K mention this?', 'In its risk factors', ['In the auditor’s fee table', 'On the cover page only', 'Nowhere'], 'Risk factors describe threats like rule changes.'),
    q('N', 'reasoning', 'Why do incumbents often struggle with disruption?', 'Their profits rely on the old model', ['They lack any customers', 'Regulators forbid change', 'They never see it coming'], 'Moving away from a profitable business is hard, even when change is visible.'),
    q('N', 'reasoning', 'Why focus on customer behavior, not hype?', 'Many hyped technologies never spread', ['Hype is always accurate', 'Customers never change', 'Technology is illegal'], 'Real change shows up in what customers actually buy.')
  ]
},
{
  title: 'Writing an Industry Summary', level: 'Analytical', minutes: 7,
  objectives: ['Combine the unit’s tools into one view.', 'Write a short, balanced industry summary.', 'Link the industry view to a company decision.'],
  intro: 'This lesson pulls the unit together. A one-page industry summary gives you the backdrop for judging any company in it, and it is the first part of the investment thesis you will build in the next unit.',
  sections: [
    {h: 'What to include', blocks: [
      {p: 'A good summary answers six questions: What does the industry sell, and to whom? Which life-cycle stage is it in? Is demand cyclical or defensive? How strong are the five forces? What are its normal margins and capital needs? What could change it?'},
      {table: {head: ['Question', 'Fictional snack-food industry'], rows: [['Stage', 'Maturity: grows about 3–4% a year'], ['Demand', 'Mostly defensive'], ['Forces', 'Strong buyer power from big retailers; brands limit rivalry'], ['Economics', 'Margins 10–15%; moderate capital needs'], ['Change', 'Shift to healthier snacks; store-brand competition']]}}
    ]},
    {h: 'From industry to company', blocks: [
      {p: 'The summary tells you what normal looks like, so you can see whether a company is better or worse than normal and why. A firm that grows faster than a mature market with better margins than peers likely has an edge worth investigating.'},
      {p: 'Keep the summary balanced: list the risks as clearly as the strengths, and say what evidence would change your mind. Update it when results or rules change. A summary is a working document, not a forecast.'},
      chk('A snack maker grows 9% a year in a market growing 3%, with above-peer margins. What does this suggest?', 'It may have an edge to investigate', ['It is certain to keep winning', 'The market data must be wrong', 'It should be avoided'], ['Past outperformance is not a guarantee.', 'Firms can outgrow their markets by gaining share.', 'Strong results are a reason to look closer, not to avoid.'], 'Beating a mature market on growth and margins points to a possible edge, which needs checking.')
    ]}
  ],
  terms: [['Industry summary', 'A short overview of an industry’s structure, economics and risks.'], ['Backdrop', 'The industry conditions against which a company is judged.'], ['Thesis', 'A reasoned view of why an investment may work.']],
  recap: ['Answer six questions about the industry.', 'Use “normal” to spot standout firms.', 'Keep it balanced and update it.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is the purpose of an industry summary?', 'To set a backdrop for judging firms', ['To predict next week’s share price', 'To replace reading company filings', 'To list every firm’s share price'], 'It shows what normal looks like in the industry.'),
    q('F', 'concept', 'Your summary lists only strengths. What should you add?', 'The main risks', ['More strengths', 'A price target', 'The CEO’s salary'], 'A balanced view includes what could go wrong.'),
    c('A', 'A market grows 3% and a firm grows 9%. How many points faster is the firm?', 'diff', [9, 3], 'num1', [12, 3, 27], ok => `Subtract: 9 − 3 = ${ok} percentage points.`),
    q('A', 'scenario', 'A new rule changes how the industry sells. What should you do with your summary?', 'Update it', ['Keep it unchanged', 'Delete it', 'Ignore the rule'], 'A summary is a working document that follows events.'),
    q('A', 'scenario', 'Which belongs in the “Change” part of a summary?', 'A shift in what customers buy', ['Last year’s office address', 'The stock’s ticker symbol', 'The color of the logo'], 'Change covers forces that could reshape the industry.'),
    c('A', 'Peer margins are 10%, 12% and 14%. What is the average?', 'weighted', [[[1, 10], [1, 12], [1, 14]]], 'pct1', [36, 14, 10], ok => `Add and divide by three: 36 ÷ 3 = ${ok}.`),
    q('N', 'reasoning', 'Why start a thesis with the industry?', 'It shows what normal looks like', ['Companies never differ', 'Industry data is always exact', 'It removes the need for numbers'], 'Knowing normal helps you see what is special about a firm.'),
    q('N', 'reasoning', 'Why say what evidence would change your mind?', 'It keeps the view testable', ['It guarantees success', 'Regulators require it', 'It raises returns'], 'Stating the evidence helps you notice when you were wrong.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'How does an industry differ from a sector?', 'An industry is narrower', ['An industry is broader', 'They are the same', 'An industry is one firm'], 'A sector is a broad slice of the economy that holds many industries.'),
  x(1, 'A', 'scenario', 'Why compare a grocer’s margin with other grocers?', 'Normal margins differ by industry', ['Grocers pay no tax', 'Margins are fixed by law', 'Grocers have no rivals'], 'Industry context gives a number meaning.'),
  x(2, 'F', 'concept', 'Which stage has the fastest sales growth?', 'Growth', ['Maturity', 'Decline', 'Start-up'], 'Rapid adoption by new customers drives the fastest sales growth.'),
  xc(2, 'A', 'Industry sales rose from $50B to $54B. What was growth?', 'pctChange', [50, 54], 'pct1', [4, 108, 7.4], ok => `Growth is the change divided by the start: 4 ÷ 50 = ${ok}.`),
  x(3, 'A', 'scenario', 'Which firm’s profits likely fall most in a recession?', 'A cruise line', ['A toothpaste maker', 'A water utility', 'A basic food maker'], 'Holidays are easy to delay; necessities are not.'),
  x(3, 'N', 'reasoning', 'Why can a cyclical stock look cheap at a boom’s peak?', 'Profits are temporarily high', ['Its sales are guaranteed', 'Its P/E is fixed', 'It has no debt'], 'Peak profits shrink the P/E before they fall.'),
  x(4, 'F', 'concept', 'What is a barrier to entry?', 'Something that keeps newcomers out', ['A discount for buyers', 'A tax on dividends', 'A fall in sales'], 'Barriers protect existing firms’ profits.'),
  x(4, 'A', 'scenario', 'A drug maker relies on two suppliers for a key ingredient. Which force is strong?', 'Supplier power', ['Buyer power', 'Substitutes', 'Low rivalry'], 'When only a few suppliers make a key input, they can raise its price.'),
  xc(5, 'A', 'Operating profit is $8M on $200M of sales. What is the margin?', 'pctOf', [8, 200], 'pct1', [25, 0.4, 40], ok => `Divide operating profit by sales: 8 ÷ 200 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why do high fixed costs make profits swing?', 'Costs stay as sales change', ['Costs rise with sales', 'Sales never change', 'Taxes cancel them out'], 'Fixed costs magnify the effect of sales on profit.'),
  xc(6, 'A', 'A firm sells $120M in an $800M market. What is its share?', 'pctOf', [120, 800], 'pct1', [6.7, 12, 85], ok => `Divide the firm’s sales by the market total: 120 ÷ 800 = ${ok}.`),
  x(6, 'A', 'scenario', 'Sales grew 3% while the market grew 7%. What happened to share?', 'It fell', ['It rose', 'It stayed the same', 'It doubled'], 'Growing slower than the market loses share.'),
  xc(7, 'A', 'A service with 20,000 users loses 500 in a month. What is churn?', 'pctOf', [500, 20000], 'pct1', [25, 0.4, 4], ok => `Divide cancellations by users: 500 ÷ 20,000 = ${ok} a month.`),
  x(7, 'N', 'reasoning', 'Why do retailers report same-store sales?', 'To remove the effect of new stores', ['To hide their total sales', 'Because the law sets prices', 'To report their tax rate'], 'It shows how existing stores are doing, without new openings.'),
  x(8, 'A', 'scenario', 'A peer table mixes different years. What is the risk?', 'An unfair comparison', ['Better accuracy', 'Lower prices', 'No risk'], 'Mixed years can make gaps reflect timing; use one period and definition.'),
  x(8, 'N', 'reasoning', 'Why can the cheapest peer be a poor buy?', 'It may be the weakest business', ['Cheap stocks always fall', 'P/E is meaningless', 'It has the most cash'], 'A low price can be a fair match for a lower-quality business.'),
  x(9, 'F', 'concept', 'What can regulation do for incumbents?', 'Make entry harder', ['Remove all costs', 'Guarantee growth', 'Set share prices'], 'Licenses and rules can make it hard for newcomers to compete.'),
  x(9, 'N', 'reasoning', 'Which is the best evidence of disruption?', 'Customers changing what they buy', ['A start-up’s press release', 'A one-day price drop', 'A new logo'], 'Real change shows up in customer behavior.'),
  x(10, 'A', 'scenario', 'What should an industry summary include besides strengths?', 'Its main risks', ['A guaranteed return', 'Only the price', 'Nothing else'], 'A balanced summary lists the main risks as clearly as the strengths.'),
  x(10, 'N', 'reasoning', 'Why update an industry summary over time?', 'Industries and rules change', ['It never changes', 'It raises returns', 'Rules require weekly updates'], 'A working document follows new evidence.')
];

module.exports = {unit: 38, tier: 'compact', status: 'complete', title: 'Industry and Sector Analysis', lessons, exam, sources: SRC};
