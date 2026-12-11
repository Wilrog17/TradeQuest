/* Unit 1: Introduction to Investing. Lessons are data; the app renders them.
   Block types: p, list, callout, calc, table, check, classify, think, tool.
   Every figure below was recomputed in code (see test.js). Company names in examples are fictional. */
const quizzes = require('./unit01-quizzes');
const SRC = {
  intro:['SEC Office of Investor Education','Introduction to Investing','https://www.investor.gov/introduction-investing'],
  stocks:['SEC Office of Investor Education','Stocks – FAQs','https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks'],
  bonds:['SEC Office of Investor Education','Bonds – FAQs','https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds'],
  etf:['SEC Office of Investor Education','Exchange-Traded Funds (ETFs)','https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2'],
  mf:['SEC Office of Investor Education','Mutual Funds','https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds'],
  alloc:['SEC Office of Investor Education','Asset Allocation and Diversification','https://www.investor.gov/introduction-investing/getting-started/asset-allocation'],
  risk:['SEC Office of Investor Education','Risk and return (classroom resource)','https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/risk-and-return'],
  compound:['SEC Office of Investor Education','Compound Interest (glossary)','https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest'],
  cpi:['U.S. Bureau of Labor Statistics','Consumer Price Index Frequently Asked Questions','https://www.bls.gov/cpi/questions-and-answers.htm'],
  fdic:['FDIC','Understanding Deposit Insurance','https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance'],
  sipc:['SIPC','What is SIPC?','https://www.sipc.org/for-investors/introduction'],
  tips:['TreasuryDirect','Treasury Inflation-Protected Securities (TIPS)','https://treasurydirect.gov/marketable-securities/tips/'],
  guide:['SEC Office of Investor Education','Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing','https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset']
};

