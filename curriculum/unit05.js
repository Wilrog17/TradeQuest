/* Unit 5: Understanding Interest Rates. Lessons 1-3 are here; lessons 4-10 are in unit05-lessons.js and the quiz banks
   and exam in unit05-quizzes.js.
   Figures and rules that change over time (re-check before each release; checked against the sources on 2026-12-10):
   - The FOMC sets a target range for the federal funds rate, 0.25 percentage points wide, at eight scheduled meetings a
     year. This unit deliberately states no current level for the range, for any Treasury yield or for average card APRs.
   - Credit card daily periodic rate: APR ÷ 365 in the CFPB's definitions; some issuers divide by 360.
   - Adjustable-rate mortgages: rate = index + margin; SOFR is a common index; caps limit changes (CFPB CHARM booklet).
   - The shape of the Treasury yield curve changes daily; any shape described here is an example, not the current curve.
   - CARD Act rules: statements delivered at least 21 days before the due date; statements show the time and cost of
     paying only the minimum. Grace periods are an issuer feature, not a legal right.
   - CFPB guidance pages move and can be withdrawn; re-check CFPB links.
   Source URLs were confirmed by web search on 2026-12-10; direct fetches are blocked by this environment's network policy.
   All rates, balances and prices in examples are fictional practice numbers, not current market figures. */
