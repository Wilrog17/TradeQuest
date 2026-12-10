/* Unit 18: Real Estate and REITs (compact tier).
   Facts checked 2026-12-10:
   - REITs own, and typically operate, income-producing real estate or related assets; to qualify, a REIT must distribute
     at least 90% of its taxable income to shareholders as dividends; REIT dividends are generally taxed as ordinary
     income rather than at the lower qualified-dividend rates (Investor.gov publicly traded REITs bulletin, REITs page).
   - REITs may be publicly traded on an exchange, public but non-traded, or private (Investor.gov REITs page).
   - Non-traded REITs are illiquid, often have high up-front fees, can be hard to value, and may pay distributions from
     offering proceeds and borrowings (Investor.gov non-traded REITs bulletin).
   Property prices, rents, rates and yields in examples are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('reits', 'reitBasics', 'nonTradedReits', 'rateRisk', 'risk', 'alloc', 'brackets', 'etf');

const lessons = [
{
  title: 'Real Estate as an Asset Class', level: 'Foundational', minutes: 8,
  objectives: ['Describe the main types of real estate.', 'Name the two sources of real estate returns.', 'Explain what sets real estate apart from stocks and bonds.'],
  intro: 'Real estate is one of the largest stores of wealth in the world. Homes, apartment buildings, offices, warehouses and shopping centers all produce value for their owners. Understanding how property earns money is the starting point for both direct ownership and REITs.',
  sections: [
    {h: 'Types of property', blocks: [
      {p: '**Residential** real estate includes houses, condominiums and apartment buildings. **Commercial** real estate includes offices, stores, warehouses, hotels and data centers. Some investors also own land or farmland. Each type has its own drivers: apartments depend on population and jobs, offices on how many people work in them, warehouses on shipping and trade.'},
      {table: {head: ['Type', 'Examples', 'What drives demand'], rows: [['Residential', 'Houses, apartments', 'Population, jobs, incomes'], ['Office', 'Office towers', 'Employment and work habits'], ['Retail', 'Shopping centers', 'Consumer spending'], ['Industrial', 'Warehouses', 'Trade and shipping'], ['Specialty', 'Data centers, hotels', 'Technology use, travel']]}}
    ]},
    {h: 'How property earns a return', blocks: [
      {p: 'Real estate can earn money two ways: **income**, mainly rent paid by tenants, and **appreciation**, a rise in the property’s value. Unlike a stock, a building is a physical asset that needs maintenance, insurance and taxes, and it can sit empty. Property is also **illiquid**: selling can take months and cost a meaningful share of the price in commissions and fees. Each property is unique, so prices are estimates until a sale happens. These features make direct ownership lumpy, slow and hands-on compared with buying a fund.'},
      chk('What are the two main sources of real estate returns?', 'Rent and appreciation', ['Coupons and dividends', 'Margin and leverage', 'Fees and markups'], ['Coupons belong to bonds; property earns rent.', 'Margin and leverage magnify returns but are not sources.', 'Fees and markups are costs, not returns.'], 'Property earns income from tenants and can gain value over time.')
    ]}
  ],
  terms: [['Residential real estate', 'Property where people live.'], ['Commercial real estate', 'Property used by businesses.'], ['Appreciation', 'A rise in an asset’s value.']],
  recap: ['Real estate is residential or commercial.', 'Returns come from rent and appreciation.', 'Property is illiquid and costly to own and sell.'],
  sources: [SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'Which is commercial real estate?', 'A warehouse', ['A family’s own house', 'A government bond', 'A savings deposit'], 'Warehouses are business property, part of commercial real estate.'),
    q('F', 'concept', 'Why is real estate called illiquid?', 'It is slow to sell', ['It pays no rent at all', 'It trades every second', 'It is always insured'], 'Selling property can take months and costs a lot.'),
    c('A', 'A building bought for $400,000 sells for $460,000. What is the percent gain?', 'pctChange', [400000, 460000], 'pct1', [60, 13, 6], ok => `Divide the $60,000 gain by $400,000: 60,000 ÷ 400,000 = ${ok}.`),
    c('A', 'A property earns $1,500 a month in rent. What is the yearly rent?', 'perYear', [1500, 12], 'usd', [1500, 15000, 180], ok => `Multiply monthly rent by 12: 1,500 × 12 = ${ok}.`),
    q('A', 'scenario', 'An office building loses tenants as remote work grows. What return falls first?', 'Rental income', ['Coupon payments', 'Fund dividends', 'Bank interest'], 'Fewer tenants means less rent coming in.'),
    q('A', 'scenario', 'Jo must sell a house quickly for cash. What problem may arise?', 'A lower price or delay', ['Instant sale at any price', 'Guaranteed profit', 'No selling costs'], 'Illiquid assets may need price cuts to sell fast.'),
    q('N', 'reasoning', 'Why are property values estimates until a sale?', 'Each property is unique', ['Prices are set by law', 'Buildings trade hourly', 'Rent is always fixed'], 'Without frequent trades of identical units, value is uncertain.'),
    q('N', 'reasoning', 'Why does owning a building take more work than owning a fund?', 'It needs upkeep and tenants', ['Funds need repairs', 'Buildings run themselves', 'Funds collect rent'], 'Physical property needs maintenance, management and tenants.')
  ]
},
{
  title: 'Owning Rental Property', level: 'Analytical', minutes: 9,
  objectives: ['List the costs of owning a rental.', 'Calculate net operating income.', 'Explain vacancy and maintenance risks.'],
  intro: 'Owning a rental property can look simple: collect rent, pay the mortgage, keep the difference. In practice, rent is uncertain and costs are many. Running the numbers honestly is what separates a sound rental from a costly mistake.',
  sections: [
    {h: 'Income and costs', blocks: [
      {p: 'A rental’s income is rent, reduced by **vacancy**, the time units sit empty between tenants. Its operating costs include property taxes, insurance, repairs and maintenance, property management, utilities the owner pays and an allowance for big future items like a roof. Income minus operating costs, before any mortgage payment, is **net operating income (NOI)**. Subtracting the mortgage payment from NOI gives the owner’s **cash flow**.'},
      {calc: {title: 'Worked example: a rental’s yearly numbers (fictional)', given: ['Rent: $2,000 a month. Vacancy: 5%. Operating costs: $8,400 a year. Mortgage payments: $10,800 a year.'], steps: ['Possible rent: 2,000 × 12 = $24,000.', 'Less vacancy: 24,000 × 0.95 = $22,800.', 'NOI: 22,800 − 8,400 = $14,400.', 'Cash flow: 14,400 − 10,800 = $3,600.'], result: 'The property brings in $3,600 a year after all costs and the mortgage.'}}
    ]},
    {h: 'What can go wrong', blocks: [
      {p: 'A long vacancy, a tenant who stops paying or a major repair can turn a small positive cash flow negative. Landlords also take on legal duties, time demands and the risk of having much of their wealth tied up in one property in one neighborhood. Many new landlords underestimate repairs and vacancy. Building a cash reserve and using conservative estimates are common protections.'},
      chk('What is subtracted from NOI to get the owner’s cash flow?', 'Mortgage payments', ['Rent received', 'Vacancy allowance', 'Appreciation'], ['Rent is part of income, not something subtracted after NOI.', 'Vacancy is already counted before NOI.', 'Appreciation is a change in value, not a payment.'], 'NOI is before financing; cash flow is what remains after the mortgage.')
    ]}
  ],
  terms: [['Vacancy', 'Time a unit sits empty without rent.'], ['Net operating income (NOI)', 'Rental income minus operating costs, before financing.'], ['Operating costs', 'Taxes, insurance, repairs and management for a property.']],
  recap: ['NOI = income after vacancy − operating costs.', 'Cash flow = NOI − mortgage payments.', 'Vacancies and repairs are major risks.'],
  sources: [SRC.reitBasics, SRC.risk],
  quiz: [
    q('F', 'concept', 'Does net operating income include the mortgage payment?', 'No', ['Yes, always', 'Only for REITs', 'Only for houses'], 'NOI is measured before any financing costs.'),
    q('F', 'concept', 'What is vacancy?', 'Time units sit empty', ['A type of mortgage', 'A tax refund', 'A dividend'], 'Vacancy is lost rent while units have no tenant.'),
    c('A', 'A unit could rent for $18,000 a year with 10% vacancy. What rent is expected?', 'product', [18000, 0.9], 'usd', [1800, 19800, 16000], ok => `Keep 90% of possible rent: 18,000 × 0.90 = ${ok}.`),
    c('A', 'Rent after vacancy is $30,000 and operating costs $11,500. What is NOI?', 'diff', [30000, 11500], 'usd', [41500, 11500, 30000], ok => `Subtract operating costs from income: 30,000 − 11,500 = ${ok}.`),
    c('A', 'NOI is $12,000 and mortgage payments are $13,200. What is cash flow?', 'cashFlow', [12000, 13200], 'usd', [1200, 25200, 13200], ok => `Subtract the mortgage from NOI: 12,000 − 13,200 = ${ok}.`),
    q('A', 'scenario', 'Ben’s rental needs a $9,000 roof with $3,000 in reserves. What risk hit?', 'Large repair costs', ['Rising appreciation', 'Lower property taxes', 'Too much rent'], 'Big repairs can exceed reserves and wipe out a year’s cash flow.'),
    q('N', 'reasoning', 'Why use conservative estimates for a rental?', 'Costs are often underestimated', ['Rent is guaranteed by tenants', 'Repairs are always free for owners', 'Vacancy never happens in good areas'], 'Optimistic numbers hide risks that often show up later.'),
    q('N', 'reasoning', 'Why can one rental be a concentrated bet?', 'Wealth sits in one place', ['It holds many stocks', 'It is a bond', 'It is insured fully'], 'One property in one area carries local risks with no spreading.')
  ]
},
{
  title: 'Measuring Property Returns', level: 'Analytical', minutes: 9,
  objectives: ['Calculate a capitalization rate.', 'Calculate cash-on-cash return.', 'Use these measures to compare properties.'],
  intro: 'Two buildings with different prices and rents are hard to compare at a glance. Investors use a few simple ratios to put them on the same footing. They are starting points for judgment, not complete answers.',
  sections: [
    {h: 'Cap rate', blocks: [
      {p: 'The **capitalization rate**, or cap rate, divides net operating income by the property’s price or value. It shows the yearly income a property produces as a percent of its price, ignoring financing. A higher cap rate means more income for each dollar paid, but it often comes with more risk: an older building, a weaker location or less reliable tenants. A lower cap rate often reflects a more desirable, stable property, or buyers expecting rents to grow.'},
      {calc: {title: 'Worked example: cap rate (fictional)', given: ['NOI: $36,000 a year. Price: $600,000.'], steps: ['Cap rate: 36,000 ÷ 600,000 = 6%.'], result: 'The property earns 6% of its price each year before financing.'}}
    ]},
    {h: 'Cash-on-cash return', blocks: [
      {p: 'Most buyers use a mortgage, so they also look at **cash-on-cash return**: the yearly cash flow after the mortgage divided by the cash they actually invested, such as the down payment and closing costs. It shows the return on the owner’s own money for one year. Neither measure includes appreciation or the costs of selling, and both rely on estimates of rent and costs, so a careful investor checks the assumptions behind them.'},
      {table: {head: ['Measure (fictional)', 'Building A', 'Building B'], rows: [['Price', '$500,000', '$800,000'], ['NOI', '$35,000', '$44,000'], ['Cap rate', '7.0%', '5.5%'], ['Notes', 'Older, higher vacancy', 'Newer, long leases']]}},
      chk('Which measure ignores financing?', 'Cap rate', ['Cash-on-cash return', 'Mortgage rate', 'Down payment'], ['Cash-on-cash return uses cash flow after the mortgage.', 'A mortgage rate is a financing term, not a return measure.', 'A down payment is cash invested, not a measure.'], 'Cap rate uses NOI, which is measured before any mortgage.')
    ]}
  ],
  terms: [['Capitalization rate', 'NOI divided by property price.'], ['Cash-on-cash return', 'Yearly cash flow divided by the cash invested.'], ['Closing costs', 'Fees paid when a property purchase is completed.']],
  recap: ['Cap rate = NOI ÷ price.', 'Cash-on-cash = cash flow ÷ cash invested.', 'Higher yields often mean higher risk.'],
  sources: [SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'How is a cap rate calculated?', 'NOI divided by price', ['Rent times twelve', 'Price minus mortgage', 'Taxes divided by rent'], 'The cap rate shows NOI as a percent of price.'),
    q('F', 'concept', 'What does cash-on-cash return divide cash flow by?', 'Cash invested', ['The full price', 'The yearly rent', 'The loan balance'], 'It measures the yearly return on the owner’s own money.'),
    c('A', 'A building has $42,000 NOI and costs $700,000. What is its cap rate?', 'pctOf', [42000, 700000], 'pct1', [16.7, 0.6, 42], ok => `Divide NOI by price: 42,000 ÷ 700,000 = ${ok}.`),
    c('A', 'A $300,000 property earns $15,000 NOI. What is its cap rate?', 'pctOf', [15000, 300000], 'pct1', [20, 0.5, 15], ok => `Divide NOI by price: 15,000 ÷ 300,000 = ${ok}.`),
    c('A', 'Cash flow is $4,800 a year on $80,000 invested. What is the cash-on-cash return?', 'pctOf', [4800, 80000], 'pct1', [16.7, 0.6, 48], ok => `Divide cash flow by cash invested: 4,800 ÷ 80,000 = ${ok}.`),
    q('A', 'scenario', 'Building X has a 9% cap rate; Building Y 5%. What should Eva check?', 'Why X yields more', ['Only the higher rate', 'Only paint colors', 'Nothing more'], 'A high cap rate often signals higher risk worth investigating.'),
    q('N', 'reasoning', 'Why can a low cap rate still be attractive?', 'Stability or expected growth', ['Lower income is always better', 'Cap rates are fixed', 'It includes appreciation'], 'Buyers may accept lower income for safer tenants or rising rents.'),
    q('N', 'reasoning', 'What does neither cap rate nor cash-on-cash include?', 'Appreciation and selling costs', ['The rent collected from tenants', 'The property’s operating costs', 'The net operating income itself'], 'Both are one-year income measures and leave out value changes.')
  ]
},
{
  title: 'Leverage in Real Estate', level: 'Analytical', minutes: 9,
  objectives: ['Explain how mortgages create leverage.', 'Calculate the effect of leverage on equity.', 'Describe how leverage magnifies losses.'],
  intro: 'Most property is bought with borrowed money. A mortgage lets an investor control a large asset with a smaller down payment, which can magnify gains. The same math magnifies losses, which is how many owners have lost everything in falling markets.',
  sections: [
    {h: 'How leverage works', blocks: [
      {p: 'When you buy a property with a mortgage, your **equity** is the value minus what you owe. Because the loan stays the same when prices change, any change in value hits your equity in full. With 20% down, a 10% rise in value is a 50% rise in equity before costs, and a 10% fall is a 50% loss. A 20% fall can wipe out the equity entirely, leaving an owner who owes as much as the property is worth.'},
      {calc: {title: 'Worked example: leverage both ways (fictional)', given: ['Price: $400,000. Down payment: $80,000. Loan: $320,000.'], steps: ['Value rises 10% to $440,000: equity is 440,000 − 320,000 = $120,000, up 50%.', 'Value falls 10% to $360,000: equity is 360,000 − 320,000 = $40,000, down 50%.'], result: 'A 10% price move becomes a 50% change in equity, before costs.'}}
    ]},
    {h: 'The risks of borrowing', blocks: [
      {p: 'Leverage also brings required payments. If rent falls or a unit sits empty, the mortgage is still due, and missed payments can lead to foreclosure. Owners who owe more than the property is worth may be unable to sell or refinance. Rising interest rates can raise payments on adjustable loans. Lower leverage and cash reserves reduce these risks, at the cost of smaller potential gains.'},
      chk('With 20% down, roughly what price fall wipes out the owner’s equity?', '20%', ['5%', '50%', '100%'], ['A 5% fall reduces equity by a quarter, not all of it.', 'Equity is gone well before a 50% fall.', 'Equity disappears long before a total loss.'], 'With 20% down, a 20% price fall leaves value equal to the loan, so equity is zero.')
    ]}
  ],
  terms: [['Equity', 'Property value minus the loan balance.'], ['Leverage', 'Using borrowed money to control a larger asset.'], ['Foreclosure', 'A lender taking a property after missed payments.']],
  recap: ['Equity = value − loan.', 'Leverage magnifies gains and losses on equity.', 'Required payments continue even if rent stops.'],
  sources: [SRC.risk, SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'How is equity in a property calculated?', 'Value minus loan', ['Rent minus taxes', 'Loan minus value', 'Price times rate'], 'Equity is what the owner would keep if the property sold at its value.'),
    q('F', 'concept', 'What can happen after repeated missed mortgage payments?', 'Foreclosure', ['A rent increase', 'A tax refund', 'A higher cap rate'], 'Lenders can take a property when payments are not made.'),
    c('A', 'A $250,000 property has a $200,000 loan. What is the equity?', 'diff', [250000, 200000], 'usd', [450000, 200000, 25000], ok => `Subtract the loan from value: 250,000 − 200,000 = ${ok}.`),
    c('A', 'Equity rises from $60,000 to $90,000. What is the percent change in equity?', 'pctChange', [60000, 90000], 'pct1', [30, 33.3, 150], ok => `Divide the $30,000 gain by $60,000: 30,000 ÷ 60,000 = ${ok}.`),
    c('A', 'A $500,000 home with a $450,000 loan falls 6%. What is the equity now?', 'diff', [470000, 450000], 'usd', [50000, 30000, 470000], ok => `Value falls to 500,000 × 0.94 = $470,000; less the loan, equity is ${ok}.`),
    q('A', 'scenario', 'Rent stops for three months but the mortgage is still due. What risk is this?', 'Payment risk from leverage', ['Appreciation risk', 'Dividend risk', 'Currency risk'], 'Borrowing creates fixed payments that continue regardless of rent.'),
    q('N', 'reasoning', 'Why does leverage magnify equity changes?', 'The loan stays fixed', ['The loan rises with value', 'Rent covers losses', 'Equity is insured'], 'All value changes fall on the owner’s smaller equity stake.'),
    q('N', 'reasoning', 'What is the trade-off of a bigger down payment?', 'Less risk, smaller magnified gains', ['More risk and larger magnified gains', 'No change at all to risk or return', 'Guaranteed returns on the equity'], 'Lower leverage reduces both the upside and the danger.')
  ]
},
{
  title: 'What REITs Are', level: 'Foundational', minutes: 8,
  objectives: ['Define a real estate investment trust.', 'State the 90% distribution requirement.', 'Explain why REITs appeal to income investors.'],
  intro: 'Most people cannot buy an office tower or a portfolio of warehouses. Real estate investment trusts let investors own a slice of large, income-producing property portfolios as easily as buying a stock.',
  sections: [
    {h: 'A company that owns property', blocks: [
      {p: 'A **real estate investment trust (REIT)** is a company that owns, and typically operates, income-producing real estate or related assets such as mortgages. REITs may own apartments, offices, shopping centers, warehouses, data centers, cell towers, hotels and more. Investors buy shares and receive a share of the income. Publicly traded REITs are listed on stock exchanges, so investors can buy and sell them during market hours like other stocks.'},
      {p: 'To qualify as a REIT under U.S. tax law, a company must, among other rules, distribute at least **90%** of its taxable income to shareholders as dividends. In return, the REIT generally does not pay corporate income tax on the income it distributes.'}
    ]},
    {h: 'Why investors use them', blocks: [
      {p: 'REITs give access to large, diversified property portfolios with small amounts of money, professional management and, for listed REITs, daily liquidity. Because they pay out most of their income, many REITs offer relatively high dividend yields. The flip side is that they keep little profit to reinvest, so growth often depends on raising new money by issuing shares or borrowing.'},
      {calc: {title: 'Worked example: a REIT dividend yield (fictional)', given: ['Share price: $40. Yearly dividends: $1.80 a share.'], steps: ['Yield: 1.80 ÷ 40 = 4.5%.'], result: 'The REIT pays 4.5% of its price in dividends each year.'}},
      chk('What share of taxable income must a REIT distribute to qualify?', 'At least 90%', ['At least 10%', 'Exactly 50%', 'None of it'], ['10% is far below the requirement.', 'The rule is at least 90%, not exactly half.', 'Distributing nothing would fail the REIT rules.'], 'REITs must pay out at least 90% of taxable income as dividends.')
    ]}
  ],
  terms: [['REIT', 'A company that owns, and typically operates, income-producing real estate.'], ['Distribution requirement', 'The rule that REITs pay out at least 90% of taxable income.'], ['Dividend yield', 'Yearly dividends as a percent of share price.']],
  recap: ['REITs own income-producing property.', 'They must distribute at least 90% of taxable income.', 'Listed REITs trade like stocks.'],
  sources: [SRC.reits, SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'What does a REIT typically own?', 'Income-producing real estate', ['Only gold bars', 'Only Treasury bills', 'Only startup shares'], 'REITs own and usually operate property that produces income.'),
    q('F', 'concept', 'Where do publicly traded REITs trade?', 'On stock exchanges', ['Only at banks', 'Only through the IRS', 'Nowhere at all'], 'Listed REIT shares trade like other stocks.'),
    c('A', 'A REIT trades at $25 and pays $1.20 a year. What is its dividend yield?', 'dividendYield', [1.2, 25], 'pct1', [20.8, 1.2, 0.5], ok => `Divide the dividend by the price: 1.20 ÷ 25 = ${ok}.`),
    c('A', 'A REIT has $50 million of taxable income. What is the minimum it must distribute?', 'share', [50000000, 90], 'usd', [5000000, 50000000, 40000000], ok => `Multiply income by 90%: 90% × 50 million = ${ok}.`),
    q('A', 'scenario', 'Kim has $500 and wants exposure to office buildings. What fits?', 'A listed REIT', ['Buying an office tower', 'A gold futures contract', 'A savings bond'], 'REIT shares make property exposure possible with small amounts.'),
    q('A', 'scenario', 'A REIT wants to buy more buildings but keeps little profit. How might it pay?', 'Issue shares or borrow', ['Skip all dividends forever', 'Print money', 'Ask the IRS'], 'With most income paid out, growth usually needs outside money.'),
    q('N', 'reasoning', 'Why do REITs often have high dividend yields?', 'They must pay out most income', ['They are really a kind of bond', 'Their dividends are insured by the FDIC', 'They have no operating costs at all'], 'The 90% rule sends most taxable income to shareholders.'),
    q('N', 'reasoning', 'Why do REITs generally avoid corporate income tax on distributed income?', 'They pass income to shareholders', ['They earn no income from property', 'They are regulated as banks', 'Corporate tax does not apply to any firm'], 'Distributed income is taxed in shareholders’ hands instead.')
  ]
},
{
  title: 'Types of REITs', level: 'Foundational', minutes: 8,
  objectives: ['Distinguish equity and mortgage REITs.', 'Compare listed, non-traded and private REITs.', 'Recognize property sectors within REITs.'],
  intro: 'Not all REITs are alike. Some own buildings, some own loans, and some are not traded on any exchange. These differences change how REITs earn money, how risky they are and how easily you can sell them.',
  sections: [
    {h: 'What they hold', blocks: [
      {p: '**Equity REITs** own and operate properties and earn mainly rent. **Mortgage REITs** provide financing for real estate by owning mortgages or mortgage-backed securities and earn mainly interest; they often use substantial borrowing and are especially sensitive to interest rates. Some REITs combine both. Equity REITs also specialize by **sector**: residential, office, retail, industrial, health care, self-storage, data centers and more, each with its own drivers.'},
      {table: {head: ['Kind', 'Earns mainly', 'Key risk'], rows: [['Equity REIT', 'Rent', 'Vacancies, property values'], ['Mortgage REIT', 'Interest on loans', 'Interest rates, borrowing'], ['Listed REIT', 'Trades on an exchange', 'Price swings'], ['Non-traded REIT', 'Not exchange traded', 'Hard to sell, high fees'], ['Private REIT', 'Sold privately', 'Less disclosure']]}}
    ]},
    {h: 'How they are offered', blocks: [
      {p: '**Publicly traded REITs** are registered with the SEC and listed on exchanges, so prices are visible and shares are easy to sell. **Public non-traded REITs** are registered with the SEC but not listed, so they are much harder to sell and value. **Private REITs** are not registered and are generally sold only to certain investors, with less disclosure. For most individual investors, listed REITs or REIT index funds are the most transparent and liquid choice.'},
      chk('Which kind of REIT earns mainly interest?', 'A mortgage REIT', ['An equity REIT', 'A self-storage REIT', 'An office REIT'], ['Equity REITs earn mainly rent from properties.', 'Self-storage REITs are equity REITs earning rent.', 'Office REITs are equity REITs earning rent.'], 'Mortgage REITs own loans and securities that pay interest.')
    ]}
  ],
  terms: [['Equity REIT', 'A REIT that owns and operates properties.'], ['Mortgage REIT', 'A REIT that owns real estate loans or mortgage securities.'], ['Non-traded REIT', 'An SEC-registered REIT not listed on an exchange.']],
  recap: ['Equity REITs earn rent; mortgage REITs earn interest.', 'REITs specialize by property sector.', 'Listed REITs are the most liquid and transparent.'],
  sources: [SRC.reitBasics, SRC.reits],
  quiz: [
    q('F', 'concept', 'What does an equity REIT earn mainly?', 'Rent', ['Interest', 'Royalties', 'Coupons'], 'Equity REITs own properties and collect rent.'),
    q('F', 'concept', 'Which REITs are registered but not listed?', 'Public non-traded REITs', ['Listed REITs', 'Private REITs', 'REIT index funds'], 'They are SEC-registered but do not trade on an exchange.'),
    c('A', 'A REIT fund holds 30% industrial (+12%) and 70% office (−4%). What is its return?', 'weighted', [[[30, 12], [70, -4]]], 'pct1', [8, 4, -1.2], ok => `0.30 × 12% + 0.70 × −4% = 3.6% − 2.8% = ${ok}.`),
    q('A', 'scenario', 'Interest rates jump and Sam’s mortgage REIT falls sharply. Why is that likely?', 'Rate sensitivity', ['Tenants left', 'Gold fell', 'A dividend rise'], 'Mortgage REITs are especially sensitive to interest rates.'),
    q('A', 'scenario', 'Tia wants REIT exposure she can sell any trading day. Which fits?', 'A listed REIT', ['A non-traded REIT', 'A private REIT', 'A rental house'], 'Listed REITs trade on exchanges during market hours.'),
    q('A', 'scenario', 'Data center REITs rise while office REITs fall. What does this show?', 'Sectors differ', ['All REITs match', 'The data is wrong', 'REITs are bonds'], 'Each property sector has its own demand drivers.'),
    q('N', 'reasoning', 'Why do private REITs carry extra risk for individuals?', 'Less disclosure', ['They trade hourly', 'They are FDIC insured', 'They hold no property'], 'Private REITs are not registered and provide less information.'),
    q('N', 'reasoning', 'Why are mortgage REITs often more volatile?', 'Heavy borrowing and rate exposure', ['They own no assets of any kind', 'Their rents are fixed by long leases', 'They pay no dividends to shareholders'], 'Borrowing magnifies the effect of rate changes on their values.')
  ]
},
{
  title: 'REIT Dividends and Taxes', level: 'Analytical', minutes: 8,
  objectives: ['Explain how REIT dividends are generally taxed.', 'Compare after-tax income across holdings.', 'Choose suitable accounts for REITs.'],
  intro: 'REIT dividends can look generous, but how they are taxed affects what investors keep. Knowing the tax treatment helps you compare REITs fairly with other income investments and decide where to hold them.',
  sections: [
    {h: 'How REIT dividends are taxed', blocks: [
      {p: 'Because REITs generally avoid corporate tax on the income they distribute, their dividends are generally taxed to shareholders as **ordinary income**, at the investor’s regular income tax rate, rather than at the lower rates that apply to many other corporate “qualified” dividends. Some REIT distributions may be classified differently, such as capital gains or return of capital, and current tax rules can include deductions that change the result, so investors should check their tax forms and current IRS guidance.'},
      {calc: {title: 'Worked example: after-tax income (fictional rates)', given: ['$2,000 of REIT dividends taxed at a 22% ordinary rate. $2,000 of qualified dividends taxed at 15%.'], steps: ['REIT: 2,000 × (1 − 0.22) = $1,560 kept.', 'Qualified: 2,000 × (1 − 0.15) = $1,700 kept.'], result: 'Equal dividends can leave different amounts after tax.'}}
    ]},
    {h: 'Where to hold REITs', blocks: [
      {p: 'Because their dividends are often taxed at higher ordinary rates, some investors prefer to hold REITs in tax-advantaged accounts such as IRAs or 401(k) plans, where yearly dividends are not taxed as they are paid. In a taxable account, the after-tax yield is what matters for comparing REITs with bonds or dividend stocks. Tax rules change, and individual situations differ, so this is a general idea, not advice for any one person.'},
      chk('How are most REIT dividends generally taxed?', 'As ordinary income', ['They are tax-free', 'At 0% always', 'As gifts'], ['REIT dividends are generally taxable.', 'No rule sets a 0% rate for all REIT dividends.', 'Dividends are investment income, not gifts.'], 'Most REIT dividends do not qualify for the lower qualified-dividend rates.')
    ]}
  ],
  terms: [['Ordinary income', 'Income taxed at regular income tax rates.'], ['Qualified dividend', 'A dividend eligible for lower tax rates.'], ['Return of capital', 'A distribution treated as a return of the investor’s own money.']],
  recap: ['Most REIT dividends are taxed as ordinary income.', 'Compare after-tax yields across holdings.', 'Tax-advantaged accounts can shelter REIT dividends.'],
  sources: [SRC.reits, SRC.brackets],
  quiz: [
    q('F', 'concept', 'Which dividends often get lower tax rates?', 'Qualified dividends', ['Most REIT dividends', 'All interest income', 'Wages'], 'Qualified dividends can be taxed at lower rates than ordinary income.'),
    q('F', 'concept', 'Where are yearly REIT dividends not taxed as paid?', 'In an IRA or 401(k)', ['In a taxable account', 'In a checking account', 'In a wallet'], 'Tax-advantaged accounts defer or avoid tax on yearly dividends.'),
    c('A', '$3,000 of REIT dividends are taxed at 24%. How much tax is owed?', 'share', [3000, 24], 'usd', [2280, 7200, 240], ok => `Multiply dividends by the rate: 24% × 3,000 = ${ok}.`),
    c('A', 'A REIT yields 5% and is taxed at 22%. What is the after-tax yield?', 'product', [5, 0.78], 'pct1', [1.1, 6.4, 4.8], ok => `Keep 78% of the yield: 5% × 0.78 = ${ok}.`),
    q('A', 'scenario', 'Ray’s REIT form shows part of a payout as return of capital. What should he do?', 'Check the tax treatment', ['Ignore the form', 'Report it all as wages', 'Assume no tax ever'], 'Different distribution types are taxed differently.'),
    q('A', 'scenario', 'Mia compares a 5% REIT with a 4.2% qualified-dividend stock in a taxable account. What matters?', 'After-tax yields', ['Only the 5% figure', 'Logo colors', 'Ticker length'], 'Different tax treatment can narrow or reverse the gap.'),
    q('N', 'reasoning', 'Why are REIT dividends usually taxed as ordinary income?', 'The REIT skipped corporate tax', ['REITs are taxed the same as banks', 'Their dividends count as personal gifts', 'All property income is tax-free by law'], 'Income passes through untaxed at the company, so it is taxed at regular rates.'),
    q('N', 'reasoning', 'Why is REIT tax guidance general, not personal?', 'Rules and situations vary', ['Taxes never change', 'Everyone pays 0%', 'REITs set tax rates'], 'Tax laws change and depend on each person’s circumstances.')
  ]
},
{
  title: 'Non-Traded REITs and Their Risks', level: 'Analytical', minutes: 8,
  objectives: ['Explain the risks of non-traded REITs.', 'Recognize the effect of high up-front fees.', 'Spot distributions paid from capital.'],
  intro: 'Non-traded REITs are sometimes pitched as stable, high-yield property investments without stock market swings. Regulators warn that they carry serious risks: they are hard to sell, costly to buy and hard to value.',
  sections: [
    {h: 'Why regulators warn', blocks: [
      {p: 'Non-traded REITs do not trade on an exchange, so there is usually no easy way to sell. Investors may have to wait for a listing or liquidation that can be many years away, and share **redemption programs** are often limited and can be suspended. They often charge high **up-front fees** for sales commissions and offering costs, so less of each dollar is actually invested in property. Their share values may be estimated only occasionally, which can make prices look stable when they are simply not being measured.'},
      {calc: {title: 'Worked example: up-front fees (fictional)', given: ['$20,000 invested. Up-front fees: 10%.'], steps: ['Fees: 0.10 × 20,000 = $2,000.', 'Invested in property: 20,000 − 2,000 = $18,000.', 'Gain needed to get back to $20,000: 2,000 ÷ 18,000 ≈ 11.1%.'], result: 'The investment starts 10% behind before any property is bought.'}}
    ]},
    {h: 'Distributions are not always income', blocks: [
      {p: 'Some non-traded REITs pay distributions from offering proceeds or borrowing rather than from rental income. That can make a yield look attractive while it actually returns investors’ own money or adds debt. Before investing, read the prospectus, ask how distributions are funded, what fees apply and how and when you could sell. For most investors, listed REITs and REIT funds provide similar exposure with far more liquidity and lower costs.'},
      chk('A non-traded REIT pays a 7% distribution funded partly by borrowing. What is the concern?', 'The payout may not be sustainable', ['Borrowing guarantees safety', 'The yield is insured', 'There is no concern'], ['Borrowing to pay distributions adds debt, not safety.', 'REIT distributions are not insured.', 'Funding payouts with debt is a known warning sign.'], 'Payouts funded by borrowing or new investors’ money may not continue.')
    ]}
  ],
  terms: [['Redemption program', 'A limited way for a non-traded REIT to buy back shares.'], ['Up-front fees', 'Commissions and costs taken when shares are bought.'], ['Liquidation', 'Selling a fund’s assets and returning money to investors.']],
  recap: ['Non-traded REITs are hard to sell and value.', 'High up-front fees reduce what gets invested.', 'Distributions may come from capital or debt.'],
  sources: [SRC.nonTradedReits, SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'Why are non-traded REITs hard to sell?', 'No exchange listing', ['They trade every second', 'They are insured', 'They hold cash only'], 'Without a listing, there is usually no ready market for shares.'),
    q('F', 'concept', 'What can limit redemption programs?', 'Caps and suspensions', ['Federal insurance', 'Stock exchanges', 'Daily pricing'], 'Programs often limit buybacks and can be suspended.'),
    c('A', '$15,000 is invested with 9% up-front fees. How much goes into the investment?', 'product', [15000, 0.91], 'usd', [1350, 15000, 13500], ok => `Keep 91% after fees: 15,000 × 0.91 = ${ok}.`),
    c('A', 'After fees, $18,000 must grow back to $20,000. What percent gain is needed?', 'pctChange', [18000, 20000], 'pct1', [10, 2, 20], ok => `Divide the $2,000 shortfall by $18,000: 2,000 ÷ 18,000 = ${ok}.`),
    q('A', 'scenario', 'A salesperson says a non-traded REIT never drops in value. What is likely true?', 'Its value is rarely measured', ['It cannot lose money', 'It is FDIC insured', 'It trades daily'], 'Infrequent valuations can hide changes in value.'),
    q('A', 'scenario', 'Ali needs his money back in two years. Is a non-traded REIT suitable?', 'Probably not', ['Yes, it is liquid', 'Yes, it is insured', 'Yes, always'], 'Selling may not be possible for many years.'),
    q('N', 'reasoning', 'Why can distributions from offering proceeds mislead?', 'They return investors’ own money', ['They are profits earned from rents', 'They are grants from the government', 'They are interest paid on deposits'], 'Paying from new capital makes the yield look better than earnings support.'),
    q('N', 'reasoning', 'Why are listed REITs often a simpler choice?', 'More liquid and transparent', ['They never fall', 'They pay no fees', 'They avoid all tax'], 'Listed REITs trade daily with visible prices and lower costs.')
  ]
},
{
  title: 'Interest Rates and Real Estate', level: 'Analytical', minutes: 8,
  objectives: ['Explain how interest rates affect property values.', 'Explain why REIT prices react to rates.', 'Calculate a value change from a cap rate change.'],
  intro: 'Real estate is closely tied to interest rates. Rates affect what buyers can borrow, what returns investors demand and how REIT shares compare with bonds. When rates move sharply, property values and REIT prices often move too.',
  sections: [
    {h: 'Why rates matter', blocks: [
      {p: 'Higher interest rates raise mortgage payments, so buyers can afford less and borrowing costs rise for property owners. Investors also demand higher returns from property when safer investments like bonds pay more, which pushes **cap rates** up. Since value equals NOI divided by the cap rate, a higher cap rate with the same income means a lower value. REIT share prices often fall when rates rise sharply for the same reasons, though rents rising with a strong economy can offset some of the effect.'},
      {calc: {title: 'Worked example: cap rates and value (fictional)', given: ['NOI: $60,000. Cap rate rises from 5% to 6%.'], steps: ['Value at 5%: 60,000 ÷ 0.05 = $1,200,000.', 'Value at 6%: 60,000 ÷ 0.06 = $1,000,000.'], result: 'With the same income, the value fell about 16.7%.'}}
    ]},
    {h: 'Borrowing and refinancing', blocks: [
      {p: 'Many property owners and REITs borrow heavily. When loans come due, they must refinance at current rates. If rates have risen, interest costs climb and cash flow shrinks. Owners with large debts coming due during high-rate periods can be forced to sell. When reviewing a REIT, look at how much it borrows and when its debt matures, not just its dividend yield.'},
      chk('NOI stays the same and cap rates rise. What happens to property values?', 'They fall', ['They rise', 'They stay the same', 'They double'], ['Higher cap rates mean lower values for the same income.', 'Value changes when the cap rate changes.', 'Nothing in this change would double value.'], 'Value = NOI ÷ cap rate, so a higher cap rate lowers value.')
    ]}
  ],
  terms: [['Refinancing', 'Replacing an existing loan with a new one.'], ['Debt maturity', 'When a loan must be repaid or refinanced.'], ['Value from cap rate', 'Property value estimated as NOI divided by the cap rate.']],
  recap: ['Higher rates raise borrowing costs and cap rates.', 'Higher cap rates lower values for the same income.', 'Check REIT debt levels and maturities.'],
  sources: [SRC.rateRisk, SRC.reits],
  quiz: [
    q('F', 'concept', 'How is property value estimated from a cap rate?', 'NOI divided by cap rate', ['NOI times rent', 'Rent minus taxes', 'Price times NOI'], 'Dividing income by the cap rate gives an estimated value.'),
    q('F', 'concept', 'What happens to mortgage payments when rates rise?', 'They rise for new loans', ['They fall to zero', 'They are frozen', 'They become dividends'], 'Higher rates mean higher payments on new or adjustable loans.'),
    c('A', 'A property earns $48,000 NOI at a 6% cap rate. What is its value?', 'ratio', [48000, 0.06], 'usd', [288000, 480000, 2880], ok => `Divide NOI by the cap rate: 48,000 ÷ 0.06 = ${ok}.`),
    c('A', 'The same $48,000 NOI is valued at an 8% cap rate. What is the value?', 'ratio', [48000, 0.08], 'usd', [800000, 384000, 3840], ok => `Divide NOI by the cap rate: 48,000 ÷ 0.08 = ${ok}.`),
    c('A', 'A value falls from $1,000,000 to $800,000. What is the percent change?', 'pctChange', [1000000, 800000], 'pct1', [-25, 20, -2], ok => `Divide the change by the start: −200,000 ÷ 1,000,000 = ${ok}.`),
    q('A', 'scenario', 'A REIT must refinance much of its debt next year at higher rates. What is the risk?', 'Higher interest costs', ['Lower interest costs', 'Guaranteed growth', 'Tax-free gains'], 'Refinancing at higher rates reduces cash flow.'),
    q('N', 'reasoning', 'Why do higher bond yields push cap rates up?', 'Investors demand more return', ['Bonds pay rent', 'Rents fall to zero', 'Laws set cap rates'], 'When safer assets pay more, property must offer more to attract buyers.'),
    q('N', 'reasoning', 'Why can rising rents offset rising rates?', 'Higher NOI supports value', ['Rents lower NOI', 'Cap rates fall to zero', 'Loans disappear'], 'More income can balance some of the effect of higher cap rates.')
  ]
},
{
  title: 'Real Estate in a Portfolio', level: 'Analytical', minutes: 8,
  objectives: ['Compare direct property with REITs and REIT funds.', 'Consider how a home fits into net worth.', 'Size real estate within a diversified plan.'],
  intro: 'Real estate can play several roles: a place to live, a source of income or a slice of a diversified portfolio. Pulling the unit together helps you choose a route that fits your money, time and goals.',
  sections: [
    {h: 'Comparing the routes', blocks: [
      {table: {head: ['Route', 'Money needed', 'Liquidity', 'Diversification', 'Work'], rows: [['Rental property', 'High', 'Low', 'Low', 'High'], ['Single listed REIT', 'Low', 'High', 'Medium', 'Low'], ['REIT index fund', 'Low', 'High', 'High', 'Low'], ['Non-traded REIT', 'Medium', 'Low', 'Medium', 'Low']]}},
      {p: 'A REIT index fund gives broad property exposure across many sectors with low costs and daily liquidity. Rental property can offer control and leverage but demands money, time and concentrated risk. Note that broad stock index funds already include REITs, so many investors have some real estate exposure without trying.'}
    ]},
    {h: 'Your home and your plan', blocks: [
      {p: 'A home you live in is part of your **net worth**, but it differs from an investment property: it does not produce rent, and its costs, such as taxes, insurance and repairs, are part of living. Many homeowners already have a large share of their wealth in one property in one place. For them, adding more real estate may increase concentration rather than diversify. A sensible plan sizes real estate deliberately, considering the home, and keeps the rest of the portfolio broad.'},
      {calc: {title: 'Worked example: real estate share of net worth (fictional)', given: ['Home equity: $150,000. Investments: $90,000, of which $9,000 is in REIT funds.'], steps: ['Total: 150,000 + 90,000 = $240,000.', 'Real estate: 150,000 + 9,000 = $159,000.', 'Share: 159,000 ÷ 240,000 ≈ 66%.'], result: 'About two-thirds of this household’s net worth is in real estate.'}},
      chk('A homeowner has most of their wealth in their house. What does adding a rental do?', 'Raises concentration', ['Adds diversification', 'Removes all risk', 'Lowers leverage'], ['More property adds to an already large real estate share.', 'Real estate risk grows, not shrinks.', 'A rental usually adds a mortgage, increasing leverage.'], 'Another property concentrates wealth further in one asset class.')
    ]}
  ],
  terms: [['REIT index fund', 'A fund holding many REITs to track a real estate index.'], ['Home equity', 'A home’s value minus the mortgage owed.'], ['Concentration', 'Having a large share of wealth in one asset or area.']],
  recap: ['REIT funds give broad, liquid, low-cost exposure.', 'Your home is part of net worth but not an income asset.', 'Size real estate with your home in mind.'],
  sources: [SRC.alloc, SRC.reitBasics, SRC.etf],
  quiz: [
    q('F', 'concept', 'Which route gives broad real estate exposure with daily liquidity?', 'A REIT index fund', ['A single rental house', 'A non-traded REIT', 'A plot of farmland'], 'A REIT index fund holds many REITs and trades daily.'),
    q('F', 'concept', 'Do broad stock index funds include REITs?', 'Yes, usually', ['No, never', 'Only bond funds do', 'Only by law'], 'Listed REITs are part of many broad stock indexes.'),
    c('A', 'Home equity is $120,000 and other investments $80,000. What share is the home?', 'pctOf', [120000, 200000], 'pct1', [150, 40, 66.7], ok => `Divide home equity by the total: 120,000 ÷ 200,000 = ${ok}.`),
    c('A', 'A home is worth $350,000 with a $210,000 mortgage. What is the home equity?', 'diff', [350000, 210000], 'usd', [560000, 210000, 35000], ok => `Subtract the mortgage from value: 350,000 − 210,000 = ${ok}.`),
    q('A', 'scenario', 'Noah has $3,000 and wants real estate exposure across many sectors. What fits?', 'A REIT index fund', ['A rental duplex', 'A single office REIT', 'A non-traded REIT'], 'A REIT fund diversifies across sectors with a small amount.'),
    q('A', 'scenario', 'Lea wants control and is willing to manage tenants. Which route fits her?', 'Rental property', ['A REIT index fund', 'A Treasury bill', 'A money market fund'], 'Direct ownership gives control in exchange for time and risk.'),
    q('N', 'reasoning', 'Why is a primary home different from a rental investment?', 'It produces no rent', ['It is always liquid', 'It has no costs', 'It is a bond'], 'A home provides housing rather than income, with ongoing costs.'),
    q('N', 'reasoning', 'Why consider the home when sizing real estate holdings?', 'It may already be large', ['Homes are not assets', 'Homes pay dividends', 'Homes never change value'], 'A home can already make up much of a household’s wealth.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is residential real estate?', 'An apartment building', ['A warehouse', 'A data center', 'A shopping center'], 'Apartment buildings are places where people live.'),
  x(1, 'N', 'reasoning', 'Why is real estate costly to sell?', 'Commissions and fees', ['It is always free', 'Exchanges pay sellers', 'Taxes are refunded'], 'Selling property involves commissions, fees and time.'),
  xc(2, 'A', 'Rent after vacancy is $26,000 and operating costs are $9,800. What is NOI?', 'diff', [26000, 9800], 'usd', [35800, 9800, 26000], ok => `Subtract operating costs from income: 26,000 − 9,800 = ${ok}.`),
  x(2, 'A', 'scenario', 'A rental sits empty for four months. What falls?', 'Rental income', ['Mortgage payments', 'Property taxes', 'Insurance premiums'], 'Vacancy removes rent while costs continue.'),
  xc(3, 'A', 'A $900,000 building earns $63,000 NOI. What is its cap rate?', 'pctOf', [63000, 900000], 'pct1', [14.3, 0.7, 63], ok => `Divide NOI by price: 63,000 ÷ 900,000 = ${ok}.`),
  x(3, 'F', 'concept', 'Which measure uses cash flow after the mortgage?', 'Cash-on-cash return', ['Cap rate', 'NOI', 'Vacancy rate'], 'Cash-on-cash return divides after-mortgage cash flow by cash invested.'),
  xc(4, 'A', 'A $300,000 property has a $270,000 loan and falls 5%. What is the equity now?', 'diff', [285000, 270000], 'usd', [30000, 285000, 45000], ok => `Value falls to $285,000; less the $270,000 loan, equity is ${ok}.`),
  x(4, 'N', 'reasoning', 'Why does a small price drop hurt a highly leveraged owner badly?', 'Equity is small', ['The loan shrinks', 'Rent rises', 'Taxes fall'], 'The full drop falls on a thin slice of equity.'),
  x(5, 'F', 'concept', 'What must a REIT distribute to qualify?', 'At least 90% of taxable income', ['At least 10% of its yearly revenue', 'All of its buildings once a year', 'Nothing at all, if it is listed'], 'The 90% payout rule is a core REIT requirement.'),
  xc(5, 'A', 'A REIT trades at $60 and pays $2.70 a year. What is its dividend yield?', 'dividendYield', [2.7, 60], 'pct1', [22.2, 2.7, 0.5], ok => `Divide the dividend by the price: 2.70 ÷ 60 = ${ok}.`),
  x(6, 'F', 'concept', 'What does a mortgage REIT own?', 'Real estate loans', ['Office towers', 'Shopping centers', 'Gold bars'], 'Mortgage REITs hold mortgages or mortgage-backed securities.'),
  x(6, 'A', 'scenario', 'An investor wants full disclosure and easy selling. Which REIT type fits?', 'A listed REIT', ['A private REIT', 'A non-traded REIT', 'A rental house'], 'Listed REITs are registered and trade on exchanges.'),
  xc(7, 'A', 'A REIT yields 6% and is taxed at 24%. What is the after-tax yield?', 'product', [6, 0.76], 'pct1', [1.4, 4.8, 5.8], ok => `Keep 76% of the yield: 6% × 0.76 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why might investors hold REITs in an IRA?', 'Dividends are not taxed yearly there', ['IRAs pay rent to the REIT’s holders', 'REITs are banned in taxable accounts', 'IRAs raise the REIT’s dividend yield'], 'Tax-advantaged accounts avoid yearly tax on dividends.'),
  x(8, 'F', 'concept', 'Which is a known risk of non-traded REITs?', 'High up-front fees', ['Daily price swings', 'Too much liquidity', 'FDIC limits'], 'Commissions and offering costs reduce what gets invested.'),
  x(8, 'A', 'scenario', 'A non-traded REIT suspends its redemption program. What does that mean?', 'Selling may be impossible', ['Shares double', 'Fees vanish', 'It lists on an exchange'], 'Without redemptions, investors may have no way to sell.'),
  xc(9, 'A', 'A property earns $30,000 NOI at a 5% cap rate. What is its value?', 'ratio', [30000, 0.05], 'usd', [150000, 1500, 60000], ok => `Divide NOI by the cap rate: 30,000 ÷ 0.05 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why do REIT prices often fall when rates jump?', 'Cap rates and costs rise', ['Rents fall to zero', 'REITs pay coupons', 'Exchanges close'], 'Higher rates raise required returns and borrowing costs.'),
  x(10, 'A', 'scenario', 'Most of Ivy’s net worth is her home. Should she add a rental to diversify?', 'It adds concentration', ['It diversifies fully', 'It removes risk', 'It lowers debt'], 'More property increases her real estate concentration.'),
  x(10, 'F', 'concept', 'What is home equity?', 'Value minus mortgage', ['Rent minus taxes', 'Mortgage minus value', 'Price times rate'], 'Home equity is what the owner would keep after paying off the loan.')
];

module.exports = {unit: 17, tier: 'compact', status: 'complete', title: 'Real Estate and REITs', lessons, exam, sources: SRC};