const lessons = [
{ title:'What Is Investing?', level:'Foundational', minutes:12,
  objectives:['Define investing and explain what separates it from saving.','Name the two ways an investment can pay you and calculate total return.','Tell ownership investments from lending investments.','Explain the difference between an unrealized and a realized loss.'],
  intro:'Money sitting still buys the same things next year, or fewer. Investing is the decision to put money to work: you hand it to a business, a government or a fund, and you accept uncertainty in exchange for the chance of ending up with more. This lesson gives you the vocabulary and the one formula you will use for the rest of the course.',
  sections:[
  {h:'Saving versus investing', blocks:[
    {p:'**Saving** means setting money aside in a place where its dollar value is protected, such as an insured bank account. **Investing** means buying an asset, something you own that can produce income or change in value, in the hope that it ends up worth more than you paid. The difference is not the amount of effort. It is what you are promised.'},
    {p:'Bank deposits are insured by the FDIC, which covers at least $250,000 per depositor, per ownership category, at each insured bank. That insurance does not cover stocks, bonds or mutual funds, even when a bank sells them. Brokerage accounts have a different safety net: SIPC protects the cash and securities in your account, up to $500,000, if the brokerage firm itself fails. It does not protect you from market loss. An investment that falls in price is not a failure of the firm, so nobody reimburses you.'},
    {callout:'Savings protect the dollar amount. Investments trade that protection for the possibility of growth.', title:'The trade'},
    {check:{q:'Your brokerage firm stays healthy, but the stock you hold falls 30%. What does SIPC do?', o:['Nothing; SIPC covers broker failure only','Replaces up to $500,000 of the loss','Refunds stock losses but not bonds','Covers it if bought this year'], why:'SIPC steps in when a member firm fails and your assets are missing. The SIPC itself states it does not protect against market loss.'}}
  ]},
  {h:'Two ways an investment pays', blocks:[
    {p:'Every return comes from one or both of these sources. **Income** is cash paid to the owner while they hold the asset: interest from a bond, a dividend from a company, rent from a property. **Capital gain** is the rise in the asset’s price above what you paid. If the price falls, the result is a capital loss.'},
    {calc:{title:'Worked example: total return', given:['You buy 10 shares at $50 each.','The company pays $0.80 per share in dividends while you hold.','You sell all 10 shares at $56.'], steps:['Amount invested: 10 × $50 = $500.','Capital gain: 10 × ($56 − $50) = $60.','Dividends received: 10 × $0.80 = $8.','Total gain: $60 + $8 = $68.','Total return = $68 ÷ $500 = 13.6%.'], result:'Total return = (ending value − starting value + income) ÷ starting value = 13.6%'}},
    {check:{q:'You pay $2,000. A year later it’s worth $2,150 and paid $30 in income. What is the total return?', o:['9.0%','7.5%','1.5%','10.5%'], why:'($2,150 − $2,000 + $30) ÷ $2,000 = $180 ÷ $2,000 = 9.0%. 7.5% leaves out the income; 1.5% counts only the income.', wrong:['7.5% counts only the price rise and leaves out the $30 of income.','1.5% counts only the $30 of income and leaves out the $150 price rise.','10.5% adds the income twice; the total gain is $150 + $30 = $180.']}}
  ]},
  {h:'Owning versus lending', blocks:[
    {p:'When you buy a **stock** you become a part-owner of a company. You share in its profits and its price swings, and nothing is promised. When you buy a **bond** you lend money. The issuer promises to pay interest on a schedule and return your principal on a set date. Because a lender is promised specific payments and an owner is promised nothing, bonds are usually less uncertain than stocks, but they can still lose value if the borrower cannot pay, or if interest rates rise and your bond’s price falls.'},
    {table:{head:['','Stock (owner)','Bond (lender)'], rows:[['What you hold','A share of a company','A loan to a company or government'],['Payments','Dividends, if the company chooses to pay','Interest, as promised'],['If the company fails','Owners are paid last and may get nothing','Lenders are paid before owners'],['Upside','Not limited','Limited to the interest and principal']]}}
  ]},
  {h:'Unrealized versus realized', blocks:[
    {p:'If you paid $1,000 and the investment is now worth $800, you have a **paper (unrealized) loss**. It becomes **realized** only if you sell at $800. Until then the price can recover or fall further. This matters because many beginners treat a falling price as a decision already made. It is not. Selling is the decision.'},
    {think:{prompt:'You own a stock that is down 20%. Is “I have lost $200” the right description?', reveal:'Only partly. The value has dropped by $200, but the loss is unrealized. Whether you should hold or sell depends on whether the reasons you bought still hold and what you need the money for, not on the fact of the drop alone.'}}
  ]}],
  terms:[['Asset','Something you own that can produce income or change in value.'],['Income','Cash an asset pays you, such as interest, dividends or rent.'],['Capital gain / loss','The rise or fall in an asset’s price versus what you paid.'],['Total return','Capital gain plus income, divided by the amount invested.'],['Unrealized loss','A drop in value on an investment you still hold.'],['SIPC','Protects customers if a brokerage firm fails. Not a guarantee against market loss.']],
  recap:['Investing means buying assets with an uncertain payoff; saving protects the dollar amount.','Returns come from income, price change, or both.','Stocks are ownership and carry no promises; bonds are loans with promised payments.','A loss is not realized until you sell.'],
  sources:[SRC.intro,SRC.stocks,SRC.fdic,SRC.sipc]},

{ title:'How Investing Creates Wealth', level:'Foundational', minutes:14,
  objectives:['Explain why owning part of a productive business can create new value.','Calculate earnings per share and a price from a P/E multiple.','Describe the time value of money and compute a present value.','Separate value created by a business from gains that only move between traders.'],
  intro:'If investing were only buying low and selling high, it would be a game of passing the same money around. Long-run investing works because the money funds something that produces more than it costs. This lesson shows where the extra value comes from and how price follows it.',
  sections:[
  {h:'Where the value comes from', blocks:[
    {p:'A company raises money, uses it to build things, hire people and sell products, and keeps what is left after paying suppliers, workers, lenders and taxes. That remainder is **profit** (net income) and it belongs to the owners. Owners can receive it as dividends or let the company reinvest it to grow. A lender receives interest because the borrower expects to earn more with the money than the interest costs.'},
    {p:'Compare that with trading. When one investor sells a share to another at a higher price, the buyer’s later result depends on the price moving again. Before costs, a trade moves value from one side to the other. What grows the total is the business earning more over time.'}
  ]},
  {h:'How earnings turn into price', blocks:[
    {p:'**Earnings per share (EPS)** is net income divided by the number of shares. The **price-to-earnings ratio (P/E)** is the share price divided by EPS: it says how many dollars investors pay for each dollar of yearly earnings. Rearranged, **price = EPS × P/E**. A price can therefore rise for two reasons: earnings grow, or investors become willing to pay a higher multiple for those earnings.'},
    {calc:{title:'Worked example: Harbor Foods (fictional)', given:['Net income $90 million; 30 million shares.','Investors currently pay a P/E of 12.','Next year, net income grows 10% and the P/E stays at 12.'], steps:['EPS now = $90M ÷ 30M = $3.00.','Price now = $3.00 × 12 = $36.00.','Net income next year = $90M × 1.10 = $99M; EPS = $99M ÷ 30M = $3.30.','Price next year = $3.30 × 12 = $39.60, a 10% rise.'], result:'With the multiple unchanged, the price grows at the rate of earnings. If investors had paid 15 times, the price would have been $49.50.'}},
    {check:{q:'A company earns $4 per share and its stock trades at $60. What is the P/E ratio?', o:['15','240','0.07','56'], why:'P/E = price ÷ EPS = $60 ÷ $4 = 15. 240 multiplies instead of dividing; 0.07 inverts the ratio.'}}
  ]},
  {h:'The time value of money', blocks:[
    {p:'A dollar today is worth more than a dollar later because today’s dollar can be put to work. If you can earn 10% a year, $1,000 today becomes $1,100 in a year. Run it backward and $1,100 a year from now is worth only **$1,000 today**. Converting a future amount to today’s value is called **discounting**: present value = future value ÷ (1 + r)ⁿ.'},
    {calc:{title:'Worked example: present value', given:['You are promised $5,000 in two years.','You could otherwise earn 8% a year.'], steps:['Divide by (1.08)² = 1.1664.','$5,000 ÷ 1.1664 = $4,286.69.'], result:'The promise is worth about $4,287 today. If someone offers you $4,000 for it, you are giving up value.'}},
    {p:'Valuing a company or a bond in later units is this same step repeated: estimate the payments, then discount them back.'}
  ]},
  {h:'Why investors expect a premium', blocks:[
    {p:'People will not lend or buy ownership in an uncertain business unless the expected reward beats a safe alternative. That extra expected reward for bearing uncertainty is called a **risk premium**. “Expected” is the key word: it is an average over many possible outcomes, not a promise for any one of them.'}
  ]}],
  terms:[['Profit (net income)','What remains after expenses, interest and taxes.'],['EPS','Net income ÷ shares outstanding.'],['P/E ratio','Price ÷ EPS.'],['Present value','What a future payment is worth today at a chosen discount rate.'],['Discount rate','The yearly return used to convert future money to today’s value.'],['Risk premium','Extra expected return for accepting uncertainty.']],
  recap:['Business profit is the source of long-run value for owners; trading mostly moves it between people.','Price = EPS × P/E, so it moves with earnings and with the multiple investors pay.','Present value = future value ÷ (1 + r)ⁿ.','A risk premium is an expectation, not a guarantee.'],
  sources:[SRC.intro,SRC.stocks,SRC.risk]},

{ title:'Risk, Return, and Time', level:'Applied', minutes:16,
  objectives:['Define risk as uncertainty of outcomes and name two ways to measure it.','Explain why a 50% loss needs a 100% gain to recover.','Compute an average return and a compound (geometric) return and say why they differ.','Use a simulation to see how holding period changes the chance of a loss, and state its limits.'],
  intro:'Higher potential returns come with higher uncertainty. That sentence is easy to say and hard to feel. This lesson puts numbers on it, and then shows what time does to the picture and what it does not.',
  sections:[
  {h:'What risk means', blocks:[
    {p:'In investing, **risk** is the uncertainty about what you will end up with, including the chance of losing money. Two common measures: **volatility**, usually the standard deviation of returns, which says how widely results scatter around their average; and **drawdown**, the fall from a previous peak to a later low. Volatility is symmetric, so large gains count as much as large losses. Drawdown is closer to how it feels.'},
    {calc:{title:'Worked example: standard deviation', given:['Three yearly returns: 4%, 8%, 12%.'], steps:['Average = (4 + 8 + 12) ÷ 3 = 8%.','Deviations from the average: −4, 0, +4. Squared: 16, 0, 16.','Sample variance = (16 + 0 + 16) ÷ (3 − 1) = 16.','Standard deviation = √16 = 4%.'], result:'A series that moved 0%, 8%, 16% has the same average but a standard deviation of 8%: more risk for the same average.'}},
    {p:'The SEC’s investor education puts the relationship plainly: the greater the potential return, the greater the risk. The relationship is about expectations. A riskier asset has not earned more in every period, or it would not be risky.'}
  ]},
  {h:'Why losses cost more than gains', blocks:[
    {p:'Losses and gains are not symmetric. After a fall, you have less money working for you, so the climb back is steeper. Recovery needed = 1 ÷ (1 − loss) − 1.'},
    {table:{head:['Loss','Gain needed to get back to even'], rows:[['−10%','+11.1%'],['−20%','+25.0%'],['−30%','+42.9%'],['−50%','+100%']]}},
    {p:'The same effect makes an average return misleading. A portfolio that gains 50% and then loses 50% has an average return of 0%, but $10,000 becomes $15,000 and then $7,500, a **25% loss**.'},
    {calc:{title:'Worked example: average versus compound return', given:['Three years of returns: +10%, −20%, +30%.'], steps:['Arithmetic average = (10 − 20 + 30) ÷ 3 = 6.67%.','Growth factors multiply: 1.10 × 0.80 × 1.30 = 1.144, so total gain = 14.4%.','Compound (geometric) annual return = 1.144^(1/3) − 1 = 4.59%.'], result:'The rate that actually reproduces your ending value is 4.59%, not 6.67%. The gap widens as returns get more volatile.'}},
    {check:{q:'An investment falls 20%. What gain is needed to get back to the starting value?', o:['25%','20%','30%','12.5%'], why:'If you start with 100 and fall to 80, you need 20 ÷ 80 = 25% on the smaller base.'}}
  ]},
  {h:'What time does and does not do', blocks:[
    {p:'Over longer holding periods, short-term swings tend to offset one another, so the chance of ending below your starting value usually falls. Time reduces the chance of a loss; it does not remove it, and it does not protect money you will need soon. Use the simulation to see the pattern. Its assumptions are stated, because a simulation is only as good as them.'},
    {tool:'horizon'},
    {think:{prompt:'Why would you not put next year’s tuition money in a high-volatility investment, even if the long-run odds look good?', reveal:'Because your time horizon is one year, not twenty. The one-year row of the simulation shows a meaningful chance of loss, and you cannot wait for recovery when the bill arrives on a fixed date.'}}
  ]},
  {h:'Three different things people call “risk”', blocks:[
    {list:['**Risk tolerance:** how much fluctuation you can sit through without abandoning your plan.','**Risk capacity:** how much loss your finances can absorb without harming your goals.','**Risk need:** the return your goal requires. A goal needing a high return may force more risk than you like, which is a reason to adjust the goal, the timeline, or the savings amount.']}
  ]}],
  terms:[['Risk','Uncertainty about outcomes, including loss.'],['Volatility','How widely returns scatter, measured as standard deviation.'],['Drawdown','Fall from a peak to a later low.'],['Geometric return','The compound yearly rate that matches the ending value.'],['Time horizon','How long until you need the money.'],['Risk tolerance / capacity','What you can stand emotionally / afford financially.']],
  recap:['Risk is uncertainty, measured by volatility and drawdown.','Recovery needed = 1 ÷ (1 − loss) − 1; a 50% loss needs a 100% gain.','Compound return is below the arithmetic average when returns vary.','Longer horizons lower the chance of a loss but cannot eliminate it.'],
  sources:[SRC.risk,SRC.intro,SRC.guide]},

{ title:'Investing Versus Speculating', level:'Applied', minutes:13,
  objectives:['State the features that distinguish investing, speculating and gambling.','Calculate the expected value of a bet and interpret it.','Classify real-style decisions and explain the reasoning.','Recognize that the line is a spectrum and that speculation is a choice with costs.'],
  intro:'People use “investing” for everything from a 30-year retirement plan to buying a stock because it went up today. The label matters because the habits, costs and expected results are different. This lesson gives you tests you can apply to any decision.',
  sections:[
  {h:'Three tests', blocks:[
    {p:'**1. Source of return.** An investor expects to be paid by the asset itself: profits, interest, rent. A speculator mainly expects someone else to pay a higher price later. **2. Basis for the decision.** Investing rests on analysis of what the asset can earn and what it costs. Speculation rests on a view about price movement, sentiment or timing. **3. Time and risk control.** Investors usually have a longer horizon and a plan for how much they can lose. Speculators often hold briefly, concentrate positions, or use borrowed money (leverage).'},
    {p:'**Gambling** is a further step: the outcome depends on chance, and no productive asset stands behind it. The expected result for the player is negative, by design.'},
    {table:{head:['','Investing','Speculating','Gambling'], rows:[['Return comes from','Earnings, interest, rent','Price change','Chance outcome'],['Decision based on','Analysis of value','Expected price move','Odds set by the house'],['Typical horizon','Years','Days to months','One event'],['Expected value','Positive, uncertain','Unknown, often near zero after costs','Negative']]}}
  ]},
  {h:'Expected value', blocks:[
    {p:'**Expected value (EV)** is the average result if you could repeat a bet many times: multiply each outcome by its probability and add them up. A bet is worth taking, as a pure matter of money, only if the EV exceeds its cost.'},
    {calc:{title:'Worked example: a long-shot ticket', given:['A $2 ticket has a 1-in-500,000 chance of winning $400,000.'], steps:['EV of the prize = (1 ÷ 500,000) × $400,000 = $0.80.','Cost = $2.00.','Expected result per ticket = $0.80 − $2.00 = −$1.20.'], result:'On average you lose $1.20 on each $2.00 ticket. Buying many tickets does not fix that; it repeats it.'}},
    {p:'Speculation in markets is not always negative-EV, but it is harder to know. Costs, taxes and the fact that the other side of the trade also thinks it is right all reduce the odds you have an edge.'}
  ]},
  {h:'Where to draw the line', blocks:[
    {p:'It is a spectrum, and some speculation is a reasonable choice if the amount is small enough to lose. The danger is mislabeling: believing you are investing while taking speculative risks, or sizing a speculation as if it were a retirement plan. Fast-moving prices, borrowed money and short-dated contracts are signs you have moved toward the speculative end.'},
    {classify:{prompt:'Classify each decision.', labels:['Investing','Speculating','Gambling'], items:[
      ['Putting a fixed amount each month into a diversified fund for retirement 25 years away.',0,'The return comes from the many companies the fund owns, the horizon is long, and risk is spread.'],
      ['Buying a stock only because it rose 40% this week, planning to sell next week if it keeps going.',1,'The only reason is expected price movement over a short span, with no view of what the company earns.'],
      ['Studying a company’s earnings, debts and prices, then buying a small stake planning to hold for years.',0,'Decision based on analysis of what the business can earn, with a long horizon.'],
      ['Buying a scratch-off ticket.',2,'The outcome is chance, there is no productive asset, and the expected result is negative.'],
      ['Borrowing money to buy a very volatile asset hoping it doubles this month.',1,'Short horizon, price-movement thesis and leverage that can magnify losses.']]}}
  ]}],
  terms:[['Speculation','Taking risk mainly in hope of profiting from price movement.'],['Gambling','Wagering on a chance outcome with negative expected value.'],['Expected value','Probability-weighted average of the possible results.'],['Leverage','Using borrowed money to increase a position.'],['Time horizon','How long you intend to hold.']],
  recap:['Test the source of return, the basis for the decision, and the time and risk control.','EV = Σ probability × outcome; compare it with the cost.','It is a spectrum; size speculation as money you can afford to lose.'],
  sources:[SRC.intro,SRC.risk]},

{ title:'Understanding Asset Classes', level:'Applied', minutes:15,
  objectives:['Describe the main asset classes and how each one earns a return.','Match each class to its main risks.','Calculate a portfolio’s result from its allocation.','Explain asset allocation, diversification and rebalancing, and compute a rebalancing trade.'],
  intro:'A portfolio is not a list of stocks. It is a mix of different kinds of assets that respond differently to the same news. This lesson maps the main kinds and shows why the mix, not any single pick, does most of the work of shaping your experience.',
  sections:[
  {h:'The main classes', blocks:[
    {table:{head:['Class','What you hold','Return comes from','Main risks'], rows:[['Cash and equivalents','Bank deposits, Treasury bills, money market funds','Interest','Inflation erodes it; low return'],['Bonds','Loans to governments and companies','Interest, plus price change','Interest-rate risk, credit risk'],['Stocks (equities)','Ownership in companies','Dividends and price growth','Large and uncertain price swings'],['Real estate','Property or property funds','Rent and price change','Local markets, borrowing costs, hard to sell fast'],['Commodities','Goods like oil, metals, grain','Price change only','No income; prices swing widely'],['Alternatives','Private funds, collectibles, other','Varies','Hard to value, often costly, may be illiquid']]}},
    {p:'The SEC’s starting list for a beginner is stocks, bonds and cash. Newer or unusual products, including digital assets, tend to be more speculative and often lack the earnings or interest payments that let you analyze them. Study them as a separate topic before treating them as a core holding.'},
    {check:{q:'Which asset class pays no income and earns a return only if its price rises?', o:['Commodities','Bonds','Dividend-paying stocks','Treasury bills'], why:'A barrel of oil or an ounce of metal produces no interest or dividends. Bonds and T-bills pay interest and dividend stocks pay dividends.'}}
  ]},
  {h:'Asset allocation, diversification, rebalancing', blocks:[
    {p:'**Asset allocation** is how you divide money among classes, for example 60% stocks and 40% bonds. The right mix is personal and depends on your time horizon and risk tolerance. **Diversification** means spreading across many holdings so that one poor performer does less damage. Classes can behave differently at the same time because they respond to different forces: rising rates hurt many bonds, a recession hurts many company profits.'},
    {calc:{title:'Worked example: what an allocation does', given:['$10,000 split 60% stocks, 40% bonds.','Stocks fall 20% and bonds gain 2% in the same period.'], steps:['Stocks: $6,000 × 0.80 = $4,800.','Bonds: $4,000 × 1.02 = $4,080.','Total = $8,880, a 11.2% loss.'], result:'The same fall in stocks would have cost $2,000 (20%) with no bonds. The bonds cut the loss to $1,120, at the cost of lower growth in good years.'}},
    {p:'Over time the winners grow faster, so your mix drifts. **Rebalancing** means trading back to your target.'},
    {calc:{title:'Worked example: rebalancing', given:['Target 60/40 on a $10,000 portfolio.','Stocks rise 25%; bonds are unchanged.'], steps:['Stocks: $6,000 × 1.25 = $7,500. Bonds: $4,000.','Total = $11,500; stocks are now 7,500 ÷ 11,500 = 65.2% of the portfolio.','Target stocks = 60% × $11,500 = $6,900.','Sell $7,500 − $6,900 = $600 of stocks and buy $600 of bonds.'], result:'Rebalancing sells some of what rose and buys some of what lagged, which keeps your risk where you chose it.'}}
  ]},
  {h:'Try it in TradeQuest', blocks:[
    {p:'The Portfolio page shows your simulated allocation, and the next tool uses the **DEMO** sample prices to show how combining holdings changes the swings you would have experienced. The prices come from made-up companies and say nothing about real markets.'},
    {tool:'diversify'}
  ]},
  {h:'Matching asset classes to goals', blocks:[
    {p:'No class is good or bad on its own. The question is what each one is for. Cash and short-term, insured deposits are for money you will need soon, because they hold their value in dollars. Bonds can provide income and usually, though not always, a steadier path than stocks. Stocks are the main source of long-term growth, with the cost of large and uncertain swings. Real estate, commodities and alternatives have specific roles, costs and risks that need their own study.'},
    {list:['Write down each goal, the date you will need the money, and how much of a fall you could tolerate.','Assign short-term goals to stable assets and long-term goals to growth assets, not the reverse.','Review the mix when your goals or circumstances change, not when the news does.','Remember that diversification lowers the odds and size of large losses; it cannot remove them.']},
    {think:{prompt:'A friend holds only one asset class because it did best last year. What question would you ask before agreeing it is a good plan?', reveal:'Ask what the money is for and when it is needed. Last year’s result says little about next year, and a single class leaves the portfolio exposed to whatever hurts that class.'}}
  ]}],
  terms:[['Asset class','A group of investments with similar features and behavior.'],['Asset allocation','The mix of asset classes in a portfolio.'],['Diversification','Spreading money across many holdings to reduce the damage from any one.'],['Rebalancing','Trading back to the target mix after prices move.'],['Equity','Ownership in a company.'],['Illiquid','Hard to sell quickly without accepting a lower price.']],
  recap:['Each class earns its return differently and carries different risks.','The mix is a personal decision that depends on horizon and tolerance.','Diversification works because holdings do not all move together.','Rebalancing returns you to your chosen risk level.'],
  sources:[SRC.alloc,SRC.guide,SRC.risk]},

{ title:'Stocks, Bonds, ETFs, and Mutual Funds', level:'Applied', minutes:17,
  objectives:['Explain how stocks and bonds pay and what can go wrong with each.','Calculate a bond’s annual interest and current yield.','Describe how mutual funds and ETFs are built, priced and traded.','Compute NAV and the dollar cost of an expense ratio over time.'],
  intro:'You can own the same companies and bonds directly or through a fund. The container changes how you buy, what it costs and how prices behave. This lesson covers all four.',
  sections:[
  {h:'Stocks', blocks:[
    {p:'A stock is a share of ownership. Returns come from dividends, which the company may pay or may not, and from price change. Common stockholders are paid after lenders if a company fails and may receive nothing. The price reflects what investors collectively expect about future earnings, so it moves with news and with changing expectations.'}
  ]},
  {h:'Bonds', blocks:[
    {p:'A bond is a debt security, like an IOU. The **face (par) value** is repaid at **maturity**, and the issuer pays interest on a schedule at the stated **coupon rate**. Two main risks: **credit risk**, the issuer may fail to pay; and **interest-rate risk**, if market rates rise, older bonds paying less become worth less if you sell before maturity.'},
    {calc:{title:'Worked example: coupon and current yield', given:['A bond with $1,000 face value pays a 4.5% coupon.','It currently trades at $900.'], steps:['Annual interest = 4.5% × $1,000 = $45.','Current yield = $45 ÷ $900 = 5.0%.','If held to maturity you would also collect the $100 difference between $900 and $1,000, if the issuer pays.'], result:'The price fell below face value because market rates are higher than 4.5%. A buyer wants a yield close to those rates, so the price adjusts down.'}},
    {check:{q:'Market interest rates rise sharply. What usually happens to the price of an existing fixed-rate bond?', o:['It falls','It rises','It stays at face value','It becomes exactly equal to its coupon'], why:'New bonds pay more, so older lower-rate bonds must sell at a discount to offer buyers a competitive yield.'}}
  ]},
  {h:'Mutual funds and ETFs', blocks:[
    {p:'A fund pools money from many investors to buy a basket of securities. You own shares of the fund, and each share is a slice of everything it holds. An **index fund** aims to match a market index, for example the S&P 500 (500 large U.S. companies) before fees. An **actively managed** fund tries to beat a benchmark, and results depend on the manager.'},
    {p:'Buying or selling a **mutual fund** happens at the next calculated net asset value (NAV), after your order is placed. An **ETF** trades on an exchange throughout the day at a market price that may differ from NAV; the difference is a premium or discount. The first U.S. ETF, which tracks the S&P 500, launched in 1993.'},
    {table:{head:['','Stock','Bond','Mutual fund','ETF'], rows:[['You own','A company','A loan','Share of a pool','Share of a pool'],['Pays','Dividends, price change','Interest, principal','Passes on income and gains','Passes on income and gains'],['How you trade','Exchange, market price','Dealer market','Next NAV price','Exchange, market price'],['Main extra cost','Trading cost','Trading cost','Fund fees','Fund fees, trading spread']]}},
    {calc:{title:'Worked example: NAV', given:['A fund holds $820 million of assets and owes $20 million.','It has 40 million shares outstanding.'], steps:['Net assets = $820M − $20M = $800M.','NAV per share = $800M ÷ 40M = $20.00.'], result:'If an ETF trades at $20.16 when NAV is $20.00, it is at a 0.8% premium.'}}
  ]},
  {h:'Fees compound too', blocks:[
    {p:'Funds deduct their costs from the fund’s assets, so you pay indirectly. The **expense ratio** is that yearly cost as a percentage of assets. Small percentages become large dollar amounts over time because they come off every year’s growth.'},
    {calc:{title:'Worked example: cost of an expense ratio', given:['$10,000 invested for 30 years.','The holdings earn 7% a year before fees.','Fund A charges 0.10%; Fund B charges 1.00%.'], steps:['Fund A grows at 6.9%: $10,000 × 1.069³⁰ = $74,017.','Fund B grows at 6.0%: $10,000 × 1.06³⁰ = $57,435.'], result:'A 0.9-point difference in yearly fees costs $16,582, about 22% of the ending value of Fund A.'}},
    {tool:'compound'}
  ]}],
  terms:[['Coupon','The interest rate a bond pays on its face value.'],['Maturity','The date the bond’s principal is repaid.'],['Credit risk','The issuer may not pay.'],['Index fund','A fund designed to match an index.'],['NAV','Fund assets minus liabilities, divided by shares.'],['Expense ratio','A fund’s yearly cost as a percent of assets.']],
  recap:['Stocks are ownership; bonds are loans with credit and interest-rate risk.','Current yield = annual interest ÷ price.','Mutual funds trade at NAV; ETFs trade at market prices that can differ from NAV.','Fees compound against you, so small differences matter.'],
  sources:[SRC.stocks,SRC.bonds,SRC.etf,SRC.mf]},

{ title:'Inflation and Purchasing Power', level:'Applied', minutes:14,
  objectives:['Define inflation and describe how the CPI measures it.','Calculate how inflation erodes the value of cash.','Convert a nominal return to a real return.','Explain what inflation means for holding cash and for inflation-linked bonds.'],
  intro:'A balance of $1,000 is the same number next year no matter what happens to prices. What it can buy is another matter. Inflation is the quiet cost of holding money, and the reason an investment’s return must be judged after prices are taken into account.',
  sections:[
  {h:'What inflation is and how it is measured', blocks:[
    {p:'**Inflation** is a general rise in prices across the economy over time. In the U.S., the Bureau of Labor Statistics publishes the **Consumer Price Index (CPI)**: the average change over time in prices paid by consumers for a market basket of goods and services. CPI is often called a cost-of-living index, but the BLS notes it differs from a complete one, so it is better read as the change in the cost of a fixed basket. Your own inflation depends on what you buy.'},
    {p:'**Purchasing power** is what a given amount of money can buy. If prices rise 3% a year, each dollar buys less each year.'},
    {calc:{title:'Worked example: erosion of cash', given:['$1,000 held as cash for 10 years.','Inflation of 3% a year.'], steps:['Prices after 10 years = 1.03¹⁰ = 1.3439 times today’s.','Purchasing power = $1,000 ÷ 1.3439 = $744.09 in today’s dollars.'], result:'Same $1,000 on the statement, about 26% less in what it buys. Over 24 years at 3%, prices double: the Rule of 72 gives 72 ÷ 3 = 24.'}}
  ]},
  {h:'Nominal versus real returns', blocks:[
    {p:'A **nominal** return is what the account shows. A **real** return is the change in purchasing power. The exact conversion is real = (1 + nominal) ÷ (1 + inflation) − 1. Subtracting the two rates is a good approximation when they are small.'},
    {calc:{title:'Worked example: real return', given:['A savings account pays 1% while inflation is 3%.','An investment earns 6% while inflation is 2.5%.'], steps:['Savings: 1.01 ÷ 1.03 − 1 = −1.94%.','Investment: 1.06 ÷ 1.025 − 1 = 3.41%.'], result:'The savings account loses about 1.9% of purchasing power each year even though the balance grows. The investment adds about 3.4%.'}},
    {check:{q:'Your investment earns 5% in a year when inflation is 3%. What is your real return, closest to?', o:['1.9%','8.0%','2.0% loss','5.0%'], why:'1.05 ÷ 1.03 − 1 = 1.94%. Adding the rates is a common mistake; the real return shrinks the nominal one.'}},
    {tool:'inflation'}
  ]},
  {h:'Cash, bonds and inflation protection', blocks:[
    {p:'Cash is stable in dollars and exposed to inflation. Ordinary bonds pay fixed amounts, so unexpected inflation reduces what those payments buy. **Treasury Inflation-Protected Securities (TIPS)** adjust their principal with the CPI, so what you are repaid keeps its purchasing power. Stocks have no formal link to inflation; whether a company can raise its prices along with its costs matters.'},
    {p:'**Disinflation** is a slowing of inflation: prices still rise, only more slowly. **Deflation** is a fall in the general price level. They are different, and confusing them is a common mistake.'}
  ]},
  {h:'Planning with inflation in mind', blocks:[
    {p:'Inflation matters most for goals that are far away. A cost you will face in twenty years is likely to be higher than it is today, so a plan that targets today’s prices can leave you short even if every dollar was saved on schedule. The practical response is to think in real terms: ask what the money will buy, not only how large the balance will be.'},
    {list:['Compare any expected return with inflation before deciding whether it is enough.','Short-term money belongs in insured, stable places. Long-term money must outrun inflation to keep its purchasing power.','Inflation-linked bonds such as TIPS adjust principal with the CPI, but their market prices still move with interest rates.','Your own inflation depends on what you buy, so the CPI is a guide, not a personal measurement.']},
    {think:{prompt:'Is holding a large amount of cash for twenty years “safe”?', reveal:'It is safe from price swings in the balance, but not from the loss of purchasing power. Safety depends on the risk you are measuring, and over long horizons inflation is a real one.'}}
  ]}],
  terms:[['Inflation','A general rise in prices over time.'],['CPI','Index of the average change in prices paid by consumers for a basket of goods and services.'],['Purchasing power','What an amount of money can buy.'],['Nominal return','Return before adjusting for inflation.'],['Real return','Return after adjusting for inflation.'],['TIPS','Treasury bonds whose principal adjusts with CPI.']],
  recap:['Inflation shrinks what each dollar buys; cash is exposed to it.','Real return = (1 + nominal) ÷ (1 + inflation) − 1.','CPI measures a fixed basket, which may not match your spending.','TIPS adjust principal for inflation; ordinary bonds do not.'],
  sources:[SRC.cpi,SRC.tips,SRC.risk]},

{ title:'Compound Growth', level:'Applied', minutes:16,
  objectives:['Contrast simple interest and compound growth.','Apply FV = PV × (1 + r)ⁿ and the Rule of 72.','Calculate the future value of regular monthly contributions.','Explain why starting early matters more than contribution size, and how losses compound as well.'],
  intro:'Compounding means earning returns on earlier returns. It is simple arithmetic with surprising results because the growth accelerates. This lesson works the numbers so you can see how large the effect is.',
  sections:[
  {h:'Simple versus compound', blocks:[
    {p:'With **simple interest**, you earn only on the original amount. With **compound growth**, each year’s gain is added to the base, so next year’s gain is larger. The future value of one amount is **FV = PV × (1 + r)ⁿ**.'},
    {calc:{title:'Worked example: 30 years at 7%', given:['$10,000 invested once, earning 7% a year.'], steps:['Simple: $700 a year × 30 = $21,000 of interest, so $31,000.','Compound: $10,000 × 1.07³⁰ = $76,122.55.'], result:'Compounding adds $45,122 on top of simple interest. About 57% of the total gain arrives in the last ten years, which is why growth looks slow for a long time and then steep.'}},
    {p:'The **Rule of 72** estimates doubling time: years ≈ 72 ÷ yearly rate in percent. At 8%, about 9 years; the exact figure is 9.006. At 6%, 12 years.'}
  ]},
  {h:'Regular contributions', blocks:[
    {p:'Most people do not invest one lump sum. For a monthly contribution P at monthly rate i for N months, the future value is **P × ((1 + i)ᴺ − 1) ÷ i**, assuming deposits at the end of each month.'},
    {calc:{title:'Worked example: $200 a month', given:['$200 per month for 30 years (360 months).','6% a year, which is 0.5% a month.'], steps:['(1.005)³⁶⁰ = 6.0226.','(6.0226 − 1) ÷ 0.005 = 1,004.5.','$200 × 1,004.5 = $200,903.'], result:'You put in $72,000. The other $128,903, about 64% of the final balance, is growth.'}},
    {check:{q:'At a steady 9% a year, roughly how long does it take money to double?', o:['8 years','9 years','12 years','16 years'], why:'Rule of 72: 72 ÷ 9 = 8 years. 12 years would be the answer at 6%.'}},
    {tool:'compound'}
  ]},
  {h:'Time beats amount', blocks:[
    {p:'Compare two savers who each earn 7% a year. Ana invests $5,000 a year from age 25 to 35 (10 deposits, $50,000 in total) and then stops. Ben waits until 35 and invests $5,000 a year for 30 years, to age 65 ($150,000 in total).'},
    {table:{head:['','Total deposited','Value at 65'], rows:[['Ana (age 25 to 35, then stops)','$50,000','$525,872'],['Ben (age 35 to 65)','$150,000','$472,304']]}},
    {p:'Ana ends with more while depositing a third as much, because her first deposits had 40 years to compound. These are hypothetical constant returns, and real returns vary. The lesson is about the effect of time, not a forecast.'}
  ]},
  {h:'Compounding works against you too', blocks:[
    {p:'The same math applies to costs, debt and losses. A 1% fee is taken from your growth each year. Credit card interest compounds on what you owe. A 30% loss needs a 42.9% gain, as you saw earlier. Because gains and losses both compound, avoiding large losses and high costs matters as much as chasing high returns.'}
  ]},
  {h:'Putting compounding to work in a plan', blocks:[
    {p:'Compounding is a reason to start early and to keep costs low, but it is not a promise. Real returns arrive unevenly, some years are negative, and the figures in a calculator assume a steady rate that no real investment delivers. Use the tool as a way to see how the pieces interact: the starting amount, the contribution, the rate, the years and the fees. Then treat any single result as one illustration, not a forecast.'},
    {list:['More years usually matter more than slightly more money or slightly higher returns.','Fees and losses compound too, so a small yearly cost is not small over decades.','Contributions that you can keep making through bad markets are worth more than ones you stop.','Assume ranges, not a single rate, when you plan.']},
    {think:{prompt:'Why might a plan built on a steady 8% a year be risky even if 8% is close to the long-run average?', reveal:'Because the order and size of yearly returns matter. A large loss early on, when your balance is largest relative to your future contributions, or just before you need the money, can leave you far below the smooth path even if the average is the same.'}}
  ]}],
  terms:[['Simple interest','Interest on the original amount only.'],['Compound growth','Returns earned on earlier returns.'],['Future value','What an amount grows to at a given rate and time.'],['Rule of 72','Years to double ≈ 72 ÷ percent rate.'],['Contribution','Money you add regularly.']],
  recap:['FV = PV × (1 + r)ⁿ; growth accelerates over time.','Rule of 72 gives a quick doubling time.','Regular contributions add up; time in the market matters more than size.','Costs and losses compound too.'],
  sources:[SRC.compound,SRC.intro]},

{ title:'Building an Investment Mindset', level:'Analytical', minutes:14,
  objectives:['Recognize common behavioral biases in investing decisions.','Judge a decision by its process, not only its outcome.','Draft the parts of a written investment plan.','Explain how emotional trading can lock in losses.'],
  intro:'Knowing the math does not stop you from making emotional decisions. Many investors do worse than the investments they own because they buy after prices rise and sell after they fall. This lesson names the common mistakes so you can catch them early.',
  sections:[
  {h:'Biases you will meet', blocks:[
    {list:['**Loss aversion:** a loss feels worse than an equal gain feels good, which pushes people to sell at the bottom or hold losers hoping to “get even”.','**Anchoring:** fixating on a number such as the price you paid, which has no bearing on what the investment is worth now.','**Herd behavior and FOMO:** buying because everyone else is buying, which tends to happen after prices have already risen.','**Overconfidence:** overrating your ability to pick winners or time the market, which leads to too much trading and too-large positions.','**Recency bias:** assuming the recent past will continue.','**Confirmation bias:** seeking only the information that supports what you already believe.']},
    {classify:{prompt:'Which bias is each investor showing?', labels:['Loss aversion','Anchoring','Herd behavior','Overconfidence'], items:[
      ['“I’m not selling until it gets back to what I paid, no matter what the company says.”',1,'The purchase price is an anchor. It is irrelevant to the future of the stock.'],
      ['“Everyone at work is buying this, so I should get in before it goes higher.”',2,'Following the crowd instead of an analysis.'],
      ['“I’ve been right four times, so I’ll put most of my money in my next pick.”',3,'A short streak is being mistaken for skill, leading to oversized risk.'],
      ['“The drop hurts so much that I sold everything, even though my plan said to hold.”',0,'Pain from the loss overrode the plan.']]}}
  ]},
  {h:'Judge process, not just outcome', blocks:[
    {p:'A good decision can have a bad outcome, and a bad decision can get lucky. If you judge only by results you will repeat luck and abandon good habits. Ask: did I have a reason, did I understand the risks, did I size the position sensibly, and did I follow my plan?'},
    {calc:{title:'Worked example: what selling in a panic costs', given:['$10,000 falls 30% to $7,000.','You sell and sit in cash.'], steps:['To return to $10,000 from $7,000 you would need a 42.9% gain.','If you stay invested, a recovery is possible but not guaranteed. If you sell, a rebound has no effect on you.'], result:'Selling converts a paper loss into a realized one. If your plan and time horizon have not changed, selling should be a decision you can explain, not an emotion.'}}
  ]},
  {h:'A written plan', blocks:[
    {p:'A plan made in a calm moment protects you in a stressful one. It should state: **goal** and amount needed; **time horizon**; **risk limits**, such as the largest drop you can accept; **allocation** and why; **rules** for buying, selling and rebalancing; **review** schedule, for example twice a year; and **what would change your mind**.'},
    {think:{prompt:'Write one rule you would set for yourself about how much of your simulated portfolio can sit in a single stock.', reveal:'There is no single right answer. Common limits are in the 5–10% range for one holding, to keep a bad outcome in one stock from dominating the portfolio. What matters is that the rule is written before you are tempted to break it.'}},
    {p:'Regular investing of a fixed amount, called **dollar-cost averaging**, reduces the pressure to pick a moment. It does not guarantee a profit, and it does not protect against loss in a falling market.'}
  ]},
  {h:'Building habits that protect you', blocks:[
    {p:'Knowing a bias exists does not remove it, which is why the defenses in this lesson are structural. A written plan decides in advance what you will do. A checklist slows a decision down. A rule about position size limits how much a single mistake can cost. A review date moves the question “should I change course?” from a panicked moment to a scheduled one.'},
    {list:['Decide the rules while calm: maximum position size, rebalancing date, and what would make you sell.','Wait before acting on a tip or a headline. A delay of a day removes most of the urgency.','Keep a short decision log with the reason for each purchase, so you can judge your process later.','Review on a schedule, not in response to the news.']},
    {think:{prompt:'You notice you check your portfolio several times a day and feel worse each time prices dip. Which habit would you change first, and what rule would replace it?', reveal:'Many investors choose to check on a schedule, such as monthly, and to act only when the written plan says so. Looking more often adds feelings without adding information, because daily moves are mostly noise relative to a multi-year plan.'}}
  ]}],
  terms:[['Behavioral finance','The study of how psychology affects financial decisions.'],['Loss aversion','Losses hurt more than equal gains please.'],['Anchoring','Fixating on a reference number.'],['FOMO','Fear of missing out.'],['Process','The reasoning and rules behind a decision.'],['Dollar-cost averaging','Investing a fixed amount at regular intervals.']],
  recap:['Biases are predictable; naming them helps you catch them.','Judge decisions by process as well as results.','Write the plan before the stress arrives.'],
  sources:[SRC.risk,SRC.guide,SRC.intro]},

{ title:'Your First Investment Analysis', level:'Analytical', minutes:20,
  objectives:['Apply an eight-step framework to evaluate an investment.','Calculate P/E, earnings yield, dividend yield and position size.','Compare two alternatives on return source, risk, cost and fit.','Write a one-sentence thesis with a main risk and a trigger for changing your mind.'],
  intro:'This lesson combines everything in the unit. You will work through a framework on a fictional company, compare it with a fund, and then run the same steps on a DEMO company in TradeQuest. This is an educational exercise, not advice about what to buy.',
  sections:[
  {h:'The eight steps', blocks:[
    {list:['**1. Purpose and horizon:** what is the money for, and when is it needed?','**2. What is it?** A company, a bond, a fund. What does it own or do?','**3. How does it make money?** Earnings, interest, rent, price change.','**4. Return sources:** income, growth, or both, and what you assume.','**5. Risks:** what could reduce earnings or price, and how would you notice?','**6. Costs:** fees, trading costs, taxes.','**7. Position size and fit:** how much, and how does it affect the whole portfolio?','**8. Decision and review:** why buy, what would make you sell, when will you review?']}
  ]},
  {h:'Worked example: a company and a fund (both fictional)', blocks:[
    {table:{head:['','Harbor Foods (stock)','Broad Index Fund (ETF)'], rows:[['Price per share','$40','$50'],['Earnings per share','$2.50','n/a (holds 500 companies)'],['Dividend per share','$1.00','Passes through holdings’ dividends'],['Expected earnings growth','6% a year (assumption)','Follows the index'],['Yearly cost','Trading cost','0.10% expense ratio']]}},
    {calc:{title:'Calculations', given:['Price $40, EPS $2.50, dividend $1.00.'], steps:['P/E = $40 ÷ $2.50 = 16.','Earnings yield = $2.50 ÷ $40 = 6.25%.','Dividend yield = $1.00 ÷ $40 = 2.5%.','Position size: 15 shares × $40 = $600, which is 6% of a $10,000 portfolio.'], result:'Roughly 2.5% of the return would come from dividends; the rest has to come from growth in earnings or price. A 6% growth assumption is not a fact: if it is 2%, the picture changes.'}},
    {p:'Compare using the steps. Harbor Foods concentrates risk in one business: a bad year for its products affects the whole holding. The fund spreads that risk over many companies and charges a small fee, but you cannot get an outcome better than the market it tracks. Neither is “right”. Which fits depends on step 1 and your willingness to research.'},
    {check:{q:'Harbor Foods’ earnings fall 20% and its P/E stays at 16. What happens to the price?', o:['It falls 20%, to $32','It stays at $40','It falls to $34','It rises because the P/E is unchanged'], why:'Price = EPS × P/E. EPS drops to $2.00; $2.00 × 16 = $32, a 20% fall. A constant multiple passes earnings changes straight through to price.'}}
  ]},
  {h:'Try it with DEMO data', blocks:[
    {p:'Pick a practice company, choose a number of shares, and fill in the notes. The prices are DEMO sample data. Your notes are not saved or graded; the point is to practice the steps.'},
    {tool:'analysis'}
  ]},
  {h:'Writing the thesis', blocks:[
    {p:'End every analysis with one sentence in this form: **“I would own this because ___, the main risk is ___, and I would reconsider if ___.”** If you cannot fill all three blanks, you do not understand the investment well enough yet. That is a useful result, and not a failure.'},
    {p:'TradeQuest does not tell you what to buy, and nothing here is personalized advice. Simulated results do not predict real investment results.'}
  ]},
  {h:'Common mistakes when you first analyze', blocks:[
    {p:'Beginners tend to repeat the same few errors. They start with a number instead of a purpose, so a ratio such as P/E looks meaningful before anyone has asked what the money is for. They compare a company with one other company instead of with its peers and its own history. They treat a single year as a trend. And they skip the “what would change my mind?” line, which is the one that protects them from holding on out of habit.'},
    {list:['Start with the purpose and time horizon, then the business, then the numbers.','Use at least two comparisons, such as peers and the company’s own past, before calling something cheap or expensive.','Write the risk and the exit condition before you buy, not after the price moves.','Treat a DEMO result as practice for the process. It is not a forecast and it is not advice.']},
    {think:{prompt:'You finish the first seven steps and like the company, but the risk line is still blank. Which is the more honest conclusion: “risk is low” or “I do not understand this yet”?', reveal:'The second. A blank risk line is information about you, not about the company. Until you can name what could go wrong and how you would notice, you have not finished the analysis.'}}
  ]}],
  terms:[['Earnings yield','EPS ÷ price; the inverse of P/E.'],['Dividend yield','Annual dividend ÷ price.'],['Position size','The share of your portfolio in one holding.'],['Thesis','A short statement of why you would own something and what could prove you wrong.']],
  recap:['Use the same eight steps on every investment.','P/E, earnings yield, dividend yield and position size are quick, useful numbers.','A thesis needs a reason, a main risk and a reason to reconsider.'],
  sources:[SRC.intro,SRC.guide,SRC.etf]}
];