const SRC = {
  aprRate: ['Consumer Financial Protection Bureau', 'What is the difference between a loan interest rate and the APR?', 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-loan-annual-percentage-rate-apr-en-733/'],
  regDD: ['Consumer Financial Protection Bureau', 'Regulation DD (Truth in Savings), Appendix A: Annual Percentage Yield Calculation', 'https://www.consumerfinance.gov/rules-policy/regulations/1030/a/'],
  compound: ['Consumer Financial Protection Bureau', 'What is compound interest?', 'https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1683/'],
  calculator: ['U.S. Securities and Exchange Commission (Investor.gov)', 'Compound Interest Calculator', 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest-calculator'],
  cardTerms: ['Consumer Financial Protection Bureau', 'Credit card agreement definitions', 'https://www.consumerfinance.gov/credit-cards/definitions'],
  payday: ['Consumer Financial Protection Bureau', 'What is an APR on a payday loan and how should I use it?', 'https://www.consumerfinance.gov/ask-cfpb/my-payday-lender-said-my-loan-would-cost-15-percent-but-my-loan-documents-say-the-annual-percentage-rate-apr-is-almost-400-percent-what-is-an-apr-on-a-payday-loan-and-how-should-i-use-it-en-1625/'],
  charm: ['Consumer Financial Protection Bureau', 'Consumer Handbook on Adjustable-Rate Mortgages', 'https://files.consumerfinance.gov/f/documents/cfpb_charm-booklet-web.pdf_202610.pdf'],
  indexMargin: ['Consumer Financial Protection Bureau', 'For an adjustable-rate mortgage (ARM), what are the index and margin, and how do they work?', 'https://www.consumerfinance.gov/ask-cfpb/slug-en-1949/'],
  fedPolicy: ['Board of Governors of the Federal Reserve System', 'The Fed Explained: Monetary Policy', 'https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm'],
  treasury: ['U.S. Department of the Treasury', 'Interest Rate Statistics (Daily Treasury Par Yield Curve Rates)', 'https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics'],
  fomc: ['Federal Reserve Bank of St. Louis', 'The FOMC Conducts Monetary Policy', 'https://www.stlouisfed.org/in-plain-english/the-fomc-conducts-monetary-policy'],
  rateRisk: ['U.S. Securities and Exchange Commission (Investor.gov)', 'Interest Rate Risk: When Interest Rates Go Up, Prices of Fixed-Rate Bonds Fall', 'https://www.investor.gov/news-alerts/investor-bulletins/interest-rate-risk-when-interest-rates-go-prices-fixed-rate-bonds-fal'],
  stlBonds: ['Federal Reserve Bank of St. Louis', 'Why Do Bond Prices and Interest Rates Move in Opposite Directions?', 'https://www.stlouisfed.org/publications/page-one-economics/2023/11/03/why-do-bond-prices-and-interest-rates-move-in-opposite-directions']
};

const lesson1 = {
  title: 'What an Interest Rate Is', level: 'Foundational', minutes: 12,
  objectives: ['Define an interest rate as the price of using money over time.', 'Identify principal, rate and term in a loan or deposit.', 'Explain why lenders charge interest: time, inflation and risk.', 'Tell a change in percentage points from a change in percent.'],
  intro: 'Interest connects almost everything in this course. Savings accounts pay it, loans and credit cards charge it, bonds are built from it, and the Federal Reserve steers the economy by influencing it. This unit starts with the basic idea and builds up to the yield curve and how rates move investment prices.',
  sections: [
    {h: 'The price of money over time', blocks: [
      {p: 'An **interest rate** is the price of using someone else’s money for a period of time, stated as a percentage of the amount per year. When you borrow, you pay interest to the lender. When you deposit money at a bank or buy a bond, you are the lender, and interest is paid to you. The CFPB describes a loan’s interest rate as the cost you pay the lender for borrowing the money.'},
      {p: 'Every interest arrangement has three parts. The **principal** is the amount borrowed or deposited. The **rate** is the yearly percentage charged or paid. The **term** is how long the money is used. Change any one and the interest changes.'},
      {calc: {title: 'Worked example: one year of interest (fictional)', given: ['Jae borrows $2,000 from a credit union at 8% a year for one year, with all the interest due at the end.'], steps: ['Interest: 8% × 2,000 = 0.08 × 2,000 = $160.', 'Total repaid: 2,000 + 160 = $2,160.'], result: 'Jae pays $160 for the use of $2,000 for a year. That $160 is the credit union’s income for lending it.'}},
      {check: {q: 'Lina deposits $5,000 in a one-year CD paying 4%. Who is the lender in this arrangement?', o: ['Lina, because the bank is using her money and pays her interest.', 'The bank, because it holds the account and sets the rate.', 'The FDIC, because it insures the deposit if the bank fails.', 'Nobody, because a CD is a savings product rather than a loan.'], wrong: ['Holding the account does not make the bank the lender. Lina supplies the money, and the bank pays her for using it.', 'The FDIC insures deposits but does not lend or borrow in this arrangement.', 'A deposit is effectively a loan to the bank. That is why the bank pays interest on it.'], why: 'A deposit is money lent to the bank. The bank pays Lina 4% a year for the use of it.'}}
    ]},
    {h: 'Why lenders charge interest', blocks: [
      {p: 'Three ideas explain why money lent today should come back with more. First, **time**: money available now can be spent or invested now, so giving it up has a cost. Second, **inflation**: if prices rise while the money is lent, each dollar repaid buys less, and the rate has to make up for that. Third, **risk**: the borrower might not repay, so lenders charge more to borrowers who seem less likely to pay. Lessons 7 and 8 return to these ideas.'},
      {table: {head: ['Reason', 'What the lender gives up or risks', 'Effect on the rate'], rows: [['Time', 'Using the money now', 'Longer terms often pay more'], ['Inflation', 'Buying power of the dollars repaid', 'Higher expected inflation pushes rates up'], ['Risk', 'Not being repaid in full', 'Riskier borrowers pay more']]}}
    ]},
    {h: 'Percent versus percentage points', blocks: [
      {p: 'Rates are themselves percentages, which makes changes easy to misread. If a rate goes from 4% to 5%, it rose by **1 percentage point**, but by **25 percent** of its old level (1 ÷ 4). News reports usually describe rate changes in percentage points, or in **basis points**, where 1 basis point is one hundredth of a percentage point. A rise of 25 basis points is a rise of 0.25 percentage points.'},
      {check: {q: 'A savings rate rises from 2.00% to 2.50%. Which description is correct?', o: ['It rose 0.5 percentage points, or 50 basis points.', 'It rose 0.5 percent of its old level.', 'It rose 50 percentage points.', 'It rose 2.5 basis points.'], wrong: ['Relative to 2.00%, a 0.5-point rise is a 25% increase, not 0.5%.', 'A 50-point rise would take the rate to 52%. The change is half of one percentage point.', 'A basis point is 0.01 percentage points, so 0.5 points is 50 basis points, not 2.5.'], why: '2.50 − 2.00 = 0.50 percentage points, which is 50 basis points. In relative terms it is a 25% increase.'}},
      {think: {prompt: 'A headline says “card rates jumped 10%.” Why might you want to know whether it meant 10 percent or 10 percentage points?', reveal: 'A 10 percent rise on a 20% APR takes it to 22%. A 10 percentage-point rise takes it to 30%. The same words can describe very different costs, so check which is meant.'}}
    ]}
  ],
  terms: [['Interest rate', 'The yearly price of using money, stated as a percentage of the amount.'], ['Principal', 'The amount of money borrowed or deposited.'], ['Term', 'The length of time the money is borrowed or deposited.'], ['Percentage point', 'The arithmetic difference between two percentages, such as 4% to 5%.'], ['Basis point', 'One hundredth of a percentage point (0.01%).']],
  recap: ['An interest rate is the yearly price of using money.', 'Principal, rate and term together determine interest.', 'Lenders charge for time, expected inflation and risk.', 'Rate changes are often given in percentage points or basis points, not percent.'],
  sources: [SRC.aprRate, SRC.compound]
};

const lesson2 = {
  title: 'Simple Interest and Compounding Frequency', level: 'Foundational', minutes: 13,
  objectives: ['Calculate simple interest over several years.', 'Explain how compounding frequency changes the interest earned.', 'Calculate interest compounded monthly for one year.', 'Explain why more frequent compounding helps savers and costs borrowers.'],
  intro: 'Unit 1 showed how compounding makes money grow faster over decades. This lesson zooms in on a detail that matters for every account and loan you will compare: how often interest is added to the balance. The same stated rate can produce different results depending on the answer.',
  sections: [
    {h: 'Simple interest', blocks: [
      {p: 'With **simple interest**, interest is calculated only on the original principal. The formula is principal × rate × time. Simple interest is used for some short loans and for many examples, but most savings accounts and credit cards compound.'},
      {calc: {title: 'Worked example: three years of simple interest (fictional)', given: ['$2,000 earns 5% simple interest for 3 years.'], steps: ['Interest each year: 5% × 2,000 = $100.', 'Over 3 years: 100 × 3 = $300.'], result: 'The balance grows to $2,300, and every year’s interest is the same $100.'}}
    ]},
    {h: 'How often interest is added', blocks: [
      {p: 'With **compound interest**, interest that has been earned is added to the balance and then earns interest itself. The **compounding frequency** says how often that happens: yearly, quarterly, monthly or daily. At each step the bank applies the yearly rate divided by the number of periods. So 6% compounded monthly means 0.5% a month, applied 12 times.'},
      {calc: {title: 'Worked example: 6% on $1,000 for one year (fictional)', given: ['$1,000 at a stated rate of 6% a year.'], steps: ['Compounded yearly: 1,000 × 0.06 = $60.00.', 'Compounded monthly: 1,000 × (1 + 0.06 ÷ 12)¹² − 1,000 = 1,000 × 1.061678 − 1,000 = $61.68.', 'Compounded daily: 1,000 × (1 + 0.06 ÷ 365)³⁶⁵ − 1,000 = $61.83.'], result: 'Monthly compounding adds $1.68 over yearly; daily adds only 15 cents more. More frequent compounding helps, but by less and less.'}},
      {table: {head: ['Frequency', 'Times a year', 'Interest on $1,000 at 6%'], rows: [['Yearly', '1', '$60.00'], ['Quarterly', '4', '$61.36'], ['Monthly', '12', '$61.68'], ['Daily', '365', '$61.83']]}},
      {check: {q: 'Two savings accounts both state a 5% rate. One compounds monthly, the other yearly. Which earns more on the same deposit over a year?', o: ['The monthly one, because interest starts earning interest sooner.', 'The yearly one, because it pays all the interest at once.', 'They earn the same, because the stated rate is the same.', 'It depends on whether the deposit is above $250,000.'], wrong: ['Paying all at once means no interest earns interest during the year, so yearly compounding earns slightly less.', 'The stated rate is the same, but monthly compounding adds interest to the balance eleven more times.', 'The insurance limit has nothing to do with how interest compounds.'], why: 'With monthly compounding, each month’s interest is added to the balance and earns interest for the rest of the year.'}}
    ]},
    {h: 'The same effect works against borrowers', blocks: [
      {p: 'Compounding is not only for savers. A credit card balance that is not paid off has interest added to it, and that interest then accrues interest too. This is why an unpaid card balance can grow quickly, and why the next two lessons introduce APY and APR: standard ways to put rates with different compounding on the same footing.'},
      {think: {prompt: 'If daily compounding adds only a few cents more than monthly on $1,000, why does compounding frequency matter at all?', reveal: 'On larger balances, higher rates and longer periods, the differences grow. More importantly, it means two accounts with the same stated rate can pay different amounts, so you need a common measure, the APY, to compare them fairly.'}}
    ]}
  ],
  terms: [['Simple interest', 'Interest calculated only on the original principal.'], ['Compound interest', 'Interest calculated on the principal plus interest already added.'], ['Compounding frequency', 'How often interest is added to the balance, such as monthly or daily.'], ['Periodic rate', 'The yearly rate divided by the number of compounding periods.'], ['Stated rate', 'The yearly rate before the effect of compounding, sometimes called the nominal rate.']],
  recap: ['Simple interest is principal × rate × time.', 'Compounding adds earned interest to the balance so it earns more interest.', 'More frequent compounding earns a little more, with shrinking gains.', 'Compounding also makes unpaid debts grow faster.'],
  sources: [SRC.compound, SRC.calculator]
};

const lesson3 = {
  title: 'APY: Comparing Savings Accounts', level: 'Applied', minutes: 13,
  objectives: ['Define APY and explain what it includes.', 'Calculate APY from a stated rate and compounding frequency.', 'Compare savings offers correctly using APY.', 'Recognize promotional rates and conditions that change the real return.'],
  intro: 'When banks advertise savings accounts and CDs, the number in large print is usually the APY. Federal rules define exactly how it is calculated, so it lets you compare offers fairly even when the accounts compound differently. This lesson shows what APY captures, how to calculate it and what it leaves out.',
  sections: [
    {h: 'What APY measures', blocks: [
      {p: 'The **annual percentage yield (APY)** is defined in the Truth in Savings rules (Regulation DD) as a percentage rate reflecting the total amount of interest paid on an account, based on the interest rate and the frequency of compounding over a 365-day period. In plain terms, it is what a deposit would earn in a year, as a percentage, if the money stayed in and the rate stayed the same.'},
      {p: 'Because APY includes compounding, it is always at least as high as the stated rate, called the interest rate or nominal rate. Banks must disclose the APY for deposit accounts, which is why it is the right number for comparing savings offers.'},
      {calc: {title: 'Worked example: from stated rate to APY', given: ['A savings account pays a stated rate of 4.80%, compounded monthly.'], steps: ['Monthly rate: 4.80% ÷ 12 = 0.40%.', 'Growth over 12 months: 1.004¹² = 1.04907.', 'APY: 1.04907 − 1 = 4.91%.'], result: 'The account’s APY is 4.91%: the stated 4.80% plus the effect of monthly compounding.'}}
    ]},
    {h: 'Comparing offers', blocks: [
      {p: 'Always compare APY with APY. Comparing one bank’s stated rate with another’s APY mixes two different measures. Then check the conditions: some accounts pay a high APY only on balances up to a cap, only for an introductory period, or only if you meet requirements such as a number of debit card purchases. A monthly fee can wipe out the advantage of a higher APY on a small balance, as Unit 4 showed.'},
      {classify: {prompt: 'Is each statement a fair comparison?', labels: ['Fair', 'Not fair'], items: [['Bank A’s 4.50% APY versus Bank B’s 4.40% APY', 0, 'Both figures are APYs, which include compounding, so they can be compared directly.'], ['Bank A’s 4.50% APY versus Bank B’s 4.45% stated rate compounded daily', 1, 'One is an APY and the other a stated rate. Convert B to an APY first.'], ['A 5.00% APY for three months versus a 4.25% APY with no time limit, for money kept a year', 1, 'The promotional rate lasts only three months; after that the rate may fall, so a one-year comparison needs the later rate.']]}},
      {check: {q: 'Offer 1 is a 4.40% stated rate compounded daily. Offer 2 is a 4.45% APY. Which earns more over a year?', o: ['Offer 1, because 4.40% compounded daily is an APY of about 4.50%.', 'Offer 2, because 4.45% is higher than 4.40%.', 'They earn the same, because the two rates are so close.', 'It cannot be known without the bank’s name.'], wrong: ['That compares a stated rate with an APY. Converted, Offer 1’s APY is about 4.50%, which beats 4.45%.', 'Close rates can still differ. Converting Offer 1 to an APY shows it earns about 0.05 points more.', 'The bank’s name does not matter; converting both to APY settles the comparison.'], why: '(1 + 0.044 ÷ 365)³⁶⁵ − 1 ≈ 4.50%. Once both are APYs, 4.50% beats 4.45%.'}}
    ]},
    {h: 'What APY does not tell you', blocks: [
      {p: 'APY assumes the rate stays the same for a year. On most savings accounts the rate is **variable**: the bank can change it, often following the Federal Reserve’s policy rate. A CD’s rate is fixed for its term, but leaving early usually costs a penalty. APY also says nothing about safety; insurance does. And APY is before taxes and inflation: Unit 6 shows how inflation reduces what the interest can buy.'},
      {think: {prompt: 'An online bank advertises a 5.25% APY “for new customers.” What two questions should you ask before moving your emergency fund?', reveal: 'How long the rate lasts and what it falls to afterwards, and whether the bank is FDIC-insured and the balance within limits. Also check any conditions or fees that apply.'}}
    ]}
  ],
  terms: [['Annual percentage yield (APY)', 'The yearly return on a deposit including compounding, as defined by Truth in Savings rules.'], ['Nominal rate', 'The stated yearly rate before the effect of compounding.'], ['Regulation DD', 'The Truth in Savings rule that sets how deposit rates and APY are disclosed.'], ['Variable rate', 'A rate the bank can change over time.'], ['Promotional rate', 'A higher rate offered for a limited time or on limited balances.']],
  recap: ['APY includes compounding and is the standard way to compare deposit offers.', 'APY = (1 + rate ÷ n)ⁿ − 1 for a rate compounded n times a year.', 'Compare APY with APY, and check caps, time limits, conditions and fees.', 'APY assumes the rate stays the same and says nothing about safety, taxes or inflation.'],
  sources: [SRC.regDD, SRC.compound]
};

const quizzes = require('./unit05-quizzes');
const lessons = [lesson1, lesson2, lesson3, ...require('./unit05-lessons')(SRC)];
lessons.forEach((l, i) => { l.quiz = quizzes.lessons[i]; });
module.exports = {unit: 4, status: 'complete', title: 'Understanding Interest Rates', lessons, exam: quizzes.exam, sources: SRC};
