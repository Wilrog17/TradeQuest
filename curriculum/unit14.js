/* Unit 14: Bonds and Fixed Income (compact tier).
   Facts checked 2026-12-10:
   - Treasury bills are sold for terms of four to 52 weeks; notes for 2, 3, 5, 7 and 10 years and pay interest every
     six months; bonds for 20 and 30 years (TreasuryDirect).
   - When interest rates rise, prices of existing fixed-rate bonds fall, and the reverse (Investor.gov; St. Louis Fed).
   - High-yield ("junk") bonds are rated below investment grade and carry higher default risk (FINRA).
   - Interest on Treasury securities is exempt from state and local income tax; interest on many municipal bonds is
     exempt from federal income tax (Investor.gov Bonds FAQ; FINRA).
   Prices in examples assume annual coupons for simplicity; most U.S. bonds pay twice a year. Issuers, ratings and rates
   in examples are fictional. Duration examples use the standard approximation, which is less accurate for big moves. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('bonds', 'finraBonds', 'bondDD', 'highYield', 'rateRisk', 'stlBonds', 'tdMarketable', 'treasury', 'tips', 'mf', 'alloc');

const lessons = [
{
  title: 'What a Bond Is', level: 'Foundational', minutes: 8,
  objectives: ['Define a bond and its main terms.', 'Calculate coupon payments.', 'Contrast bonds with stocks.'],
  intro: 'A bond is a loan you make to a government or company. In return, the borrower promises to pay interest and return your money on a set date. Bonds are the backbone of the fixed-income world and a key part of many portfolios.',
  sections: [
    {h: 'The parts of a bond', blocks: [
      {p: 'When you buy a bond, you lend money to the **issuer**. The bond’s **face value** (or par), often $1,000, is the amount repaid at **maturity**, the date the loan ends. The **coupon rate** sets the yearly interest as a percentage of face value. A $1,000 bond with a 5% coupon pays $50 a year, often as two $25 payments. Unlike stockholders, bondholders do not own part of the issuer; they are creditors with a legal claim to the promised payments.'},
      {calc: {title: 'Worked example: coupon income (fictional)', given: ['You own five $1,000 bonds with a 4% coupon, paid twice a year.'], steps: ['Yearly interest per bond: 4% × 1,000 = $40.', 'For five bonds: 5 × 40 = $200 a year.', 'Each half-year payment: 200 ÷ 2 = $100.'], result: 'You receive $100 every six months and $5,000 back at maturity, if the issuer pays as promised.'}}
    ]},
    {h: 'Bonds versus stocks', blocks: [
      {p: 'Bond income is set in advance, and bondholders are paid before shareholders if the issuer gets into trouble, so high-quality bonds are usually steadier than stocks. The trade-off is limited upside: if the issuer thrives, you still receive only the promised interest. Bonds can still lose value, through rising interest rates, inflation or default, as later lessons show.'},
      chk('A $1,000 bond has a 6% coupon. How much interest does it pay each year?', '$60', ['$6', '$600', '$1,060'], ['$6 would be a 0.6% coupon.', '$600 confuses 6% with 60%.', '$1,060 adds the face value, which is repaid only at maturity.'], 'Yearly interest is coupon rate × face value: 6% × 1,000 = $60.')
    ]}
  ],
  terms: [['Face value (par)', 'The amount a bond repays at maturity.'], ['Coupon rate', 'The yearly interest rate on face value.'], ['Maturity', 'The date the bond’s principal is repaid.']],
  recap: ['A bond is a loan to an issuer.', 'Coupon × face value = yearly interest.', 'Bondholders are creditors, not owners.'],
  sources: [SRC.bonds, SRC.finraBonds],
  quiz: [
    q('F', 'concept', 'When you buy a bond, what are you doing?', 'Lending money', ['Buying ownership', 'Opening a deposit', 'Paying a tax'], 'A bond is a loan to the issuer, which owes you interest and principal.'),
    q('F', 'concept', 'On a bond, what does the maturity date mark?', 'When principal is repaid', ['When it was issued', 'The first coupon', 'When it is taxed'], 'At maturity the issuer repays the face value.'),
    c('A', 'A $1,000 bond pays a 3.5% coupon. What is the yearly interest?', 'share', [1000, 3.5], 'usd2', [3.5, 350, 1035], ok => `Multiply face value by the coupon rate: 3.5% × 1,000 = ${ok}.`),
    c('A', 'Eight $1,000 bonds pay a 5% coupon in two payments a year. What is each payment?', 'product', [8, 1000, 0.05, 0.5], 'usd', [400, 40, 800], ok => `Yearly interest is 8 × 1,000 × 5% = $400, so each half-year payment is ${ok}.`),
    q('A', 'scenario', 'An issuer’s profits double. What happens to its bondholders’ interest?', 'It stays the same', ['It doubles', 'It halves', 'It stops'], 'Bond interest is fixed by the coupon, not by profits.'),
    q('A', 'scenario', 'A company is liquidated. Who is paid first, bondholders or common shareholders?', 'Bondholders', ['Shareholders', 'Both equally', 'Neither ever'], 'Creditors, including bondholders, rank ahead of shareholders.'),
    q('N', 'reasoning', 'Why are high-quality bonds usually steadier than stocks?', 'Payments are set in advance', ['They are insured', 'Prices never move', 'They pay more'], 'Fixed promised payments and creditor priority make them less volatile.'),
    q('N', 'reasoning', 'What do bondholders give up compared with shareholders?', 'Upside from growth', ['Any interest', 'Legal claims', 'Their principal'], 'Bondholders get promised payments only, even if the issuer prospers.')
  ]
},
{
  title: 'Who Issues Bonds', level: 'Foundational', minutes: 9,
  objectives: ['Name the main bond issuers.', 'Describe Treasury bills, notes and bonds.', 'Compare the tax treatment of Treasury and municipal interest.'],
  intro: 'Governments and companies of every size borrow by issuing bonds. The issuer shapes a bond’s safety, its yield and even how its interest is taxed, so the first question about any bond is: who owes you the money?',
  sections: [
    {h: 'Main issuers', blocks: [
      {p: '**U.S. Treasury securities** are backed by the full faith and credit of the U.S. government and are considered among the safest from default. **Bills** are sold for four to 52 weeks; **notes** for 2, 3, 5, 7 and 10 years, paying interest every six months; and **bonds** for 20 and 30 years. **Municipal bonds** are issued by states, cities and other local governments to fund schools, roads and utilities. **Corporate bonds** are issued by companies and usually pay more than Treasuries because they carry more default risk. Government-related **agency** bonds also exist.'},
      {table: {head: ['Issuer', 'Example use', 'Default risk', 'Tax note on interest'], rows: [['U.S. Treasury', 'Funding the federal government', 'Very low', 'Exempt from state and local income tax'], ['Municipal', 'Schools, roads, water systems', 'Low to moderate', 'Often exempt from federal income tax'], ['Corporate', 'Factories, expansion, refinancing', 'Varies widely', 'Usually fully taxable']]}}
    ]},
    {h: 'Why the issuer matters', blocks: [
      {p: 'A stronger issuer usually pays a lower rate because lenders take less risk. Tax rules also change what you keep: a municipal bond with a lower stated yield can leave a high-bracket investor with more after tax than a taxable corporate bond. Always compare bonds after considering both risk and taxes, and remember that tax rules have conditions, so check the specific bond.'},
      chk('Which issuer usually pays the lowest yield for the same maturity?', 'The U.S. Treasury', ['A small startup', 'A struggling retailer', 'A new airline'], ['A startup has high default risk, so lenders demand more.', 'Financial trouble raises the yield investors require.', 'A new airline is riskier than the federal government.'], 'Treasuries carry very low default risk, so investors accept lower yields.')
    ]}
  ],
  terms: [['Treasury security', 'A debt security issued by the U.S. government.'], ['Municipal bond', 'A bond issued by a state or local government.'], ['Corporate bond', 'A bond issued by a company.']],
  recap: ['Treasuries: bills (≤52 weeks), notes (2–10 years), bonds (20–30 years).', 'Munis fund local projects; corporates fund companies.', 'Riskier issuers pay more; taxes affect what you keep.'],
  sources: [SRC.tdMarketable, SRC.bonds, SRC.finraBonds],
  quiz: [
    q('F', 'concept', 'Which Treasury security has terms of four to 52 weeks?', 'Bills', ['Notes', 'Bonds', 'TIPS only'], 'Treasury bills are short-term, sold for four to 52 weeks.'),
    q('F', 'concept', 'Which Treasury securities are issued for 2 to 10 years?', 'Notes', ['Bills', 'Bonds', 'Savings stamps'], 'Treasury notes come in 2-, 3-, 5-, 7- and 10-year terms.'),
    q('F', 'concept', 'Who issues municipal bonds?', 'State and local governments', ['The Federal Reserve', 'Large banks only', 'Foreign companies'], 'States, cities and local agencies issue municipal bonds.'),
    q('A', 'scenario', 'A city needs money to build a water plant. Which bond is it likely to sell?', 'A municipal bond', ['A Treasury bill', 'A corporate bond', 'A savings bond'], 'Local governments borrow for projects with municipal bonds.'),
    q('A', 'scenario', 'Lia lives in a high-tax state and holds Treasuries. What tax feature helps her?', 'No state tax on interest', ['No federal tax at all', 'Double deductions', 'Tax-free principal growth'], 'Treasury interest is exempt from state and local income tax.'),
    q('A', 'scenario', 'Two 10-year bonds: Treasury at 4%, small company at 7%. Why the gap?', 'Higher default risk', ['A tax law', 'A longer term', 'The SEC sets it'], 'Investors demand extra yield to lend to a riskier issuer.'),
    q('N', 'reasoning', 'Why can a 3% municipal bond beat a 4% corporate bond for some investors?', 'Tax on corporate interest', ['Munis never default', 'Corporates pay no interest', 'Munis are insured'], 'For high-bracket investors, federal tax can shrink taxable interest below the muni’s yield.'),
    q('N', 'reasoning', 'Why are Treasuries a benchmark for other bonds?', 'Very low default risk', ['They pay the most', 'They never change price', 'They are tax-free everywhere'], 'Other bonds are compared with Treasuries to see how much extra they pay for risk.')
  ]
},
{
  title: 'Bond Prices and Yields', level: 'Analytical', minutes: 9,
  objectives: ['Explain why bond prices move opposite to rates.', 'Calculate current yield.', 'Describe premium and discount bonds.'],
  intro: 'Bonds are traded after they are issued, and their prices change every day. The key idea is simple: a bond’s coupon is fixed, so when market interest rates change, the price must adjust to make the bond competitive.',
  sections: [
    {h: 'Prices and rates move opposite ways', blocks: [
      {p: 'Suppose you own a bond paying 4% and new bonds now pay 5%. Nobody will pay full price for your 4% bond, so its price falls until its yield matches the market. If new bonds pay only 3%, your 4% bond becomes more attractive and its price rises. A bond trading above face value is at a **premium**; below face value, at a **discount**.'},
      {p: '**Current yield** = yearly coupon ÷ current price. A $1,000 bond with a $40 coupon trading at $950 has a current yield of about 4.2%. **Yield to maturity** goes further, including the gain or loss from buying above or below par and holding to maturity.'}
    ]},
    {h: 'Holding versus selling', blocks: [
      {p: 'If you hold a high-quality bond to maturity, interim price changes do not affect what you receive: the coupons and the face value. Price changes matter if you sell early or own a bond fund, whose value moves with bond prices. Rising rates hurt existing bond prices in the short run but let new money earn higher yields.'},
      {table: {head: ['Market rates move…', 'Existing bond prices…', 'Bond trades at…'], rows: [['Up (above the coupon)', 'Fall', 'A discount'], ['Down (below the coupon)', 'Rise', 'A premium'], ['Unchanged (equal to coupon)', 'Stay near par', 'About par']]}},
      chk('Rates on new bonds rise from 4% to 6%. What happens to the price of an existing 4% bond?', 'It falls', ['It rises', 'It stays at par', 'It doubles'], ['Higher new rates make the old bond less attractive, not more.', 'The price must adjust for the bond to compete.', 'Nothing about this change would double the price.'], 'The fixed 4% coupon must be priced lower to give buyers a yield near 6%.')
    ]}
  ],
  terms: [['Premium bond', 'A bond trading above its face value.'], ['Discount bond', 'A bond trading below its face value.'], ['Current yield', 'Yearly coupon divided by current price.']],
  recap: ['Rates up, prices down; rates down, prices up.', 'Current yield = coupon ÷ price.', 'Holding to maturity avoids interim price swings for high-quality bonds.'],
  sources: [SRC.rateRisk, SRC.stlBonds],
  quiz: [
    q('F', 'concept', 'A bond trading below its face value is said to trade at what?', 'A discount', ['A premium', 'Par', 'A coupon'], 'Below face value is a discount; above is a premium.'),
    q('F', 'concept', 'In which direction do existing bond prices move when market rates fall?', 'Up', ['Down', 'They do not move', 'To zero'], 'Lower market rates make existing higher coupons more valuable.'),
    c('A', 'A bond pays $45 a year and trades at $900. What is its current yield?', 'dividendYield', [45, 900], 'pct1', [4.5, 20, 9], ok => `Divide the coupon by the price: 45 ÷ 900 = ${ok}.`),
    c('A', 'A bond pays $60 a year and trades at $1,100. What is its current yield?', 'dividendYield', [60, 1100], 'pct2', [6, 18.33, 1.1], ok => `Divide the coupon by the price: 60 ÷ 1,100 = ${ok}.`),
    q('A', 'scenario', 'A 5% bond trades at $1,050. What does that suggest about market rates?', 'They are below 5%', ['They are above 5%', 'They equal 10%', 'They are negative'], 'A premium price means the 5% coupon beats rates on new bonds.'),
    q('A', 'scenario', 'Omar holds a Treasury note to maturity while rates rise. What does he receive?', 'All coupons and par', ['Less than par', 'Nothing', 'Double par'], 'Holding to maturity, he gets the promised payments regardless of price swings.'),
    q('N', 'reasoning', 'Why must an old bond’s price fall when new bonds pay more?', 'Its coupon looks worse', ['Laws require it', 'Issuers cut coupons', 'Rates set prices by decree'], 'Buyers pay less for a lower coupon so its yield matches the market.'),
    q('N', 'reasoning', 'Why does a bond fund’s value move with rates even if bonds are held to maturity?', 'The fund is valued daily', ['Funds never hold bonds', 'Funds pay fixed prices', 'Funds avoid rates'], 'Fund shares reflect current market prices of the bonds held.')
  ]
},
{
  title: 'Pricing a Bond From Its Payments', level: 'Analytical', minutes: 9,
  objectives: ['Value a bond as the present value of its payments.', 'Price bonds at, above and below par.', 'Connect pricing to the market rate.'],
  intro: 'A bond is a bundle of future payments: coupons plus the face value at maturity. Its fair price today is what those payments are worth now at the market’s interest rate. Seeing the math makes the price-rate seesaw clear.',
  sections: [
    {h: 'Present value of the payments', blocks: [
      {p: 'Money received in the future is worth less than money today, because today’s money could earn interest. To price a bond, discount each coupon and the face value back to today using the market rate, then add them up. When the market rate equals the coupon rate, the price equals face value. When the market rate is higher, the price is below face value; when it is lower, the price is above.'},
      {calc: {title: 'Worked example: a 10-year bond (fictional, annual coupons)', given: ['Face $1,000; coupon 5% ($50 a year); 10 years to maturity.'], steps: ['At a 5% market rate: price = $1,000 (par).', 'At a 6% market rate: price ≈ $926.40 (discount).', 'At a 4% market rate: price ≈ $1,081.11 (premium).'], result: 'A one-point change in market rates moves this bond’s price by roughly 7 to 8%.'}}
    ]},
    {h: 'What drives the price', blocks: [
      {p: 'Three inputs set the price: the size of the payments (coupon and face value), the time until they arrive, and the market rate used to discount them. Investors demand higher rates from riskier issuers, so the same coupon is worth less if the issuer is less creditworthy. Real bonds usually pay coupons twice a year, which slightly changes the numbers but not the ideas. Calculators and brokerage tools do this math automatically.'},
      chk('A bond’s coupon is 5% and the market rate for similar bonds is 5%. What is its price?', 'About face value', ['Well above face value', 'Well below face value', 'Zero'], ['A premium needs the market rate below the coupon.', 'A discount needs the market rate above the coupon.', 'A bond with promised payments is worth more than zero.'], 'When coupon and market rate match, the payments discount back to about par.')
    ]}
  ],
  terms: [['Present value', 'What a future payment is worth today.'], ['Discount rate', 'The rate used to convert future payments to today’s value.'], ['Fair price', 'The present value of a bond’s expected payments.']],
  recap: ['A bond’s price is the present value of its payments.', 'Market rate above coupon: discount; below: premium.', 'Riskier issuers are discounted at higher rates.'],
  sources: [SRC.stlBonds, SRC.bonds],
  quiz: [
    q('F', 'concept', 'A bond’s fair price equals the present value of what?', 'Its coupons and face value', ['Only its coupons', 'The issuer’s stock', 'Last year’s price'], 'Price is the present value of all promised payments.'),
    q('F', 'concept', 'Why is a future dollar worth less than a dollar today?', 'It can earn interest now', ['Dollars expire', 'Banks charge fees', 'Taxes are higher later'], 'Money today can be invested, so a future dollar is worth less now.'),
    c('A', 'A $1,000, 3-year bond pays a 6% annual coupon. Similar bonds yield 5%. What is its price?', 'bondPrice', [1000, 6, 5, 3], 'usd2', [1000, 972.77, 1180], ok => `Discounting $60 a year and $1,000 at 5% gives about ${ok}, a premium.`),
    c('A', 'A $1,000, 5-year bond pays a 4% annual coupon. Similar bonds yield 5%. What is its price?', 'bondPrice', [1000, 4, 5, 5], 'usd2', [1000, 1043.76, 800], ok => `Discounting $40 a year and $1,000 at 5% gives about ${ok}, a discount.`),
    c('A', 'A $1,000, 10-year bond pays a 5% annual coupon. Similar bonds yield 7%. What is its price?', 'bondPrice', [1000, 5, 7, 10], 'usd2', [1000, 950, 1140.47], ok => `Discounting $50 a year and $1,000 at 7% gives about ${ok}.`),
    q('A', 'scenario', 'An issuer’s credit worsens, so investors now demand 8% instead of 6%. What happens to its bond price?', 'It falls', ['It rises', 'It stays at par', 'It doubles'], 'A higher discount rate lowers the present value of the payments.'),
    q('N', 'reasoning', 'Why does a higher market rate lower a bond’s price?', 'Payments are discounted more', ['Coupons get cut', 'Face value shrinks', 'Taxes rise'], 'Discounting the same payments at a higher rate gives a smaller present value.'),
    q('N', 'reasoning', 'Why do riskier issuers’ bonds sell for less at the same coupon?', 'Higher rate applies', ['They pay no coupon', 'They mature sooner', 'They are tax-free'], 'Investors discount riskier payments at higher rates.')
  ]
},
{
  title: 'Yield to Maturity and the Yield Curve', level: 'Analytical', minutes: 9,
  objectives: ['Explain yield to maturity.', 'Read a yield curve.', 'Describe normal, flat and inverted curves.'],
  intro: 'Comparing bonds by coupon alone can mislead, because prices differ. Yield to maturity puts bonds on a common footing, and the yield curve shows how yields change with time to maturity, which investors watch as a signal about the economy.',
  sections: [
    {h: 'Yield to maturity', blocks: [
      {p: '**Yield to maturity (YTM)** is the yearly return you would earn by buying a bond at today’s price and holding it to maturity, assuming all payments are made and coupons are reinvested at the same rate. It includes coupons and the gain or loss from the difference between price and face value. For a discount bond, YTM is above the coupon rate; for a premium bond, below. YTM is the standard way to compare bonds with different coupons and prices.'}
    ]},
    {h: 'The yield curve', blocks: [
      {p: 'A **yield curve** plots yields of similar bonds, usually Treasuries, against time to maturity. A **normal** curve slopes upward: longer bonds pay more to compensate for tying money up longer. A **flat** curve shows similar yields at all maturities. An **inverted** curve, where short-term yields are higher than long-term yields, has often been watched as a possible sign of slower growth ahead, though it is not a reliable forecast on its own. The Treasury publishes daily yield curve rates.'},
      {table: {head: ['Curve shape (example)', '1-year', '10-year', 'Meaning'], rows: [['Normal', '3.0%', '4.5%', 'Longer terms pay more'], ['Flat', '4.0%', '4.0%', 'Little reward for longer terms'], ['Inverted', '5.0%', '4.0%', 'Short rates above long rates']]}},
      chk('A bond’s coupon is 4% and it trades below face value. How does its YTM compare with 4%?', 'Higher than 4%', ['Lower than 4%', 'Exactly 4%', 'Zero'], ['A lower YTM goes with a premium price, not a discount.', 'YTM equals the coupon only when the bond trades at par.', 'A bond with promised payments has a positive yield.'], 'Buying below par adds a gain at maturity, lifting the yield above the coupon.')
    ]}
  ],
  terms: [['Yield to maturity', 'The yearly return from buying at today’s price and holding to maturity.'], ['Yield curve', 'A chart of yields across maturities.'], ['Inverted curve', 'Short-term yields above long-term yields.']],
  recap: ['YTM compares bonds with different prices and coupons.', 'Discount: YTM above coupon; premium: YTM below coupon.', 'Curve shapes: normal, flat, inverted.'],
  sources: [SRC.treasury, SRC.bonds],
  quiz: [
    q('F', 'concept', 'Which yield includes coupons and the gain or loss to par?', 'Yield to maturity', ['Current yield', 'Dividend yield', 'Coupon rate'], 'YTM counts both income and the move from price to face value.'),
    q('F', 'concept', 'How does a normal yield curve slope?', 'Upward', ['Downward', 'Flat', 'In a circle'], 'Longer maturities usually pay higher yields.'),
    q('F', 'concept', 'What does an inverted yield curve show?', 'Short yields higher', ['Long yields above short', 'All yields at zero', 'Only stock prices'], 'Inversion means short-term rates exceed long-term rates.'),
    q('A', 'data', 'The 2-year Treasury yields 4.6% and the 10-year yields 4.1%. What shape is this?', 'Inverted', ['Normal', 'Flat', 'Unknown'], 'The shorter maturity yields more, which is an inverted curve.'),
    q('A', 'scenario', 'A 6% bond trades at $1,080. How does its YTM compare with 6%?', 'Lower', ['Higher', 'Equal', 'Negative'], 'Paying a premium means losing some value by maturity, lowering YTM.'),
    q('A', 'scenario', 'Ana compares a 3% bond at $900 and a 5% bond at $1,050. What should she compare?', 'Their YTMs', ['Coupons only', 'Prices only', 'Issue dates'], 'YTM accounts for both the coupon and the price paid, so it compares them fairly.'),
    q('N', 'reasoning', 'Why do longer bonds usually pay more?', 'Money is tied up longer', ['They are always safer', 'Laws require it', 'They pay no interest'], 'Investors want extra yield for longer commitments and more rate risk.'),
    q('N', 'reasoning', 'Why is an inverted curve not a sure recession signal?', 'It often misfires', ['Curves never invert', 'It always means growth', 'It only shows stocks'], 'It has often preceded slowdowns but cannot predict them reliably alone.')
  ]
},
{
  title: 'Duration: Measuring Rate Sensitivity', level: 'Analytical', minutes: 9,
  objectives: ['Define duration.', 'Estimate a bond’s price change from duration.', 'Compare short and long bonds’ risk.'],
  intro: 'All bonds react to interest rates, but not equally. Duration is a single number that tells you roughly how much a bond’s price will move when rates change, which makes it one of the most useful measures in fixed income.',
  sections: [
    {h: 'What duration measures', blocks: [
      {p: '**Duration**, measured in years, summarizes how sensitive a bond’s price is to interest rates. A handy rule: for a small change in rates, the percent price change ≈ −duration × change in yield. A bond with a duration of 6 would lose about 6% if rates rose one percentage point, and gain about 6% if they fell one point. The approximation works best for small moves.'},
      {calc: {title: 'Worked example: estimating a price change (fictional)', given: ['A bond fund has a duration of 5 years. Rates rise by 1.5 percentage points.'], steps: ['Estimated change: −5 × 1.5 = −7.5%.', 'On a $20,000 holding: 7.5% × 20,000 = $1,500 estimated drop.'], result: 'The fund would fall about $1,500, before counting the higher interest it starts to earn.'}}
    ]},
    {h: 'What raises duration', blocks: [
      {p: 'Longer maturities mean higher duration, because more of the payments arrive far in the future. Lower coupons also raise duration, because less money comes back early. That is why long-term and zero-coupon bonds swing most with rates, while short-term bonds and Treasury bills barely move. Investors who need stability or expect to need money soon usually prefer shorter durations; matching duration to your time horizon reduces rate risk.'},
      chk('Which bond is most sensitive to interest rate changes?', 'A 30-year zero-coupon bond', ['A 6-month Treasury bill', 'A 2-year note', 'A 1-year CD'], ['A 6-month bill has very low duration.', 'A 2-year note has short duration.', 'A 1-year CD has short duration and little price risk.'], 'Long maturity and no coupons give the highest duration, so the biggest price swings.')
    ]}
  ],
  terms: [['Duration', 'A measure of a bond’s price sensitivity to interest rates, in years.'], ['Zero-coupon bond', 'A bond that pays no coupons and is sold below face value.'], ['Interest rate risk', 'The risk that rising rates lower bond prices.']],
  recap: ['% price change ≈ −duration × change in yield.', 'Longer maturity and lower coupons raise duration.', 'Match duration to how soon you need the money.'],
  sources: [SRC.rateRisk, SRC.bondDD],
  quiz: [
    q('F', 'concept', 'What does a bond’s duration estimate?', 'Rate sensitivity', ['Credit rating', 'Coupon size', 'Issue date'], 'Duration estimates how much the price moves when rates change.'),
    q('F', 'concept', 'Which feature raises duration?', 'A longer maturity', ['A shorter maturity', 'A higher coupon', 'A bigger issuer'], 'Payments further away make the price more rate-sensitive.'),
    c('A', 'A bond has duration 8. Rates rise 0.5 points. About what is the price change?', 'product', [-8, 0.5], 'pct1', [-0.5, -16, 4], ok => `Multiply −duration by the change: −8 × 0.5 = ${ok}.`),
    c('A', 'A fund has duration 3. Rates fall 1 point. About what is the price change?', 'product', [-3, -1], 'pct1', [-3, 1, 0.3], ok => `Multiply −duration by the change: −3 × −1 = ${ok}, a gain.`),
    c('A', 'A $10,000 bond fund with duration 6 sees rates rise 1 point. About how much does it fall?', 'product', [10000, 0.06], 'usd', [6, 1667, 60000], ok => `Duration 6 × 1 point ≈ a 6% drop, and 6% of 10,000 is ${ok}.`),
    q('A', 'scenario', 'Kai needs his money in one year and fears rising rates. Which suits him?', 'Short-duration bonds', ['30-year bonds', 'Zero-coupon 30-year', 'Long bond funds'], 'Short-duration bonds barely move when rates change, protecting near-term money.'),
    q('N', 'reasoning', 'Why do zero-coupon bonds have high duration?', 'All payment comes at the end', ['They pay high coupons', 'They are short-term', 'They are insured'], 'With nothing paid early, the whole value depends on a distant payment.'),
    q('N', 'reasoning', 'Why is the duration rule only an estimate?', 'It fits small moves best', ['It only works for stocks', 'Rates never change', 'Prices are fixed'], 'For large rate moves the actual price change differs from the straight-line estimate.')
  ]
},
{
  title: 'Credit Quality and Ratings', level: 'Analytical', minutes: 9,
  objectives: ['Explain default risk.', 'Read credit ratings.', 'Compare investment-grade and high-yield bonds.'],
  intro: 'A bond’s promises are only as good as the borrower. Credit risk, the chance an issuer cannot pay, is the second big risk in bonds after interest rates. Credit ratings and yield spreads help investors judge it.',
  sections: [
    {h: 'Credit ratings', blocks: [
      {p: '**Default** happens when an issuer misses interest or principal payments. **Credit rating agencies** assess the likelihood of default and assign letter grades, such as AAA, AA, A and BBB at the safer end. Bonds rated BBB (or Baa) and above are called **investment grade**; those rated below are **high-yield** or “junk” bonds. Ratings are opinions, not guarantees, and they can change.'},
      {table: {head: ['Category', 'Example ratings', 'Default risk', 'Typical yield'], rows: [['Investment grade', 'AAA to BBB', 'Lower', 'Lower'], ['High-yield (junk)', 'BB and below', 'Higher', 'Higher'], ['In default', 'D', 'Already missed payments', 'Very uncertain']]}}
    ]},
    {h: 'Yield spreads', blocks: [
      {p: 'The **credit spread** is the extra yield a bond pays over a Treasury of similar maturity. Wider spreads mean investors see more risk. High-yield bonds pay more because more of them default, and in recessions their prices can fall sharply, behaving more like stocks. If a bond is downgraded, its price usually falls because investors demand a higher yield. Diversifying across many issuers, often through a fund, limits the damage from any one default.'},
      chk('A corporate bond yields 6.5% and a similar Treasury yields 4.0%. What is the credit spread?', '2.5 points', ['10.5 points', '4.0 points', '6.5 points'], ['Adding the yields doubles up rather than measuring the gap.', '4.0% is the Treasury yield itself.', '6.5% is the corporate yield itself.'], 'The spread is the difference: 6.5 − 4.0 = 2.5 percentage points.')
    ]}
  ],
  terms: [['Default', 'Failing to make promised bond payments.'], ['Investment grade', 'Bonds rated BBB/Baa or higher.'], ['Credit spread', 'Extra yield over a similar Treasury for credit risk.']],
  recap: ['Ratings estimate default risk; they are opinions.', 'Below BBB is high-yield, with more risk and more yield.', 'Wider spreads signal more perceived risk.'],
  sources: [SRC.highYield, SRC.bondDD, SRC.finraBonds],
  quiz: [
    q('F', 'concept', 'In bonds, what is default?', 'Missing promised payments', ['Paying early', 'Trading at par', 'A rate cut'], 'Default occurs when an issuer fails to pay interest or principal.'),
    q('F', 'concept', 'Which rating is the lowest investment grade on the S&P-style scale?', 'BBB', ['AAA', 'BB', 'D'], 'BBB is the lowest investment-grade category; BB and below are high-yield.'),
    c('A', 'A corporate bond yields 7.2% and a similar Treasury yields 4.4%. What is the spread in points?', 'diff', [7.2, 4.4], 'num1', [11.6, 4.4, 7.2], ok => `Subtract the Treasury yield: 7.2 − 4.4 = ${ok} percentage points.`),
    c('A', 'An investor holds $50,000 in 25 equal bond positions and one defaults with zero recovery. What share is lost?', 'pctOf', [2000, 50000], 'pct1', [25, 50, 2000], ok => `Each position is 50,000 ÷ 25 = $2,000, which is ${ok} of the total.`),
    q('A', 'scenario', 'A company is downgraded from A to BB. What usually happens to its bond price?', 'It falls', ['It rises', 'It stays at par', 'It doubles'], 'Investors demand a higher yield for the added risk, lowering the price.'),
    q('A', 'scenario', 'In a recession, which bonds tend to fall most?', 'High-yield bonds', ['Treasury bills', 'AAA munis', 'Short Treasuries'], 'Weaker issuers face more default risk when the economy slows.'),
    q('N', 'reasoning', 'Why do high-yield bonds pay more?', 'More of them default', ['They are insured', 'They are shorter', 'Taxes are lower'], 'Extra yield compensates investors for higher default risk.'),
    q('N', 'reasoning', 'Why are credit ratings not guarantees?', 'They are opinions', ['They set prices', 'They are laws', 'They never change'], 'Agencies give judgments that can be wrong or change over time.')
  ]
},
{
  title: 'Other Bond Risks: Call, Inflation and Liquidity', level: 'Analytical', minutes: 8,
  objectives: ['Explain call risk.', 'Describe inflation risk and protection options.', 'Recognize liquidity risk in bonds.'],
  intro: 'Interest rates and credit get most of the attention, but bondholders face other risks too. Some bonds can be repaid early, inflation can eat away fixed payments, and some bonds are hard to sell at a fair price.',
  sections: [
    {h: 'Call and reinvestment risk', blocks: [
      {p: 'A **callable bond** lets the issuer repay it before maturity, usually when rates have fallen and it can borrow more cheaply. That is good for the issuer and bad for you: you get your money back just when new bonds pay less, so you must reinvest at lower yields. This is **reinvestment risk**. Callable bonds usually pay a bit more to compensate, and their prices rise less when rates fall.'}
    ]},
    {h: 'Inflation and liquidity', blocks: [
      {p: '**Inflation risk** is the danger that rising prices erode the buying power of fixed coupons and principal. A bond paying 3% loses ground in real terms if inflation runs at 4%. **Treasury Inflation-Protected Securities (TIPS)** adjust their principal with inflation, which protects real value. **Liquidity risk** means some bonds, especially small issues and many individual municipal or corporate bonds, trade rarely and can be costly to sell before maturity, with wide spreads between bid and ask.'},
      {table: {head: ['Risk', 'What can happen', 'One way to manage it'], rows: [['Call risk', 'Bond repaid early when rates fall', 'Check call features before buying'], ['Inflation risk', 'Fixed payments buy less', 'TIPS or shorter maturities'], ['Liquidity risk', 'Hard to sell at a fair price', 'Plan to hold, or use funds']]}},
      chk('Rates fall and a company calls its 6% bonds. What problem does the bondholder face?', 'Reinvesting at lower rates', ['A guaranteed loss of principal', 'A new 6% coupon for life', 'Higher taxes by law'], ['A call usually repays principal, often at par or a little above.', 'The bond ends; no coupons continue.', 'A call does not change tax law.'], 'The cash comes back when new bonds pay less, so income falls.')
    ]}
  ],
  terms: [['Callable bond', 'A bond the issuer may repay before maturity.'], ['Reinvestment risk', 'Having to reinvest at lower rates.'], ['TIPS', 'Treasury securities whose principal adjusts with inflation.']],
  recap: ['Calls tend to happen when rates fall, hurting reinvestment.', 'Inflation erodes fixed payments; TIPS adjust for it.', 'Some bonds are hard to sell before maturity.'],
  sources: [SRC.bondDD, SRC.tips],
  quiz: [
    q('F', 'concept', 'What can the issuer do with a callable bond?', 'Repay it early', ['Raise its coupon', 'Extend it forever', 'Convert it to cash later'], 'A call lets the issuer redeem the bond before maturity.'),
    q('F', 'concept', 'Which Treasury security adjusts principal for inflation?', 'TIPS', ['T-bills', 'Callable munis', 'Junk bonds'], 'TIPS principal rises and falls with inflation.'),
    c('A', 'A bond pays 3% while inflation runs 4.5%. Using real return, about what is the real yield?', 'realReturn', [3, 4.5], 'pct1', [7.5, 1.5, 3], ok => `(1.03 ÷ 1.045) − 1 ≈ ${ok}: buying power shrinks.`),
    q('A', 'scenario', 'Rates drop from 6% to 3%. Which bond is most likely to be called?', 'A callable 6% bond', ['A 3% noncallable bond', 'A Treasury bill', 'A TIPS'], 'Issuers call high-coupon bonds to refinance at lower rates.'),
    q('A', 'scenario', 'Ed must sell a small-town municipal bond quickly. What risk shows up?', 'Liquidity risk', ['Call risk', 'Currency risk', 'No risk'], 'Rarely traded bonds can be costly to sell quickly.'),
    q('A', 'scenario', 'Mia worries inflation will rise for years. Which bond feature helps?', 'Inflation adjustment', ['A long fixed coupon', 'A call feature', 'A low rating'], 'Inflation-adjusted principal protects real value.'),
    q('N', 'reasoning', 'Why do callable bonds usually pay slightly more?', 'Investors bear call risk', ['They are safer', 'They are insured', 'They never default'], 'Extra yield compensates for the chance of early repayment at a bad time.'),
    q('N', 'reasoning', 'Why can inflation hurt a bond with no default risk?', 'Payments buy less', ['Coupons stop', 'Principal vanishes', 'Ratings fall'], 'Fixed dollars lose purchasing power when prices rise.')
  ]
},
{
  title: 'Ways to Own Bonds', level: 'Foundational', minutes: 9,
  objectives: ['Compare individual bonds and bond funds.', 'Describe a bond ladder.', 'Know how Treasuries can be bought.'],
  intro: 'You can own bonds one at a time or through a fund. Each approach has strengths: individual bonds give known payments and a maturity date, while funds give diversification and convenience. A ladder combines some of the best of both.',
  sections: [
    {h: 'Individual bonds and funds', blocks: [
      {p: 'An **individual bond** has a fixed maturity: if the issuer pays, you know exactly what you will receive and when. Treasuries can be bought directly from TreasuryDirect, often for as little as $100, or through a brokerage. Many corporate and municipal bonds trade in larger amounts and may be less liquid. A **bond fund** or bond ETF holds many bonds, giving diversification and easy buying and selling, but it usually has no maturity date: its value moves with rates, and it charges ongoing fees.'},
      {table: {head: ['', 'Individual bond', 'Bond fund or ETF'], rows: [['Maturity date', 'Yes', 'Usually none'], ['Diversification', 'One issuer', 'Many issuers'], ['Price changes', 'Matter only if sold early', 'Always reflected in value'], ['Costs', 'Spreads when buying', 'Ongoing expense ratio']]}}
    ]},
    {h: 'Bond ladders', blocks: [
      {p: 'A **bond ladder** spreads money across bonds maturing in different years, for example one each year for five years. As each bond matures, the money can be spent or reinvested at the long end of the ladder. Ladders give regular cash, reduce the risk of reinvesting everything at a bad time, and keep some money always close to maturity. They work well for planned future spending, such as tuition or early retirement years.'},
      chk('Which approach gives a set maturity date with known payments?', 'An individual bond', ['A bond index fund', 'A bond ETF', 'A money market fund'], ['Most bond index funds have no maturity date.', 'A bond ETF holds rolling bonds and does not mature.', 'A money market fund has no single maturity for your money.'], 'An individual bond held to maturity returns face value on a set date, if paid.')
    ]}
  ],
  terms: [['Bond fund', 'A fund holding many bonds, usually without a maturity date.'], ['Bond ladder', 'Bonds maturing in a sequence of years.'], ['TreasuryDirect', 'The U.S. Treasury’s site for buying Treasuries directly.']],
  recap: ['Individual bonds mature; most bond funds do not.', 'Funds give diversification; bonds give known dates.', 'Ladders spread maturities for steady cash and less reinvestment risk.'],
  sources: [SRC.tdMarketable, SRC.mf, SRC.bondDD],
  quiz: [
    q('F', 'concept', 'Which bond holding usually has no maturity date?', 'A bond fund', ['A Treasury note', 'A corporate bond', 'A municipal bond'], 'Funds keep buying new bonds, so they do not mature.'),
    q('F', 'concept', 'Where can individuals buy Treasuries directly from the government?', 'TreasuryDirect', ['The SEC', 'FINRA', 'Any exchange floor'], 'TreasuryDirect sells Treasury securities directly to the public.'),
    c('A', 'A $25,000 ladder has five equal rungs maturing in years 1–5. How much matures each year?', 'ratio', [25000, 5], 'usd', [125000, 2500, 25000], ok => `Divide the total by the rungs: 25,000 ÷ 5 = ${ok} a year.`),
    c('A', 'A $40,000 bond fund charges a 0.15% expense ratio. What is the yearly fee?', 'feeCost', [40000, 0.15], 'usd', [6000, 600, 15], ok => `Multiply the balance by the ratio: 0.15% × 40,000 = ${ok} a year.`),
    q('A', 'scenario', 'Jo needs $8,000 for tuition each fall for four years. Which approach fits?', 'A four-year ladder', ['One 30-year bond', 'A junk bond fund', 'A single stock'], 'Bonds maturing each year match each tuition bill.'),
    q('A', 'scenario', 'Ray wants many issuers and easy selling for $3,000. Which fits?', 'A bond fund', ['One corporate bond', 'A 30-year Treasury', 'A ladder of munis'], 'A fund diversifies across many bonds with daily liquidity.'),
    q('N', 'reasoning', 'Why does a ladder reduce reinvestment risk?', 'Maturities are spread out', ['It avoids all rates', 'It pays fixed stock returns', 'It is insured'], 'Only part of the ladder is reinvested at any one rate.'),
    q('N', 'reasoning', 'Why do bond fund prices always reflect rate changes?', 'They are priced daily', ['They hold no bonds', 'They have fixed prices', 'They mature yearly'], 'Fund values are based on current market prices of their bonds.')
  ]
},
{
  title: 'Bonds in a Portfolio', level: 'Analytical', minutes: 9,
  objectives: ['Explain the roles of bonds in a portfolio.', 'Compare stock and bond mixes.', 'Match bonds to goals and horizons.'],
  intro: 'Most balanced portfolios hold both stocks and bonds. Bonds rarely make headlines, but they provide income, steadiness and money that is available when stocks are down. Understanding their role helps you choose a sensible mix.',
  sections: [
    {h: 'What bonds contribute', blocks: [
      {p: 'High-quality bonds usually provide **income**, **stability** and **diversification**. They tend to fall much less than stocks in sharp downturns and have sometimes risen when stocks fell, though not always: in periods of rising inflation and rates, stocks and bonds can fall together. Their expected long-run return is lower than stocks’, so a portfolio with more bonds usually grows more slowly but swings less.'},
      {calc: {title: 'Worked example: blending returns (fictional)', given: ['A portfolio is 60% stocks and 40% bonds. In one year stocks fall 20% and bonds rise 2%.'], steps: ['Stocks: 0.60 × −20% = −12%.', 'Bonds: 0.40 × 2% = +0.8%.', 'Portfolio: −12% + 0.8% = −11.2%.'], result: 'The bond share softened a 20% stock drop to about an 11% portfolio drop.'}}
    ]},
    {h: 'Choosing a mix', blocks: [
      {p: 'People closer to needing their money often hold more bonds; long-term savers often hold more stocks. Within bonds, shorter durations and higher credit quality add stability, while longer durations and lower ratings add yield and risk. Rebalancing between stocks and bonds keeps the mix on target. There is no single right mix; it depends on goals, time horizon and how much decline you can tolerate without selling in a panic.'},
      chk('In a sharp stock market fall, which holding is most likely to cushion a portfolio?', 'High-quality short-term bonds', ['High-yield bonds only', 'Small-cap stocks', 'A single tech stock'], ['High-yield bonds often fall along with stocks in downturns.', 'Small-caps usually fall at least as much as the market.', 'One stock adds risk instead of cushioning.'], 'High-quality, short-duration bonds tend to hold value when stocks drop.')
    ]}
  ],
  terms: [['Asset allocation', 'How a portfolio is divided among stocks, bonds and cash.'], ['Balanced portfolio', 'A mix of stocks and bonds.'], ['Rebalancing', 'Restoring a portfolio to its target mix.']],
  recap: ['Bonds add income, stability and diversification.', 'More bonds: lower expected growth, smaller swings.', 'Choose a mix by goal, horizon and tolerance for declines.'],
  sources: [SRC.alloc, SRC.bonds],
  quiz: [
    q('F', 'concept', 'Which is a main role of high-quality bonds in a portfolio?', 'Stability', ['Maximum growth', 'Guaranteed doubling', 'Avoiding all taxes'], 'Bonds usually swing less than stocks, steadying the portfolio.'),
    q('F', 'concept', 'What usually happens to expected long-run return as the bond share rises?', 'It falls', ['It rises', 'It doubles', 'It is unchanged'], 'Bonds have lower expected returns than stocks.'),
    c('A', 'A 70/30 stock/bond portfolio: stocks −10%, bonds +3%. What is the portfolio return?', 'weighted', [[[70, -10], [30, 3]]], 'pct1', [-7, -13, 0.9], ok => `0.70 × −10% + 0.30 × 3% = −7% + 0.9% = ${ok}.`),
    c('A', 'A 40/60 stock/bond portfolio: stocks +15%, bonds +4%. What is the portfolio return?', 'weighted', [[[40, 15], [60, 4]]], 'pct1', [19, 9.5, 6], ok => `0.40 × 15% + 0.60 × 4% = 6% + 2.4% = ${ok}.`),
    q('A', 'scenario', 'Lou retires in two years and owns 95% stocks. What change might suit him?', 'Add high-quality bonds', ['Add more small-caps', 'Borrow to buy stocks', 'Sell all bonds'], 'More bonds reduce the risk of a big loss right before he needs the money.'),
    q('A', 'scenario', 'Stocks surged and a 60/40 mix is now 72/28. What restores the target?', 'Rebalance toward bonds', ['Buy more stocks', 'Do nothing ever', 'Sell all bonds'], 'Selling some stocks and buying bonds returns the mix to 60/40.'),
    q('N', 'reasoning', 'Why don’t bonds always rise when stocks fall?', 'Rising rates hurt both', ['Bonds track stocks exactly', 'Laws link them', 'Bonds never move'], 'When inflation and rates climb, stocks and bonds can fall together.'),
    q('N', 'reasoning', 'Why is there no single right stock/bond mix?', 'Goals and horizons differ', ['Mixes are illegal', 'All mixes perform equally', 'Bonds always win'], 'The right mix depends on when money is needed and tolerance for losses.')
  ]
}
];

const exam = [
  xc(1, 'A', 'A $1,000 bond has a 4.5% coupon. What is its yearly interest?', 'share', [1000, 4.5], 'usd2', [4.5, 450, 1045], ok => `Multiply face value by the coupon rate: 4.5% × 1,000 = ${ok}.`),
  x(1, 'F', 'concept', 'What role does a bondholder have?', 'Creditor', ['Owner', 'Director', 'Regulator'], 'Bondholders lend money and are owed payments.'),
  x(2, 'F', 'concept', 'Which Treasury securities have 20- and 30-year terms?', 'Bonds', ['Bills', 'Notes', 'Savings stamps'], 'Treasury bonds are the long-term securities, issued for 20 and 30 years.'),
  x(2, 'A', 'scenario', 'Which bond’s interest is generally exempt from state and local income tax?', 'A Treasury note', ['A corporate bond', 'A junk bond', 'A bank CD'], 'Treasury interest is exempt from state and local income tax.'),
  xc(3, 'A', 'A bond pays $35 a year and trades at $875. What is its current yield?', 'dividendYield', [35, 875], 'pct1', [3.5, 25, 8.75], ok => `Divide the coupon by the price: 35 ÷ 875 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why does an existing bond’s price fall when rates rise?', 'Its fixed coupon looks worse', ['Issuers cut coupons', 'Bonds stop paying', 'Laws require it'], 'Buyers pay less so the old bond’s yield matches new bonds.'),
  xc(4, 'A', 'A $1,000, 2-year bond pays a 3% annual coupon. Similar bonds yield 4%. What is its price?', 'bondPrice', [1000, 3, 4, 2], 'usd2', [1000, 1019.04, 940], ok => `Discounting $30 a year and $1,000 at 4% gives about ${ok}.`),
  x(4, 'F', 'concept', 'When the market rate equals the coupon rate, where does a bond trade?', 'Near par', ['At a big premium', 'At a big discount', 'At zero'], 'Matching rates price the payments at about face value.'),
  x(5, 'A', 'data', 'The 3-month Treasury yields 4.0% and the 10-year yields 4.0%. What shape is this?', 'Flat', ['Normal', 'Inverted', 'Steep'], 'Similar yields across maturities make a flat curve.'),
  x(5, 'N', 'reasoning', 'Why use yield to maturity to compare bonds?', 'It reflects price and coupon', ['It ignores price', 'It is always the coupon', 'It is set by law'], 'YTM puts bonds with different coupons and prices on one basis.'),
  xc(6, 'A', 'A bond fund has duration 7. Rates rise 1 point. About what is its price change?', 'product', [-7, 1], 'pct1', [7, -1, -0.7], ok => `Multiply −duration by the change: −7 × 1 = ${ok}.`),
  x(6, 'F', 'concept', 'Which bond usually has the lowest duration?', 'A 3-month Treasury bill', ['A 30-year bond', 'A 20-year zero', 'A 10-year note'], 'Very short maturities barely react to rate changes.'),
  xc(7, 'A', 'A corporate bond yields 5.8% and a similar Treasury yields 4.3%. What is the spread in points?', 'diff', [5.8, 4.3], 'num1', [10.1, 4.3, 5.8], ok => `Subtract the Treasury yield: 5.8 − 4.3 = ${ok} percentage points.`),
  x(7, 'F', 'concept', 'Bonds rated below BBB are called what?', 'High-yield', ['Investment grade', 'Treasuries', 'Inflation-linked'], 'Below investment grade is high-yield, also called junk.'),
  x(8, 'A', 'scenario', 'Rates fall sharply. Which risk does an owner of a callable 7% bond face?', 'Early repayment', ['Higher coupons', 'Guaranteed default', 'Currency loss'], 'Issuers tend to call high-coupon bonds when they can refinance cheaply.'),
  x(8, 'N', 'reasoning', 'Why do TIPS help against inflation risk?', 'Principal tracks CPI', ['They pay no interest', 'They are callable', 'They are junk bonds'], 'Inflation adjustments help protect real value.'),
  x(9, 'F', 'concept', 'What is a bond ladder?', 'Staggered maturities', ['One single long-term bond', 'A diversified stock fund', 'A single bank certificate'], 'A ladder holds bonds that mature in different years, spreading out reinvestment.'),
  x(9, 'A', 'scenario', 'Ana wants a known payoff date for a 2029 goal. Which fits better?', 'A 2029 bond', ['A bond index fund', 'A junk bond ETF', 'A stock fund'], 'An individual bond held to maturity pays face value on a known date, if paid.'),
  xc(10, 'A', 'A 50/50 stock/bond portfolio: stocks −16%, bonds +2%. What is the portfolio return?', 'weighted', [[[50, -16], [50, 2]]], 'pct1', [-14, -8, -18], ok => `0.50 × −16% + 0.50 × 2% = −8% + 1% = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why might someone near retirement hold more bonds?', 'Less risk of a late loss', ['Bonds grow fastest', 'Bonds are insured', 'Stocks are banned'], 'More bonds reduce the chance of a big drop right before money is needed.')
];

module.exports = {unit: 13, tier: 'compact', status: 'complete', title: 'Bonds and Fixed Income', lessons, exam, sources: SRC};