lessons.forEach((l,i) => { l.quiz = quizzes.lessons[i]; });
/* Why each wrong option of a knowledge check is wrong, in the order the options are listed after the correct answer.
   Learners see the reason for the option they chose after a first wrong attempt. */
const WHY_WRONG = {
  'Your brokerage firm stays healthy': ['SIPC does not replace market losses. It protects customers when a member firm fails and assets are missing, up to its limits.', 'SIPC makes no distinction like this: it does not cover a fall in price for stocks or for bonds.', 'The purchase date plays no part. A price decline is a market loss whenever the stock was bought.'],
  'You pay $2,000 for an investment': ['7.5% counts the price gain of $150 but leaves out the $30 of income the investment paid.', '1.5% counts only the $30 of income and ignores the $150 price gain.', '10.5% adds the gain and the income to the starting price instead of dividing the total gain by the starting price.'],
  'A company earns $4 per share': ['240 multiplies price and earnings instead of dividing price by earnings.', '0.07 inverts the ratio: that is earnings divided by price, the earnings yield.', '56 subtracts earnings from price. P/E is a ratio, so it divides.'],
  'An investment falls 20%': ['20% is the gain on the original base. After the fall the base is smaller, so the same dollar gain is a larger percentage.', '30% overshoots: 30% of 80 is 24, which takes 80 past the starting 100.', '12.5% would only recover 10 of the 20 lost, so the balance would still be below its start.'],
  'Which asset class pays no income': ['Bonds pay interest, so their return does not depend only on a price rise.', 'Dividend-paying stocks pay dividends in addition to any price change.', 'Treasury bills pay interest at maturity, which is a return other than price change.'],
  'Market interest rates rise sharply': ['A rise in rates makes older, lower-paying bonds less attractive, so their prices do not rise.', 'Price only equals face value if the bond’s rate matches the market rate. After a sharp rise it does not.', 'A bond’s price does not become equal to its coupon payment. Price and coupon are different amounts.'],
  'Your investment earns 5%': ['8.0% adds the two rates. Inflation reduces what money buys, so it is subtracted, not added.', '2.0% loss gets the direction wrong: 5% nominal is above 3% inflation, so purchasing power grew.', '5.0% is the nominal return. The real return adjusts it for the rise in prices.'],
  'At a steady 9% a year': ['9 years would double money at 8%; at 9% the Rule of 72 gives 72 ÷ 9.', '12 years is the Rule of 72 answer at 6%, a lower rate that takes longer.', '16 years is the answer at about 4.5%, half the rate, so it takes about twice as long.'],
  'Harbor Foods': ['Keeping the price at $40 ignores that price equals EPS times the P/E, and EPS fell.', '$34 is not what the formula gives: a 20% EPS fall at a constant P/E means a 20% price fall.', 'An unchanged multiple does not protect the price. It passes the fall in earnings straight through.']
};
for (const l of lessons) for (const sec of l.sections) for (const b of sec.blocks) if (b.check) {
  const key = Object.keys(WHY_WRONG).find(k => b.check.q.startsWith(k)); if (key) b.check.wrong = WHY_WRONG[key];
}

module.exports = {unit:0, status:'complete', title:'Introduction to Investing', lessons, exam:quizzes.exam, sources:SRC};
