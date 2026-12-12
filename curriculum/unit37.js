/* Unit 37: Growth Stocks and Value Stocks (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - Stocks carry risk; prices rise and fall and returns are not guaranteed (Investor.gov, Stocks FAQs).
   - Index funds track an index; some non-traditional index funds select or weight stocks by factors rather than
     by size alone (Investor.gov, Index Funds bulletin; Smart Beta, Quant Funds and Other Non-Traditional Index
     Funds).
   - Diversifying across different investments can reduce risk (Investor.gov, Asset Allocation and
     Diversification).
   Style definitions are described in general terms; no index provider's exact rules, and no historical
   performance figures for either style, are cited. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'indexFunds', 'smartBeta', 'alloc');

const lessons = [
{
  title: 'What Growth and Value Mean', level: 'Foundational', minutes: 6,
  objectives: ['Define growth stocks and value stocks.', 'Explain why the labels exist.', 'Know the labels describe price, not quality.'],
  intro: 'Investors often sort shares into two broad styles. Growth stocks are priced for fast future expansion; value stocks are priced cheaply compared with what the business earns or owns today. Knowing the difference helps you understand what you are paying for.',
  sections: [
    {h: 'Two broad styles', blocks: [
      {p: 'A **growth stock** belongs to a company expected to grow sales and earnings faster than most. Investors pay high multiples, such as a high P/E, because they expect much bigger profits later. A **value stock** trades at low multiples compared with its earnings, sales or book value, often because the business is mature, out of favor or facing worries.'},
      {table: {head: ['Fictional firm', 'Style', 'P/E', 'Expected EPS growth', 'Dividend yield'], rows: [['Tamsin Software', 'Growth', '48', '24%', '0%'], ['Arden Foods', 'Blend', '15', '7%', '3.3%'], ['Corlan Rail', 'Value', '9', '2%', '5%']]}}
    ]},
    {h: 'Labels describe price, not quality', blocks: [
      {p: 'The labels describe how the market is pricing a share, not whether the business is good. A wonderful company can be a value stock if investors are temporarily gloomy; a weak company can be a growth stock if investors are wildly hopeful.'},
      {p: 'Many shares sit in between, often called a **blend**. Fund companies and index providers use their own rules to sort shares into styles, so the same share may be “growth” in one list and “blend” in another. Treat the labels as a quick description, then do your own analysis of growth, value and risk using the tools from earlier units.'},
      chk('A share has a P/E of 9, low expected growth and a 5% yield. Which style label fits best?', 'Value', ['Growth', 'It can’t have a style', 'Speculative growth'], ['Growth stocks usually have high P/Es and fast growth.', 'Every share can be described by style.', 'Low growth doesn’t fit a growth label.'], 'Low multiples, slow growth and a high yield are typical value traits.')
    ]}
  ],
  terms: [['Growth stock', 'A share priced for fast future growth.'], ['Value stock', 'A share priced low compared with earnings, sales or assets.'], ['Blend', 'A share with traits of both styles.']],
  recap: ['Growth stocks are priced for fast growth.', 'Value stocks trade at low multiples.', 'Labels describe price, not business quality.'],
  sources: [SRC.stocks, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'What usually marks a growth stock?', 'A high P/E and fast growth', ['A low P/E and very slow growth', 'A high yield', 'No sales'], 'Investors pay high multiples for expected fast growth.'),
    q('F', 'concept', 'What usually marks a value stock?', 'Low multiples', ['Very high P/E', 'No earnings ever', 'Huge growth'], 'Value stocks trade cheaply relative to earnings, sales or assets.'),
    c('A', 'A share costs $72 and EPS is $1.50. What is the P/E?', 'pe', [72, 1.5], 'num1', [108, 73.5, 0.02], ok => `Divide price by EPS: $72 ÷ $1.50 = ${ok}, typical of a growth stock.`),
    c('A', 'A share costs $36 and EPS is $4. What is the P/E?', 'pe', [36, 4], 'num1', [144, 40, 0.1], ok => `Divide price by EPS: $36 ÷ $4 = ${ok}, typical of a value stock.`),
    q('A', 'scenario', 'A great company falls to a low P/E during a scare. Which label might it get?', 'Value', ['Growth', 'Bankrupt', 'No label'], 'Labels follow the price, so a cheap price brings a value label.'),
    q('A', 'scenario', 'A share is “growth” on one site and “blend” on another. Why?', 'Providers use different rules', ['One of the two sites is not allowed', 'The share split', 'Prices differ by law'], 'Each provider sets its own style definitions.'),
    q('N', 'reasoning', 'Why don’t style labels show business quality?', 'They describe pricing', ['They measure profit only', 'They are set by the company', 'They set taxes'], 'A label reflects how the market prices the share.'),
    q('N', 'reasoning', 'Why do your own analysis after seeing a label?', 'Labels are rough summaries', ['Labels are always wrong about shares', 'It is required', 'It removes risk'], 'Growth, value and risk still need checking directly.')
  ]
},
{
  title: 'Traits of Growth Stocks', level: 'Foundational', minutes: 6,
  objectives: ['List common traits of growth companies.', 'Explain why they often pay no dividend.', 'See what investors are paying for.'],
  intro: 'Growth companies are often young, ambitious and fast-changing. Investors pay up for them because a few years of rapid growth can turn a small profit today into a much larger one later.',
  sections: [
    {h: 'Common traits', blocks: [
      {p: 'Growth companies usually show fast sales growth, heavy reinvestment in new products and markets, high valuation multiples, and little or no dividend. Many operate in expanding industries, and some are not yet profitable.'},
      {table: {head: ['Fictional firm: Tamsin Software', 'Value'], rows: [['Sales growth', '30% a year'], ['Reinvestment', 'Most cash goes to research and sales'], ['P/E', '48'], ['P/S', '6'], ['Dividend', 'None']]}}
    ]},
    {h: 'What you are paying for', blocks: [
      {p: 'With a P/E of 48, Tamsin’s current profit alone doesn’t justify the price. Investors are paying for profit years from now. If EPS grows 24% a year for five years, it nearly triples, and today’s price would then be about 16 times those future earnings.'},
      {p: 'That is the growth investor’s bet: today’s high multiple will shrink as profits catch up. It works when growth arrives as hoped. The danger, covered later, is that expectations are already high, so slower growth than expected can hurt the price badly. Good growth investors focus on whether growth is durable, profitable in the end, and not already fully priced in.'},
      chk('EPS of $2 grows 24% a year for 5 years. Roughly what is EPS then?', '$5.86', ['$4.40', '$2.48', '$12.00'], ['$4.40 adds 24% of $2 each year without compounding.', '$2.48 is just one year of growth.', '$12.00 overshoots badly.'], 'Compounding: $2 × 1.24⁵ ≈ $5.86, nearly triple today’s EPS.')
    ]}
  ],
  terms: [['Reinvestment', 'Spending profits on future growth instead of paying them out.'], ['Expanding industry', 'An industry whose total sales are rising quickly.'], ['Multiple compression', 'A falling valuation multiple, such as P/E.']],
  recap: ['Growth firms reinvest, grow fast and trade at high multiples.', 'Investors pay for future, not current, profits.', 'Durability of growth is the key question.'],
  sources: [SRC.stocks, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'Why do many growth firms pay no dividend?', 'They reinvest their cash', ['Dividends are banned for growth firms', 'They have no shares', 'They have no customers'], 'Growth firms usually spend cash on expansion.'),
    q('F', 'concept', 'What are growth investors mainly paying for?', 'Future profits', ['Today’s dividend', 'Book value', 'Past sales'], 'High multiples reflect expected profits years ahead.'),
    c('A', 'EPS of $2 grows 24% a year for 5 years. What is EPS then?', 'fv', [2, 0.24, 5], 'usd2', [4.4, 2.48, 12], ok => `Compound for five years: $2 × 1.24⁵ = ${ok}.`),
    c('A', 'A $96 share’s EPS grows to $5.86. What is the P/E on that future EPS?', 'pe', [96, 5.86], 'num1', [48, 562.6, 101.9], ok => `Divide price by future EPS: $96 ÷ $5.86 = ${ok}, far lower than today.`),
    q('A', 'scenario', 'A growth firm’s sales growth slows from 30% to 10%. What may happen to its P/E?', 'It may fall sharply', ['It must rise to a new high', 'No change', 'It doubles'], 'Slower growth undermines the reason for a high multiple.'),
    q('A', 'scenario', 'A fast grower is not yet profitable. Which ratio might you use?', 'Price-to-sales', ['P/E', 'Dividend yield', 'Payout ratio'], 'Sales-based ratios still work when profits are negative.'),
    q('N', 'reasoning', 'Why can high expectations make growth stocks fragile?', 'Small misses can hurt badly', ['Expectations never matter to prices', 'They always grow', 'They have no risk'], 'When much growth is priced in, any shortfall disappoints.'),
    q('N', 'reasoning', 'Why ask whether growth will be profitable in the end?', 'Value needs eventual profit', ['Sales alone always set the value', 'Profit is irrelevant', 'It lowers taxes'], 'Growth only creates value if it turns into profit and cash.')
  ]
},
{
  title: 'Traits of Value Stocks', level: 'Foundational', minutes: 6,
  objectives: ['List common traits of value companies.', 'Explain why they trade cheaply.', 'See what value investors hope will happen.'],
  intro: 'Value stocks are often mature businesses with steady but slow growth, or companies facing a problem that has made investors nervous. Value investors hope that the market is too gloomy and that the price will recover toward fair value.',
  sections: [
    {h: 'Common traits', blocks: [
      {p: 'Value stocks typically have low P/E, P/B or EV ratios, modest growth, and often a meaningful dividend. Many are in mature industries such as banking, energy, utilities or manufacturing. Some are cheap because of a temporary problem: a weak year, a lawsuit, or a change in management.'},
      {table: {head: ['Fictional firm: Corlan Rail', 'Value'], rows: [['Sales growth', '2% a year'], ['P/E', '9'], ['P/B', '0.9'], ['Dividend yield', '5%'], ['Recent news', 'Freight volumes dipped this year']]}}
    ]},
    {h: 'What value investors hope for', blocks: [
      {p: 'Value investors make money in two ways: earning the business’s profits and dividends while they wait, and seeing the multiple rise if investors become less gloomy. If Corlan’s P/E rose from 9 to 12 while EPS stayed the same, the share price would rise by a third.'},
      {p: 'The catch is that some cheap shares are cheap for good reason. Falling sales, heavy debt or a shrinking industry can keep a share cheap for years, or push it lower. Good value investors check whether the problem is temporary, whether the business is financially sound, and whether there is a likely reason for sentiment to improve.'},
      chk('Corlan’s P/E rises from 9 to 12 with EPS unchanged. By how much does the price rise?', '33.3%', ['3%', '25%', '12%'], ['3 is the change in P/E points.', '25% divides by the new P/E.', '12 is the new P/E, not the rise.'], 'With EPS fixed, price moves with P/E: (12 − 9) ÷ 9 = 33.3%.')
    ]}
  ],
  terms: [['Mature industry', 'An industry growing slowly after its fast-growth years.'], ['Multiple expansion', 'A rising valuation multiple, such as P/E.'], ['Sentiment', 'How hopeful or gloomy investors feel.']],
  recap: ['Value stocks have low multiples and modest growth.', 'Returns come from profits, dividends and a rising multiple.', 'Check whether cheapness is temporary or deserved.'],
  sources: [SRC.stocks, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'Which industries often contain value stocks?', 'Mature ones like utilities', ['Only brand-new technology firms', 'Only start-ups', 'None at all'], 'Slow-growing, established industries often trade at low multiples.'),
    q('F', 'concept', 'What is multiple expansion?', 'A valuation ratio rising', ['Profits falling year after year', 'More shares issued', 'Debt rising'], 'A rising P/E lifts the price even if earnings stay flat.'),
    c('A', 'EPS is $3 and the P/E rises from 9 to 12. How much does the price rise?', 'diff', [36, 27], 'usd', [3, 12, 63], ok => `Price goes from $27 (9 × $3) to $36 (12 × $3), a rise of ${ok}.`),
    c('A', 'A share pays $1.50 a year at a $30 price. What is the dividend yield?', 'pctOf', [1.5, 30], 'pct1', [20, 1.5, 0.5], ok => `Divide the dividend by price: 1.50 ÷ 30 = ${ok} a year.`),
    q('A', 'scenario', 'A bank is cheap after one bad loan; its finances are otherwise strong. What might it be?', 'A possible value opportunity', ['A certain failure within a year', 'A growth stock', 'Worthless'], 'A temporary, contained problem can make a sound firm cheap.'),
    q('A', 'scenario', 'A share is cheap because its whole industry is shrinking fast. What is the risk?', 'It stays cheap or falls', ['None, it must recover soon', 'No risk', 'It turns into growth'], 'Lasting decline can keep a share cheap for years.'),
    q('N', 'reasoning', 'How can value investors earn while waiting?', 'From profits and dividends', ['Only from a rise in the share price', 'From taxes', 'From new shares'], 'Steady earnings and dividends reward patience.'),
    q('N', 'reasoning', 'Why ask if a problem is temporary?', 'Lasting problems justify low prices', ['All problems vanish', 'It sets the price', 'It lowers debt'], 'Only temporary problems leave room for a recovery.')
  ]
},
{
  title: 'Style Indexes and Funds', level: 'Applied', minutes: 7,
  objectives: ['Explain how style indexes are built.', 'Know why definitions differ between providers.', 'Read a style fund’s description carefully.'],
  intro: 'You don’t need to pick individual growth or value stocks to invest in a style. Many index funds track growth or value versions of a broad index. Understanding how these are built helps you know what you actually own.',
  sections: [
    {h: 'How style indexes work', blocks: [
      {p: 'A **style index** splits a broad index into growth and value halves (sometimes with a blend in between) using measures such as P/B, P/E, sales growth and earnings growth. Funds that track these indexes let you invest in a style cheaply and with built-in diversification.'},
      {table: {head: ['Measure often used', 'Points toward…'], rows: [['Low price-to-book', 'Value'], ['Low P/E or high earnings yield', 'Value'], ['High sales growth', 'Growth'], ['High expected earnings growth', 'Growth']]}}
    ]},
    {h: 'Reading the fine print', blocks: [
      {p: 'Providers choose different measures and weights, so two “value” funds can own quite different shares and behave differently. Some funds that select stocks by factors such as value are described as “smart beta” or factor funds; their rules can be complex, and costs may be higher than plain index funds.'},
      {p: 'Before buying a style fund, read how the index is built, what it holds, how often it rebalances and what it costs each year. Check the largest holdings and the industry mix: value funds often lean toward financials and energy, growth funds toward technology. A style fund is still concentrated in one part of the market, so it carries the risks of that style.'},
      chk('Which measure most often points a share toward the value side of a style index?', 'Low price-to-book', ['High sales growth', 'High expected growth', 'A rising P/E'], ['High sales growth points toward growth.', 'High expected growth also points toward growth.', 'A rising P/E isn’t a value signal.'], 'Low multiples such as price-to-book are classic value measures.')
    ]}
  ],
  terms: [['Style index', 'An index split into growth and value parts.'], ['Factor fund', 'A fund that picks or weights stocks by traits such as value.'], ['Industry mix', 'How a fund’s holdings spread across industries.']],
  recap: ['Style indexes sort shares using ratios and growth.', 'Definitions differ, so read the rules.', 'Check holdings, industry mix and costs.'],
  sources: [SRC.indexFunds, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'What does a style index do?', 'Splits an index by style', ['Picks one single stock to own', 'Sets tax rates', 'Lends money'], 'It divides a broad index into growth and value parts.'),
    q('F', 'concept', 'Why can two value funds behave differently?', 'They use different rules', ['Value funds are not allowed', 'They must be identical', 'Prices are fixed'], 'Different measures and weights lead to different holdings.'),
    c('A', 'A style fund costs 0.35% a year on $20,000. What is the yearly cost?', 'feeCost', [20000, 0.35], 'usd', [700, 7000, 35], ok => `Multiply balance by the cost: $20,000 × 0.35% = ${ok} a year.`),
    c('A', 'Financials are $3,600 of a $12,000 value fund. What share is that?', 'pctOf', [3600, 12000], 'pct1', [36, 3.3, 333.3], ok => `Divide the holding by the total: 3,600 ÷ 12,000 = ${ok} of the fund.`),
    q('A', 'scenario', 'A growth fund holds mostly technology shares. What should you note?', 'It is concentrated in one industry', ['It is fully diversified', 'It holds no shares', 'It is a bond fund'], 'Style funds often lean heavily toward certain industries.'),
    q('A', 'scenario', 'A factor fund has complex rules and higher costs. What should you do first?', 'Read how it works and costs', ['Buy it without reading anything', 'Assume it’s free', 'Ignore the rules'], 'Understanding rules and fees comes before investing.'),
    q('N', 'reasoning', 'Why does a style fund still carry style risk?', 'It holds one part of the market', ['It owns every share in the world', 'It has no shares', 'It is guaranteed'], 'If its style lags the market, the whole fund lags with it.'),
    q('N', 'reasoning', 'Why check a fund’s largest holdings?', 'To see what you really own', ['To set the fund’s share price', 'To lower its fee', 'It is required by law'], 'Holdings reveal concentration that the label may hide.')
  ]
},
{
  title: 'Risks of Growth Investing', level: 'Applied', minutes: 7,
  objectives: ['Explain why high expectations raise risk.', 'See how a small miss can cause a big fall.', 'Link growth stocks to interest-rate sensitivity.'],
  intro: 'Growth stocks can deliver huge gains, but their high prices leave little room for error. When growth slows or interest rates rise, they can fall far and fast, even if the business is still doing well.',
  sections: [
    {h: 'Two hits at once', blocks: [
      {p: 'When a growth company disappoints, its share can suffer two hits together: lower expected earnings and a lower multiple, because investors no longer believe in fast growth. Together these can cause a much bigger fall than the earnings news alone.'},
      {table: {head: ['Fictional: Tamsin Software', 'Before', 'After growth slows'], rows: [['Expected EPS next year', '$2.50', '$2.25 (10% lower)'], ['Forward P/E', '40', '28'], ['Share price', '$100', '$63']]}}
    ]},
    {h: 'Rates and the far future', blocks: [
      {p: 'Earnings fell just 10%, yet the price fell 37%, because the P/E also shrank. This is why growth investors watch expectations closely.'},
      {p: 'Growth stocks are also sensitive to interest rates. Much of their value depends on profits far in the future, and as you learned in the DCF unit, distant cash is discounted more heavily when rates rise. So growth shares can fall sharply when interest rates climb, even with no bad company news. Spreading money across several growth companies, and across styles, reduces the damage any one disappointment can do.'},
      chk('Tamsin’s price fell from $100 to $63. What is the percent change?', '−37%', ['−10%', '−28%', '−63%'], ['−10% is the change in expected EPS only.', '28 is the new P/E, not the price change.', '−63% confuses the new price with the fall.'], 'Change ÷ start: (63 − 100) ÷ 100 = −37%, far more than the earnings drop.')
    ]}
  ],
  terms: [['Expectations risk', 'The risk that results fall short of what the price assumes.'], ['Double hit', 'Lower earnings and a lower multiple at the same time.'], ['Rate sensitivity', 'How much a share’s value moves when interest rates change.']],
  recap: ['Misses can cut both earnings and the multiple.', 'Small earnings drops can cause big price falls.', 'Rising rates hurt far-future value most.'],
  sources: [SRC.stocks, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is expectations risk?', 'Results falling short of hopes', ['Taxes rising', 'Shares splitting', 'Dividends rising faster than profits'], 'High prices assume results that may not arrive.'),
    q('F', 'concept', 'Why are growth stocks rate-sensitive?', 'Their value lies far ahead', ['They pay very large dividends', 'They have no profit', 'They hold bonds'], 'Distant profits lose more value when rates rise.'),
    c('A', 'Expected EPS is $2.25 and the P/E falls to 28. What is the implied price?', 'product', [2.25, 28], 'usd2', [70, 30.25, 112], ok => `Multiply EPS by the P/E: $2.25 × 28 = ${ok}.`),
    c('A', 'Expected EPS is $2.50 at a P/E of 40. What is the price?', 'product', [2.5, 40], 'usd2', [42.5, 16, 62.5], ok => `Multiply EPS by the P/E: $2.50 × 40 = ${ok}.`),
    q('A', 'scenario', 'A growth firm beats estimates slightly but cuts its outlook. What might happen?', 'The share may fall', ['It must rise on the beat', 'No change', 'It splits'], 'Lower future growth can outweigh a small beat today.'),
    q('A', 'scenario', 'Rates rise and growth shares fall with no company news. Why?', 'Future profits are discounted more', ['The firms failed', 'Dividends rose', 'Taxes fell'], 'Higher rates lower the present value of distant profits.'),
    q('N', 'reasoning', 'Why can a 10% EPS cut cause a 37% price fall?', 'The multiple shrinks too', ['EPS and the price are the same', 'Prices ignore EPS', 'It is a rounding error'], 'Investors pay a lower P/E once growth looks slower.'),
    q('N', 'reasoning', 'How can you reduce growth-stock risk?', 'Spread across firms and styles', ['Buy one stock and borrow to buy more', 'Ignore valuation', 'Never sell'], 'Diversification limits damage from any one disappointment.')
  ]
},
{
  title: 'Value Traps', level: 'Applied', minutes: 7,
  objectives: ['Define a value trap.', 'Spot common warning signs.', 'Separate cheap-for-a-reason from cheap-by-mistake.'],
  intro: 'A share that looks cheap can stay cheap, or get cheaper, if the business keeps shrinking. These value traps are the main risk for value investors, and learning to spot them is a core skill.',
  sections: [
    {h: 'Cheap for a reason', blocks: [
      {p: 'A **value trap** is a share that looks cheap on ratios but keeps falling, because profits are declining. The low P/E is based on earnings that will not last, so the share is not really cheap at all.'},
      {table: {head: ['Fictional: Pressly Print', 'Year 1', 'Year 2', 'Year 3'], rows: [['EPS', '$4.00', '$3.20', '$2.40'], ['Share price', '$32', '$24', '$17'], ['P/E', '8', '7.5', '7.1']]}}
    ]},
    {h: 'Warning signs', blocks: [
      {p: 'Pressly’s P/E stayed low the whole time, so it always “looked cheap,” yet the price nearly halved. Warning signs of a trap include: shrinking sales over several years, falling margins, an industry being replaced by new technology, rising debt, and dividends funded by borrowing.'},
      {p: 'To separate cheap-by-mistake from cheap-for-a-reason, ask: Are sales and earnings stable or shrinking? Is the problem temporary or structural? Does the firm have the financial strength to wait? Is there a clear reason the market could change its mind, such as a new product or a cost plan already working? If the answers are poor, a low P/E is a warning, not an opportunity.'},
      chk('Pressly’s price fell from $32 to $17 over two years. What is the percent change?', '−46.9%', ['−15%', '−88.2%', '−53.1%'], ['15 is the dollar fall, not the percent.', '−88.2% divides by the new price.', '53.1% is the ending price as a share of the start.'], 'Change ÷ start: (17 − 32) ÷ 32 ≈ −46.9%, despite a low P/E throughout.')
    ]}
  ],
  terms: [['Value trap', 'A share that looks cheap but keeps falling.'], ['Structural decline', 'A lasting shrinkage, such as from new technology.'], ['Catalyst', 'An event that could change how the market views a share.']],
  recap: ['Low P/Es can rest on shrinking earnings.', 'Watch sales, margins, industry and debt trends.', 'Look for a catalyst and financial strength.'],
  sources: [SRC.stocks, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is a value trap?', 'A cheap share that keeps falling', ['A safe bargain', 'A growth stock', 'A bond'], 'Its low ratios rest on earnings that keep shrinking.'),
    q('F', 'concept', 'What is a catalyst?', 'An event that changes views', ['A type of tax on profits', 'A share split', 'A dividend cut only'], 'A catalyst could make investors more hopeful about a share.'),
    c('A', 'EPS fell from $4.00 to $2.40 in two years. What is the percent change?', 'pctChange', [4, 2.4], 'pct1', [-60, -1.6, 66.7], ok => `Change ÷ start: (2.40 − 4.00) ÷ 4.00 = ${ok} in two years.`),
    c('A', 'A share costs $17 and EPS is $2.40. What is the P/E?', 'pe', [17, 2.4], 'num1', [40.8, 14.6, 0.1], ok => `Divide price by EPS: $17 ÷ $2.40 = ${ok}, still low despite the decline.`),
    q('A', 'scenario', 'A cheap share’s sales have fallen five years in a row as customers switch to new technology. What is it?', 'Likely a value trap', ['A sure bargain at this price', 'A growth stock', 'Risk-free'], 'Structural decline keeps earnings and the price falling.'),
    q('A', 'scenario', 'A cheap firm has a new product already winning customers. What might this be?', 'A catalyst', ['A trap', 'A tax', 'A split in the shares'], 'Evidence of improvement can change the market’s view.'),
    q('N', 'reasoning', 'Why can a constant low P/E still mean losses?', 'Earnings keep falling', ['The P/E never changes', 'Prices are fixed by law', 'Dividends rise'], 'The price falls along with shrinking earnings.'),
    q('N', 'reasoning', 'Why does financial strength matter for value stocks?', 'It lets the firm wait it out', ['It raises growth to a high rate', 'It sets the P/E', 'It lowers taxes'], 'A strong balance sheet survives until problems ease.')
  ]
},
{
  title: 'Growth at a Reasonable Price', level: 'Applied', minutes: 7,
  objectives: ['Explain the growth-at-a-reasonable-price idea.', 'Use PEG and quality checks together.', 'See why style labels matter less than price versus value.'],
  intro: 'Some investors look for the best of both styles: companies with solid growth that are not priced for perfection. This middle path is often called growth at a reasonable price.',
  sections: [
    {h: 'The middle path', blocks: [
      {p: '**Growth at a reasonable price (GARP)** means looking for companies with above-average, durable growth whose shares don’t carry extreme multiples. A common screen combines decent EPS growth, a PEG ratio near 1 or below, and signs of quality such as strong returns on capital and modest debt.'},
      {table: {head: ['Fictional firm', 'EPS growth', 'P/E', 'PEG', 'Return on equity', 'GARP fit?'], rows: [['Tamsin Software', '24%', '48', '2.0', '40%', 'Too pricey'], ['Brook Outdoor', '12%', '15', '1.25', '17%', 'Close'], ['Selwyn Health', '14%', '14', '1.0', '20%', 'Good fit'], ['Corlan Rail', '2%', '9', '4.5', '8%', 'Too slow']]}}
    ]},
    {h: 'Why the middle can work', blocks: [
      {p: 'GARP tries to avoid both main dangers: paying so much for growth that any miss hurts, and buying cheap shares in shrinking businesses. Selwyn grows at a solid pace, earns good returns and isn’t priced for perfection.'},
      {p: 'The deeper lesson is that “growth” and “value” are not opposites. A fast-growing firm can be good value if its price is reasonable, and a cheap firm can be poor value if its earnings are shrinking. What matters is the gap between price and value, using all the tools from earlier units. GARP is one disciplined way to look for that gap, not a guarantee.'},
      chk('Selwyn has a P/E of 14 and expected growth of 14%. What is its PEG?', '1.0', ['196', '28', '0.5'], ['196 multiplies P/E by growth.', '28 adds the P/E and growth together.', '0.5 halves the correct answer.'], 'PEG = P/E ÷ growth: 14 ÷ 14 = 1.0, a classic GARP level.')
    ]}
  ],
  terms: [['GARP', 'Growth at a reasonable price.'], ['Quality', 'Strong returns, steady results and modest debt.'], ['Priced for perfection', 'A price that assumes nothing will go wrong.']],
  recap: ['GARP seeks solid growth without extreme multiples.', 'Combine growth, PEG and quality checks.', 'Growth and value aren’t opposites; price versus value matters.'],
  sources: [SRC.stocks, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'What does GARP stand for?', 'Growth at a reasonable price', ['Gains and returns plan', 'Growth and risk premium', 'General asset rate policy'], 'It seeks growth without paying extreme prices.'),
    q('F', 'concept', 'Which PEG level fits GARP best?', 'Around 1 or below', ['Above 4', 'Exactly 10', 'A negative PEG ratio'], 'A PEG near 1 suggests a fair price for the growth.'),
    c('A', 'A share has a P/E of 18 and growth of 15%. What is its PEG?', 'ratio', [18, 15], 'num1', [270, 33, 0.8], ok => `Divide the P/E by growth: 18 ÷ 15 = ${ok}, close to GARP territory.`),
    c('A', 'A share has a P/E of 9 and growth of 2%. What is its PEG?', 'ratio', [9, 2], 'num1', [18, 11, 0.2], ok => `Divide the P/E by growth: 9 ÷ 2 = ${ok}, too slow for GARP.`),
    q('A', 'scenario', 'A firm grows 25% a year with a P/E of 60. How does it fit GARP?', 'Probably too pricey', ['A perfect fit for GARP', 'A value trap', 'Too slow'], 'A PEG of 2.4 is well above a reasonable level.'),
    q('A', 'scenario', 'A firm grows 13% with a PEG of 0.9 but has heavy debt. What should you check?', 'The quality and debt risk', ['Nothing else, it is a clear buy', 'Only the logo', 'Only the dividend'], 'GARP also needs quality, including manageable debt.'),
    q('N', 'reasoning', 'Why aren’t growth and value opposites?', 'Price versus value is what counts', ['They are always opposite', 'Labels set returns', 'It is a tax rule'], 'A fast grower can be cheap, and a slow firm can be dear.'),
    q('N', 'reasoning', 'Which two dangers does GARP try to avoid?', 'Overpaying and value traps', ['Taxes and fees', 'Dividends and splits', 'Bonds and cash'], 'It avoids extreme prices and shrinking businesses.')
  ]
},
{
  title: 'Styles Take Turns', level: 'Analytical', minutes: 7,
  objectives: ['Explain why style performance changes over time.', 'Avoid chasing the recently winning style.', 'Link style performance to rates and the economy.'],
  intro: 'Over the years, growth stocks sometimes lead the market for long stretches, and value stocks lead at other times. No one can reliably predict when the lead will change, which is a strong argument against chasing whichever style has done best lately.',
  sections: [
    {h: 'Why leadership changes', blocks: [
      {p: 'Style leadership shifts with conditions. Falling interest rates and scarce growth across the economy can favor growth stocks, since their distant profits become more valuable. Rising rates, a strong economic recovery or rising inflation can favor value stocks, which earn more of their profit now and include many banks and energy firms.'},
      {p: 'These are tendencies, not rules. Leadership can last years and change suddenly, and investors who move after a long run often arrive just as it ends.'}
    ]},
    {h: 'Avoid chasing', blocks: [
      {table: {head: ['Fictional investor', 'Strategy', '10-year result'], rows: [['Pat', 'Kept a steady growth–value mix', '7.0% a year'], ['Sam', 'Switched each year to last year’s winner', '5.5% a year']]}},
      {p: 'In this made-up example, Sam kept buying the style that had just done well, often just before it lagged, and paid trading costs too. Pat simply held both and rebalanced. Chasing past performance is one of the most common mistakes in investing. A steady mix lets you participate in whichever style leads without having to predict it.'},
      chk('Pat earned 7.0% a year and Sam 5.5%. How much more did Pat earn each year?', '1.5 points', ['12.5 points', '0.5 points', '27.3 points'], ['12.5 adds the two returns.', '0.5 isn’t the difference.', '27.3 is the gap as a percent of Sam’s return.'], 'Subtract: 7.0 − 5.5 = 1.5 percentage points a year in Pat’s favor.')
    ]}
  ],
  terms: [['Style leadership', 'Which style is doing better over a period.'], ['Performance chasing', 'Buying whatever has recently done best.'], ['Rebalancing', 'Returning a portfolio to its target mix.']],
  recap: ['Growth and value take turns leading.', 'Rates and the economy influence leadership.', 'A steady mix beats chasing the latest winner.'],
  sources: [SRC.alloc, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is performance chasing?', 'Buying recent winners', ['Holding a steady mix of shares', 'Selling everything', 'Paying taxes'], 'It means piling into whatever has done best lately.'),
    q('F', 'concept', 'Which style tends to benefit when rates fall?', 'Growth', ['Value only', 'Neither ever', 'Cash'], 'Lower rates make distant profits more valuable.'),
    c('A', '$10,000 grows 7% a year for 10 years. What is it worth?', 'fv', [10000, 0.07, 10], 'usd', [17000, 10700, 70000], ok => `Compound for ten years: $10,000 × 1.07¹⁰ = ${ok}.`),
    c('A', '$10,000 grows 5.5% a year for 10 years. What is it worth?', 'fv', [10000, 0.055, 10], 'usd', [15500, 10550, 55000], ok => `Compound for ten years: $10,000 × 1.055¹⁰ = ${ok}.`),
    q('A', 'scenario', 'Value has beaten growth for three years. Kai switches all his money to value. What’s the risk?', 'He may arrive as it ends', ['No risk, value must keep winning', 'Growth is illegal', 'None'], 'Leadership can change suddenly after long runs.'),
    q('A', 'scenario', 'Rates are rising quickly. Which style might be under more pressure?', 'Growth', ['Value', 'Neither', 'Both equally always'], 'Rising rates hit the value of far-future profits hardest.'),
    q('N', 'reasoning', 'Why are style patterns only tendencies?', 'Many factors drive prices', ['They are fixed laws of the market', 'Rates never change', 'Styles never change'], 'Economic conditions interact in ways no rule captures.'),
    q('N', 'reasoning', 'Why does a steady mix help?', 'You needn’t predict the leader', ['It guarantees top returns', 'It avoids all losses', 'It lowers taxes to zero'], 'Holding both styles captures whichever leads.')
  ]
},
{
  title: 'Blending Styles in a Portfolio', level: 'Analytical', minutes: 7,
  objectives: ['Build a simple growth–value mix.', 'Calculate a portfolio’s weighted figures.', 'Rebalance when styles drift.'],
  intro: 'Rather than betting on one style, many investors hold both. A simple blend smooths results over time, and the weighted averages of the portfolio show what kind of mix you really own.',
  sections: [
    {h: 'A simple blend', blocks: [
      {p: 'A **blended portfolio** holds both growth and value shares or funds. You can describe the whole portfolio with weighted averages: multiply each holding’s figure by its share of the portfolio, then add the results.'},
      {table: {head: ['Fictional holding', 'Weight', 'P/E', 'Expected growth'], rows: [['Growth fund', '50%', '30', '15%'], ['Value fund', '50%', '12', '4%'], ['Portfolio (weighted)', '100%', '21', '9.5%']]}}
    ]},
    {h: 'Drift and rebalancing', blocks: [
      {p: 'If growth shares rise 40% and value shares rise 5% in a year, the mix drifts. A 50/50 portfolio worth $10,000 becomes $7,000 growth and $5,250 value, about 57/43. Without action, your portfolio slowly becomes a bet on whichever style has done best, which is the same as chasing performance by standing still.'},
      {p: '**Rebalancing** means selling some of what has grown and buying what has lagged, back to your target. Many investors do this once a year or when a weight drifts beyond a set band, such as five percentage points. Rebalancing in a taxable account can trigger taxes, and trading costs money, so keep it simple. The portfolio units later go into this in more depth.'},
      chk('After a year, growth is worth $7,000 and value $5,250. What is growth’s weight?', '57.1%', ['50%', '42.9%', '70%'], ['50% was the starting target.', '42.9% is value’s weight.', '70% uses $10,000 as the total.'], 'Divide growth by the total: 7,000 ÷ 12,250 ≈ 57.1%, above the 50% target.')
    ]}
  ],
  terms: [['Blended portfolio', 'A portfolio holding both growth and value.'], ['Weighted average', 'Each figure times its weight, added up.'], ['Drift', 'A portfolio moving away from its target mix.']],
  recap: ['Blend styles to smooth results.', 'Use weighted averages to describe the mix.', 'Rebalance when weights drift too far.'],
  sources: [SRC.alloc, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'In a style blend, what is drift?', 'Moving away from the target mix', ['A fee', 'A tax', 'A dividend'], 'Uneven returns between styles shift the weights over time.'),
    q('F', 'concept', 'What does rebalancing a growth–value blend do?', 'Restores the target mix', ['Doubles your returns over time', 'Removes all risk', 'Cancels taxes'], 'It trims the style that grew and adds to the one that lagged.'),
    c('A', 'A 50/50 mix has P/Es of 30 and 12. What is the weighted P/E?', 'weighted', [[[50, 30], [50, 12]]], 'num1', [42, 30, 18], ok => `Average with equal weights: (30 + 12) ÷ 2 = ${ok}.`),
    c('A', 'A 70/30 mix has growth of 15% and 4%. What is the weighted growth?', 'weighted', [[[70, 15], [30, 4]]], 'pct1', [9.5, 19, 4.5], ok => `Weight each: 0.7 × 15 + 0.3 × 4 = ${ok}.`),
    q('A', 'scenario', 'Your 50/50 mix is now 62/38 after growth soared. What does rebalancing involve?', 'Selling growth, buying value', ['Buying more growth', 'Selling everything', 'Doing nothing ever'], 'Rebalancing trims the overweight style and adds to the other.'),
    q('A', 'scenario', 'Mia rebalances only when a weight drifts over 5 points. What is this?', 'A drift band', ['A tax rule', 'Market timing', 'Performance chasing'], 'A set band limits trading while keeping the mix on target.'),
    q('N', 'reasoning', 'Why is never rebalancing like chasing performance?', 'Winners grow to dominate', ['It lowers risk every single year', 'It is illegal', 'It costs nothing'], 'The portfolio drifts toward whatever has done best.'),
    q('N', 'reasoning', 'Why keep rebalancing simple?', 'Trades cost money and tax', ['It is required by your broker', 'Complex is better', 'It raises returns'], 'Frequent trading adds costs and possible taxes.')
  ]
},
{
  title: 'Classifying a Stock Yourself', level: 'Analytical', minutes: 7,
  objectives: ['Classify a share as growth, value or blend.', 'Judge whether it is good value regardless of style.', 'Write a short style-aware view.'],
  intro: 'Bring the unit together. Classifying a share yourself, using growth, multiples and dividends, tells you what kind of bet you are making. Then judging price against value tells you whether it is a good one.',
  sections: [
    {h: 'A quick classification', blocks: [
      {p: 'Score the share on growth (sales and EPS growth versus the market), multiples (P/E, P/B, EV ratios versus the market), and income (dividend yield). High growth and high multiples point to growth; low multiples and modest growth point to value; mixed signals suggest a blend.'},
      {table: {head: ['Fictional: Selwyn Health', 'Selwyn', 'Market average'], rows: [['EPS growth', '14%', '8%'], ['P/E', '14', '18'], ['P/B', '2.5', '3.0'], ['Dividend yield', '1.5%', '2%'], ['Return on equity', '20%', '14%']]}}
    ]},
    {h: 'Style, then value', blocks: [
      {p: 'Selwyn grows faster than the market yet trades on lower multiples: by the usual measures it is a blend, leaning toward GARP. Its higher return on equity suggests quality. The style label helps you understand the bet: you are partly relying on growth continuing, and partly on the multiple not falling.'},
      {p: 'A balanced view: “Selwyn grows faster than average at a below-average P/E, with strong returns and modest debt. The main risk is a slowdown in its core market; even so, the price doesn’t seem to assume heroic growth.” Whatever the label, the final question is always the same: is the price comfortably below a sensible estimate of value?'},
      chk('Selwyn’s P/E is 14 and the market’s 18. How far below the market is it?', '22.2%', ['4%', '28.6%', '77.8%'], ['4 is the gap in points.', '28.6% divides the gap by Selwyn’s P/E.', '77.8% is Selwyn’s P/E as a share of the market’s.'], 'Change ÷ market: (14 − 18) ÷ 18 ≈ −22.2%, so 22.2% below.')
    ]}
  ],
  terms: [['Style classification', 'Deciding whether a share is growth, value or blend.'], ['Market average', 'The typical figure across the whole market.'], ['Style-aware view', 'A conclusion that notes what kind of bet a share is.']],
  recap: ['Classify using growth, multiples and income.', 'The label shows what kind of bet you’re making.', 'The final test is price versus value.'],
  sources: [SRC.stocks, SRC.smartBeta, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which three areas help classify a style?', 'Growth, multiples and income', ['Logo, office and CEO', 'Debt, taxes and staff', 'Bonds, cash and gold'], 'These show whether a share is priced for growth or value.'),
    q('F', 'concept', 'What is the final test for any style?', 'Price versus value', ['The label alone', 'The dividend alone', 'Last week’s move'], 'Whatever the style, the gap between price and value matters most.'),
    c('A', 'Selwyn’s EPS grows 14% and the market’s 8%. How many points faster?', 'diff', [14, 8], 'num1', [22, 1.8, 75], ok => `Subtract: 14 − 8 = ${ok} percentage points faster than the market.`),
    c('A', 'Selwyn’s P/B is 2.5 and the market’s 3.0. How far below is it?', 'pctChange', [3, 2.5], 'pct1', [-0.5, 20, 16.7], ok => `Change ÷ market: (2.5 − 3.0) ÷ 3.0 = ${ok} versus the market.`),
    q('A', 'scenario', 'A share grows twice as fast as the market at a P/E of 50. Which style is it?', 'Growth', ['Value', 'Blend', 'No style'], 'Fast growth with a high multiple is classic growth.'),
    q('A', 'scenario', 'A share grows slowly, has a low P/E and a 6% yield. Which style is it?', 'Value', ['Growth', 'Blend', 'GARP'], 'Low multiples, slow growth and high yield point to value.'),
    q('N', 'reasoning', 'Why does the style label still matter?', 'It shows what you rely on', ['It sets the share price each day', 'It guarantees returns', 'It replaces analysis'], 'Growth bets rely on growth; value bets on a rerating.'),
    q('N', 'reasoning', 'Why can a fast-growing share be good value?', 'Its price may be reasonable', ['Growth shares are always cheap', 'Value means slow', 'Labels decide value'], 'What matters is the gap between price and estimated worth.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What do style labels mainly describe?', 'How shares are priced', ['The quality of the business', 'The CEO’s skill', 'Tax treatment'], 'Labels reflect valuation and expected growth, not quality.'),
  xc(1, 'A', 'A share costs $90 and EPS is $2. What is the P/E?', 'pe', [90, 2], 'num1', [180, 92, 0.02], ok => `Divide price by EPS: $90 ÷ $2 = ${ok}, typical of a growth stock.`),
  x(2, 'A', 'scenario', 'A fast grower is unprofitable. Which ratio suits it better than P/E?', 'Price-to-sales', ['Payout ratio', 'Dividend yield', 'Interest cover'], 'Sales-based ratios still work without profits.'),
  x(2, 'N', 'reasoning', 'What is the growth investor’s main bet?', 'Profits will catch up', ['Dividends will soar every year', 'Debt will vanish', 'Prices are fixed'], 'High multiples shrink if profits grow as hoped.'),
  xc(3, 'A', 'EPS is $5 and the P/E rises from 8 to 10. By how much does the price rise?', 'diff', [50, 40], 'usd', [2, 5, 90], ok => `Price goes from $40 (8 × $5) to $50 (10 × $5), up ${ok}.`),
  x(3, 'F', 'concept', 'How do value investors earn while they wait?', 'From profits and dividends', ['From taxes', 'From splits', 'From fees'], 'Steady earnings and dividends reward patience.'),
  x(4, 'F', 'concept', 'What is a factor fund?', 'A fund picking stocks by traits', ['A savings account', 'A single stock', 'A bond ladder'], 'It selects or weights shares by traits such as value.'),
  x(4, 'N', 'reasoning', 'Why read a style fund’s rules?', 'Definitions vary by provider', ['All funds are identical in practice', 'Rules are secret', 'It lowers fees'], 'Different rules mean different holdings and results.'),
  xc(5, 'A', 'Expected EPS is $3 and the P/E falls from 35 to 25. What is the new price?', 'product', [3, 25], 'usd2', [105, 28, 35], ok => `Multiply EPS by the new P/E: $3 × 25 = ${ok}.`),
  x(5, 'A', 'scenario', 'Rates jump and growth shares slide with no company news. Why?', 'Distant profits are worth less', ['The firms failed', 'Dividends were cut', 'Shares split'], 'Higher rates shrink the present value of far-future profits.'),
  x(6, 'F', 'concept', 'What usually causes a value trap?', 'Earnings keep shrinking', ['Earnings that keep rising each year', 'A share split', 'A new dividend'], 'Falling earnings keep a cheap share falling.'),
  xc(6, 'A', 'EPS fell from $5 to $3 over three years. What is the percent change?', 'pctChange', [5, 3], 'pct1', [-2, 66.7, -66.7], ok => `Change ÷ start: (3 − 5) ÷ 5 = ${ok} over three years.`),
  xc(7, 'A', 'A share has a P/E of 20 and growth of 20%. What is its PEG?', 'ratio', [20, 20], 'num1', [400, 40, 0], ok => `Divide the P/E by growth: 20 ÷ 20 = ${ok}, a typical GARP level.`),
  x(7, 'N', 'reasoning', 'Why does GARP also check quality?', 'Cheap growth can hide risks', ['Quality sets prices', 'It is required by law', 'Growth needs no checks'], 'Debt or weak returns can undermine apparently cheap growth.'),
  x(8, 'A', 'scenario', 'Growth beat value for five years; Lee moves all-in to growth. What is the risk?', 'Leadership may change', ['None at all, growth must win', 'Value is illegal', 'None'], 'Chasing a long winning run often ends badly.'),
  x(8, 'F', 'concept', 'Which conditions can tend to favor value stocks?', 'Rising rates and recovery', ['Falling rates only', 'No economy at all', 'Zero inflation always'], 'Value firms earn more of their profit now and include cyclical sectors.'),
  xc(9, 'A', 'A 60/40 mix has P/Es of 30 and 12. What is the weighted P/E?', 'weighted', [[[60, 30], [40, 12]]], 'num1', [21, 42, 24], ok => `Weight each: 0.6 × 30 + 0.4 × 12 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why rebalance a style blend?', 'To stop drift toward winners', ['To raise fees', 'To avoid all losses', 'To chase returns'], 'Rebalancing keeps the mix at its target.'),
  x(10, 'A', 'scenario', 'A share grows faster than the market at a lower P/E. Which label fits?', 'Blend, leaning GARP', ['Pure value', 'Speculative growth stock', 'Value trap'], 'Above-average growth at a below-average multiple is a GARP-style blend.'),
  x(10, 'N', 'reasoning', 'Whatever a share’s style, what is the key question?', 'Is price below value?', ['Is the label popular?', 'Did it rise last week?', 'Is the CEO famous?'], 'Good investing comes down to paying less than estimated worth.')
];

module.exports = {unit: 36, tier: 'compact', status: 'complete', title: 'Growth Stocks and Value Stocks', lessons, exam, sources: SRC};
