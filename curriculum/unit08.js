/* Unit 8: Understanding Debt and Credit (compact tier).
   Time-sensitive facts (checked 2026-12-10):
   - Free credit reports from each nationwide credit bureau are available weekly at AnnualCreditReport.com (FTC).
   - Most credit scores range from 300 to 850 (CFPB). Scoring formulas belong to private companies and change; this unit
     describes the main factors without stating weights.
   - Under the Fair Credit Reporting Act most negative information can be reported for seven years and bankruptcies for
     ten (FTC credit report guidance).
   Loan rates, balances and people in examples are fictional. Payments use the standard level-payment formula. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('creditScore', 'freeReports', 'aprRate', 'cardTerms', 'payday', 'regZ', 'compound', 'cfpbBudget');

const lessons = [
{
  title: 'What Debt Is and Why People Borrow', level: 'Foundational', minutes: 8,
  objectives: ['Define debt, creditor and borrower.', 'Give reasons people borrow.', 'Explain that borrowing moves spending from the future to now.'],
  intro: 'Most adults borrow at some point, for a car, school, a home or a credit card purchase. Debt is a tool: used well, it can open opportunities; used carelessly, it can eat a large share of future income. This unit shows how it works and what it really costs.',
  sections: [
    {h: 'Borrowing in plain terms', blocks: [
      {p: '**Debt** is money you owe. The **borrower** receives money now and agrees to repay it later, usually with interest. The **creditor** or lender provides the money. In effect, borrowing moves spending from the future to today: you enjoy the car now, and future paychecks cover it.'},
      {p: 'Debt comes in two broad forms. **Installment loans** (car loans, student loans, mortgages) lend a fixed amount repaid in regular payments over a set term. **Revolving credit** (credit cards, lines of credit) lets you borrow up to a limit, repay and borrow again, with a minimum payment each month.'},
      {table: {head: ['', 'Installment loan', 'Revolving credit'], rows: [['Amount', 'Fixed, borrowed once', 'Up to a limit, reusable'], ['Payments', 'Set amount over a set term', 'Minimum varies with the balance'], ['Examples', 'Car loan, mortgage, student loan', 'Credit card, line of credit']]}},
      chk('Which is an example of revolving credit?', 'A credit card with a $2,000 limit', ['A 5-year car loan', 'A 30-year mortgage', 'A 10-year student loan'], ['A car loan is a fixed amount repaid over a set term: installment debt.', 'A mortgage is installment debt with fixed payments over decades.', 'A student loan is repaid in set installments, not borrowed again.'], 'A credit card lets you borrow, repay and borrow again up to the limit, which makes it revolving.')
    ]},
    {h: 'Why people borrow', blocks: [
      {list: ['To buy something large that would take years to save for, such as a home.', 'To invest in skills or education that may raise future income.', 'To spread out a big cost, such as a car needed for work.', 'To cover emergencies when savings fall short.', 'For convenience, such as paying by card and clearing it each month.']},
      {p: 'Each reason carries a cost: interest and fees. The question is always whether what you gain is worth that cost and whether future income can comfortably cover the payments.'}
    ]}
  ],
  terms: [['Debt', 'Money owed to a lender.'], ['Installment loan', 'A fixed amount repaid in regular payments over a set term.'], ['Revolving credit', 'A credit line you can borrow from, repay and borrow again up to a limit.'], ['Creditor', 'The lender to whom money is owed.']],
  recap: ['Debt lets you spend future income now, at a cost.', 'Installment loans have fixed terms; revolving credit can be reused.', 'Borrowing makes sense only if the benefit outweighs the cost.'],
  sources: [SRC.aprRate, SRC.cardTerms],
  quiz: [
    q('F', 'concept', 'In a loan, who is the creditor?', 'The lender', ['The borrower', 'The credit bureau', 'The person co-signing'], 'The creditor provides the money and is owed repayment.'),
    q('F', 'concept', 'Which describes an installment loan?', 'A fixed amount repaid in set payments', ['A limit you can borrow from again and again', 'A gift that never needs to be repaid', 'A savings account that pays interest'], 'Installment loans lend a set sum repaid over a fixed term, like a car loan.'),
    q('F', 'concept', 'What does borrowing do to spending over time?', 'Moves future spending to today', ['Delays all spending until later', 'Removes the need to repay', 'Lowers the cost of every purchase'], 'You spend now and repay from future income, so future spending is reduced.'),
    q('A', 'scenario', 'Mia pays her card in full each month and never pays interest. Why might she use it?', 'Ease and a credit record', ['To borrow cheaply for years', 'To avoid ever paying for goods', 'Because cards pay her interest'], 'Paying in full avoids interest while giving convenience and a payment history.'),
    q('A', 'scenario', 'Dev takes a fixed $15,000 loan for 5 years. Which type is it?', 'Installment', ['Revolving', 'A line of credit', 'A savings product'], 'A set amount with set payments over a term is an installment loan.'),
    q('A', 'scenario', 'Which use of debt is most likely to raise future income?', 'Training for a better-paid job', ['A vacation on a credit card', 'A new phone to replace a working one', 'Designer clothes on store credit'], 'Borrowing for skills that raise earnings can pay for itself, though nothing is guaranteed.'),
    q('N', 'reasoning', 'Why is “Can I afford the monthly payment?” not the only question to ask before borrowing?', 'Total cost and benefit matter too', ['Monthly payments are always affordable', 'Lenders check everything for you', 'Interest is the same on every loan'], 'A low payment over a long term can hide a high total cost; the benefit must justify it.'),
    q('N', 'reasoning', 'Why does heavy debt reduce future choices?', 'It claims future income', ['Debt raises income automatically', 'Creditors choose how you spend', 'Debt can never be repaid early'], 'Money committed to payments cannot go to savings, goals or emergencies later.')
  ]
},
{
  title: 'The Real Cost of Borrowing', level: 'Foundational', minutes: 9,
  objectives: ['Explain interest, fees and APR as costs of borrowing.', 'Calculate a simple year of interest on a balance.', 'Tell lower-cost from higher-cost debt.'],
  intro: 'Every loan has a price. Interest is the main cost, but fees can add a lot, and the length of a loan changes the total. Knowing what you actually pay helps you compare offers and avoid expensive debt.',
  sections: [
    {h: 'Interest, fees and APR', blocks: [
      {p: 'The **interest rate** is the yearly price of borrowing the money. **Fees** may include origination fees, late fees and annual card fees. The **APR (annual percentage rate)** combines the interest rate with certain fees into one yearly figure, which is why the CFPB says APR is the better number for comparing loans. Unit 5 covered APR in depth.'},
      {calc: {title: 'Worked example: a year of card interest (fictional)', given: ['Lin carries a $1,500 credit card balance all year at 24% APR and pays no principal.'], steps: ['Interest: 1,500 × 0.24 = $360 for the year.', 'That is $30 a month just to keep the balance where it is.'], result: 'Carrying the balance costs $360 a year without reducing the debt.'}}
    ]},
    {h: 'Cheaper and costlier debt', blocks: [
      {table: {head: ['Type', 'Typical cost', 'Why'], rows: [['Secured loans (mortgage, car)', 'Lower', 'The lender can take the asset if unpaid'], ['Federal student loans', 'Often moderate, set by law', 'Government programs'], ['Credit cards', 'Higher', 'Unsecured, revolving'], ['Payday and similar loans', 'Very high', 'Short terms with large fees']]}},
      {p: '**Secured** debt is backed by collateral, such as the car for a car loan, so it is usually cheaper. **Unsecured** debt has no collateral, so lenders charge more for the risk. These are general patterns; actual rates depend on the lender and your credit.'},
      chk('Why is a car loan usually cheaper than a credit card balance?', 'It is secured by the car', ['Cars never lose value', 'Car loans have no interest', 'Card balances are insured'], ['Cars do lose value over time, which is not the reason.', 'Car loans charge interest, usually less than cards.', 'Card balances are not insured; that is not why cards cost more.'], 'Collateral lowers the lender’s risk, so secured loans usually carry lower rates.')
    ]}
  ],
  terms: [['APR', 'The yearly cost of a loan, including the interest rate and certain fees.'], ['Secured debt', 'Debt backed by collateral the lender can take if it is not repaid.'], ['Unsecured debt', 'Debt with no collateral, such as most credit cards.'], ['Origination fee', 'A fee charged for setting up a loan.']],
  recap: ['Interest and fees are the cost of borrowing.', 'APR is the best single figure for comparing loans.', 'Secured debt is usually cheaper than unsecured debt.'],
  sources: [SRC.aprRate, SRC.cardTerms],
  quiz: [
    q('F', 'concept', 'Which figure is best for comparing loans with different fees?', 'The APR', ['The interest rate only', 'The monthly payment', 'The loan amount'], 'APR folds certain fees into a yearly rate, so it compares loans more fairly.'),
    q('F', 'concept', 'What makes a loan secured?', 'It is backed by collateral', ['It has a fixed interest rate', 'It is approved by a bank manager', 'It is insured by the FDIC'], 'Secured loans are backed by an asset the lender can claim if unpaid.'),
    q('F', 'concept', 'Which is usually the most expensive way to borrow?', 'A payday loan', ['A mortgage', 'A car loan', 'A federal student loan'], 'Payday loans charge large fees over short terms, which equals a very high APR.'),
    c('A', 'A $2,000 balance stays unpaid for a year at 21% APR. How much interest is that?', 'interest', [2000, 21], 'usd', [21, 2420, 210], ok => `21% × 2,000 = 0.21 × 2,000 = ${ok} of interest in the year.`),
    c('A', 'A $5,000 loan has a 3% origination fee. How much is the fee?', 'share', [5000, 3], 'usd', [3, 500, 5150], ok => `3% × 5,000 = 0.03 × 5,000 = ${ok}, usually taken from the loan or added to it.`),
    q('A', 'scenario', 'Two loans have a 9% interest rate, but one adds a $300 fee. Which has the higher APR?', 'The loan with the fee', ['The loan without the fee', 'Both have the same APR', 'APR ignores fees entirely'], 'APR includes certain fees, so the loan with the fee shows a higher APR.'),
    q('N', 'reasoning', 'Why do lenders usually charge more for unsecured debt?', 'No asset backs the loan', ['Unsecured loans are always larger', 'The law requires higher rates', 'Unsecured borrowers earn more'], 'Without collateral the lender bears more risk of loss, so it charges more.'),
    q('N', 'data', 'A $1,500 balance at 24% costs $360 a year in interest. What happens if only the interest is paid each year?', 'The balance never shrinks', ['The debt is cleared in two years', 'The interest falls each year', 'The lender cancels the debt'], 'Paying only interest keeps the principal at $1,500, so the cost repeats every year.')
  ]
},
{
  title: 'How Loans Are Repaid: Amortization', level: 'Applied', minutes: 10,
  objectives: ['Explain how a level payment splits between interest and principal.', 'Calculate a monthly loan payment and total interest.', 'Show how the term changes total cost.'],
  intro: 'Car loans, student loans and mortgages usually have the same payment every month. Behind that steady number, the share going to interest shrinks and the share reducing the debt grows. This pattern is called amortization.',
  sections: [
    {h: 'Inside a payment', blocks: [
      {p: 'An **amortizing loan** is repaid with equal payments that cover the interest due that month plus part of the principal. Early on the balance is large, so more of each payment is interest. As the balance falls, interest shrinks and more goes to principal. An **amortization schedule** lists this split for every payment.'},
      {calc: {title: 'Worked example: first payment on a car loan (fictional)', given: ['$12,000 loan at 6% APR for 48 months. Monthly payment ≈ $281.82.'], steps: ['Monthly rate: 6% ÷ 12 = 0.5%.', 'Interest in month 1: 12,000 × 0.005 = $60.00.', 'Principal repaid: 281.82 − 60.00 = $221.82. New balance: $11,778.18.'], result: 'Each later month, interest is a little less and principal a little more.'}}
    ]},
    {h: 'Term changes total cost', blocks: [
      {p: 'A longer term lowers the monthly payment but usually raises total interest, because the balance stays higher for longer. Lenders may highlight the low monthly payment; compare total cost too.'},
      {table: {head: ['$12,000 at 6%', 'Monthly payment', 'Total interest'], rows: [['36 months', '$365.06', '$1,142.28'], ['48 months', '$281.82', '$1,527.38'], ['72 months', '$198.87', '$2,318.98']]}},
      chk('Stretching a loan from 48 to 72 months at the same rate usually does what?', 'Lowers the payment, raises total interest', ['Raises the payment and lowers interest', 'Lowers both payment and total interest', 'Changes nothing about the cost'], ['A longer term spreads principal out, so the payment falls, not rises.', 'Interest grows because the balance stays high for longer.', 'The term directly changes how much interest accrues.'], 'More months means smaller payments but more months of interest on the remaining balance.')
    ]}
  ],
  terms: [['Amortization', 'Repaying a loan with level payments that cover interest and principal.'], ['Amortization schedule', 'A table showing each payment’s interest and principal.'], ['Term', 'The length of a loan.']],
  recap: ['Level payments shift from mostly interest to mostly principal.', 'Longer terms lower payments but raise total interest.', 'Compare total cost, not just monthly payment.'],
  sources: [SRC.aprRate, SRC.compound],
  quiz: [
    q('F', 'concept', 'In an amortizing loan, what happens to the interest part of each payment over time?', 'It shrinks', ['It grows', 'It stays the same', 'It disappears after month 1'], 'As the balance falls, less interest is due each month.'),
    q('F', 'concept', 'What does an amortization schedule show?', 'Each payment’s two parts', ['Your credit score each month', 'The lender’s profit each year', 'How many loans you can take'], 'It lists how every payment splits and the balance after each one.'),
    c('A', 'What is the monthly payment on a $9,000 loan at 7% APR for 36 months?', 'payment', [9000, 7, 36], 'usd2', [250, 302.5, 262.5], ok => `Using the loan payment formula with a 7% ÷ 12 monthly rate over 36 months gives ${ok}. Dividing 9,000 by 36 ignores interest.`),
    c('A', 'How much total interest is paid on a $9,000 loan at 7% APR over 36 months?', 'loanInterest', [9000, 7, 36], 'usd2', [630, 1890, 1000.4], ok => `Payment × 36 − 9,000 ≈ ${ok}. Simple 7% × 9,000 × 3 overstates it because the balance falls.`),
    q('A', 'data', 'A loan’s balance is $6,000 at 12% APR. How much interest is due this month?', '$60', ['$720', '$600', '$6'], 'Monthly rate 12% ÷ 12 = 1%; 1% × 6,000 = $60.'),
    q('A', 'scenario', 'A dealer offers a lower payment by stretching a car loan to 84 months. What should Ana check?', 'The total interest over the loan', ['Only the monthly payment', 'The car’s color options', 'Whether the dealer is friendly'], 'A longer term lowers the payment but often adds a lot of interest.'),
    q('N', 'reasoning', 'Why does an extra payment early in a loan save more interest than one near the end?', 'It cuts the balance sooner', ['Lenders refund early interest', 'Late payments carry no interest', 'Early payments are tax-free'], 'Reducing principal early lowers the interest charged every month that follows.'),
    q('N', 'data', 'At 6%, total interest is $1,142 over 36 months and $2,319 over 72. What explains the gap?', 'The balance stays higher for longer', ['The rate doubled', 'Fees were added', 'The principal grew'], 'With the same rate, a longer term keeps more principal outstanding each month, so interest adds up.')
  ]
},
{
  title: 'Credit Cards: Balances, Minimums and Grace Periods', level: 'Applied', minutes: 9,
  objectives: ['Explain grace periods and when interest is charged.', 'Show why minimum payments keep debt alive.', 'Use a card in a way that avoids interest.'],
  intro: 'Credit cards are the most common form of revolving credit. They can be convenient and even free to use, or one of the most expensive debts there is. The difference comes down to how the balance is paid.',
  sections: [
    {h: 'Grace periods and statements', blocks: [
      {p: 'Each month a card issues a **statement** showing purchases, the balance, the minimum payment and the due date. Many cards offer a **grace period**: if you pay the full statement balance by the due date, no interest is charged on new purchases. Carry part of the balance, and interest is charged, often on new purchases too until you pay in full again. Grace periods are a card feature set by the issuer, so check the card agreement.'},
      {p: 'Rules under Regulation Z require statements to be delivered well before the due date and to show how long paying only the minimum would take to clear the balance.'}
    ]},
    {h: 'The minimum payment trap', blocks: [
      {p: 'The **minimum payment** is often a small percentage of the balance plus interest. Paying only the minimum keeps the account in good standing but can stretch repayment over years, with interest costing more than the original purchases.'},
      {calc: {title: 'Worked example: interest versus minimum (fictional)', given: ['Balance $3,000 at 24% APR. Minimum this month: $90.'], steps: ['Monthly interest ≈ 3,000 × 0.24 ÷ 12 = $60.', 'Principal repaid by the minimum: 90 − 60 = $30.', 'New balance ≈ $2,970.'], result: 'Two-thirds of the payment went to interest; the balance barely moved.'}},
      chk('Which habit avoids credit card interest on purchases (on a card with a grace period)?', 'Paying the full statement balance by the due date', ['Paying the minimum on time each month', 'Paying half the balance each month', 'Paying a week after the due date'], ['On-time minimums avoid late fees, but interest still builds on the rest.', 'Any unpaid part of the balance is charged interest.', 'Paying late can bring a late fee and interest.'], 'Clearing the full statement balance on time keeps the grace period and avoids interest.')
    ]}
  ],
  terms: [['Grace period', 'Time between the statement and due date when paying in full avoids interest.'], ['Statement balance', 'What you owed at the end of the billing cycle.'], ['Minimum payment', 'The smallest amount due to keep the account in good standing.']],
  recap: ['Pay the full statement balance to avoid interest where a grace period applies.', 'Minimum payments mostly cover interest at high APRs.', 'Statements must show how long minimum-only repayment takes.'],
  sources: [SRC.cardTerms, SRC.regZ],
  quiz: [
    q('F', 'concept', 'What does a grace period allow?', 'Interest-free if paid in full', ['Skipping one payment a year', 'Borrowing above the limit', 'A lower APR after missed payments'], 'Paying the statement balance in full by the due date avoids interest on purchases.'),
    q('F', 'concept', 'Who decides whether a card has a grace period?', 'The issuer, in the card agreement', ['The Federal Reserve for all cards', 'The cardholder each month', 'The store where you shop'], 'Grace periods are a feature the issuer sets; check the card agreement.'),
    q('F', 'concept', 'What must a card statement show about minimum payments?', 'The payoff time at the minimum', ['Your credit score for the month', 'The issuer’s profit on your account', 'Your neighbors’ balances'], 'Statements must disclose the time and cost of paying only the minimum.'),
    c('A', 'A $2,400 card balance has a 18% APR. About how much interest builds in one month?', 'cycleInterest', [2400, 18, 30.4166667], 'usd', [432, 360, 18], ok => `2,400 × 18% ÷ 365 × about 30 days ≈ ${ok}, roughly 1.5% of the balance a month.`),
    q('A', 'scenario', 'Jo pays the $40 minimum on a $2,000 balance with $30 interest. How much did the balance drop?', '$10', ['$40', '$30', '$70'], 'Only 40 − 30 = $10 went to principal; the rest was interest.'),
    q('A', 'scenario', 'Kim pays her full statement balance on time every month. What interest does she pay on purchases?', 'None, if the card has a grace period', ['The full APR every month', 'Half the APR', 'Interest only on large purchases'], 'Paying in full each cycle keeps the grace period, so purchases incur no interest.'),
    q('N', 'reasoning', 'Why can minimum payments make a small purchase very expensive?', 'Interest piles up on the slow balance', ['Minimums double the price automatically', 'Cards charge a fee on every minimum', 'Minimum payments are not applied to debt'], 'Most of a minimum covers interest, so principal falls slowly and interest accrues for years.'),
    q('N', 'reasoning', 'A card offers points worth 2% back, and its APR is 22%. When do the rewards come out ahead?', 'Only if the balance is paid in full', ['Always, because rewards beat interest', 'Only when paying the minimum', 'Never, rewards are not real money'], 'A 2% reward is wiped out quickly by 22% interest on a carried balance.')
  ]
},
{
  title: 'Credit Reports', level: 'Applied', minutes: 8,
  objectives: ['Describe what a credit report contains.', 'Explain how to get free reports.', 'Spot and dispute errors.'],
  intro: 'Lenders, landlords and some employers look at your credit report to judge how you handle debt. It is a record you can and should check, because errors happen and can cost you money.',
  sections: [
    {h: 'What is in a report', blocks: [
      {p: 'A **credit report** is a record of your credit history kept by a **credit bureau** (also called a consumer reporting company). The three nationwide bureaus are Equifax, Experian and TransUnion. A report lists accounts, balances, credit limits, payment history, recent applications (inquiries) and some public records such as bankruptcies.'},
      {p: 'Reports do not include your income, savings or a credit score. Under the Fair Credit Reporting Act, most negative information can be reported for seven years and bankruptcies for up to ten.'},
      {table: {head: ['Usually in a credit report', 'Not in a credit report'], rows: [['Accounts, balances and limits', 'Income or salary'], ['Payment history, including late payments', 'Savings and investments'], ['Recent credit inquiries', 'A credit score'], ['Collections and bankruptcies', 'Race or religion']]}}
    ]},
    {h: 'Checking and fixing', blocks: [
      {p: 'The FTC explains that you can get free credit reports from each of the three bureaus every week at **AnnualCreditReport.com**, the only site authorized for these free reports. Beware look-alike sites that try to sell monitoring services.'},
      {list: ['Check that every account is yours; an unknown account may signal identity theft.', 'Check balances and payment statuses are correct.', 'If something is wrong, file a dispute with the bureau and with the company that supplied the information.', 'Keep copies of what you send.']},
      chk('Where does the FTC say to get free credit reports?', 'AnnualCreditReport.com', ['Any site advertising free scores', 'Your bank’s marketing emails', 'A social media advertisement'], ['Many look-alike sites sell services and are not the official source.', 'Marketing emails can be phishing attempts.', 'Ads may lead to paid services or scams.'], 'AnnualCreditReport.com is the only site authorized to provide the free reports.')
    ]}
  ],
  terms: [['Credit report', 'A record of your credit accounts and payment history.'], ['Credit bureau', 'A company that collects and reports credit information.'], ['Dispute', 'A formal request to correct wrong information on a report.']],
  recap: ['Reports list accounts, balances, payments and inquiries.', 'Free weekly reports come from AnnualCreditReport.com.', 'Dispute errors with the bureau and the information provider.'],
  sources: [SRC.freeReports, SRC.creditScore],
  quiz: [
    q('F', 'concept', 'Which of these is not usually on a credit report?', 'Your income', ['Your payment history', 'Your credit card balances', 'Recent credit applications'], 'Reports cover credit accounts and payments, not income or savings.'),
    q('F', 'concept', 'Which site does the FTC name for free credit reports?', 'AnnualCreditReport.com', ['FreeCreditScoreNow.biz', 'CreditBoost.example', 'Any site with “free” in its name'], 'The FTC says AnnualCreditReport.com is the only authorized site for the free reports.'),
    q('F', 'concept', 'How long can most negative information stay on a report?', 'Seven years', ['Six months', 'One year', 'Forever'], 'Under the Fair Credit Reporting Act, most negative items can be reported for seven years.'),
    q('A', 'scenario', 'Ali sees a store card he never opened on his report. What should he suspect first?', 'Identity theft or an error', ['A gift from the store', 'A normal bureau practice', 'His score went up'], 'An unknown account may mean someone used his identity or the bureau made a mistake.'),
    q('A', 'scenario', 'A paid-off loan shows as unpaid. What should Rina do?', 'File a dispute', ['Wait for it to fix itself', 'Close all her accounts', 'Take a new loan to offset it'], 'Disputing with both the bureau and the company that reported it is the way to correct errors.'),
    q('A', 'scenario', 'A website offers “free reports” but asks for a card number for monitoring. What is the risk?', 'It may sign her up for paid services', ['It is the official free site', 'It will raise her score', 'Card numbers are needed for all reports'], 'The official site does not require a paid subscription; look-alikes often do.'),
    q('N', 'reasoning', 'Why check reports from all three bureaus, not just one?', 'Their data can differ', ['Only one bureau is ever correct', 'Lenders use none of them', 'All three always match exactly'], 'Lenders report to different bureaus, so an error may appear on only one.'),
    q('N', 'reasoning', 'Why can an error on a credit report cost money?', 'It can raise rates or cause denials', ['It increases your income tax', 'It closes your bank account', 'It changes your APY on savings'], 'Lenders price loans on credit history; wrong negative items can mean higher rates or rejection.')
  ]
},
{
  title: 'Credit Scores and What Moves Them', level: 'Applied', minutes: 9,
  objectives: ['Explain what a credit score predicts.', 'Name the main factors that affect scores.', 'Describe credit utilization and how to lower it.'],
  intro: 'A credit score boils your credit report down to a number that predicts how likely you are to repay on time. It affects loan approvals and interest rates, so knowing what moves it is valuable.',
  sections: [
    {h: 'What a score is', blocks: [
      {p: 'The CFPB describes a **credit score** as a prediction of your credit behavior, such as how likely you are to pay a loan back on time, based on information in your credit reports. Most scores range from 300 to 850, and higher is better. There are many scoring models, so your score can differ by model and by bureau.'},
      {p: 'Scores generally reflect: whether you pay on time (payment history), how much of your available credit you use, how long you have had credit, how often you apply for new credit, and the mix of credit types. Payment history and amounts owed are widely described as the most important.'}
    ]},
    {h: 'Credit utilization', blocks: [
      {p: '**Credit utilization** is revolving balances divided by credit limits. Using a smaller share of your limits usually helps scores. Many experts suggest keeping it below about 30%, and lower is generally better; this is a rule of thumb, not a scoring rule.'},
      {calc: {title: 'Worked example: utilization (fictional)', given: ['Two cards: limits $2,000 and $3,000; balances $900 and $600.'], steps: ['Total balances: 900 + 600 = $1,500.', 'Total limits: 2,000 + 3,000 = $5,000.', 'Utilization: 1,500 ÷ 5,000 = 30%.'], result: 'Paying $500 off would bring it to 20%.'}},
      chk('Which action most directly helps a score over time?', 'Paying every bill on time', ['Opening several new cards at once', 'Checking your own report', 'Earning a higher salary'], ['Many new applications in a short time can lower scores slightly.', 'Checking your own report does not affect your score.', 'Income is not part of a credit report or score.'], 'Payment history is one of the most important factors in credit scores.')
    ]}
  ],
  terms: [['Credit score', 'A number predicting how likely you are to repay on time.'], ['Credit utilization', 'Revolving balances as a share of credit limits.'], ['Hard inquiry', 'A lender’s check of your credit when you apply, which can lower scores slightly.']],
  recap: ['Scores predict repayment and affect loan rates.', 'On-time payments and low balances matter most.', 'Keep utilization low; checking your own report does not hurt.'],
  sources: [SRC.creditScore, SRC.freeReports],
  quiz: [
    q('F', 'concept', 'What does a credit score predict?', 'How likely you are to repay on time', ['How much money you earn', 'How much you have saved', 'Which bank you use'], 'The CFPB describes scores as predictions of repayment behavior.'),
    q('F', 'concept', 'What range do most credit scores fall in?', '300 to 850', ['0 to 100', '1 to 10', '500 to 5,000'], 'The CFPB notes most credit scores range from 300 to 850.'),
    q('F', 'concept', 'Does checking your own credit report lower your score?', 'No', ['Yes, by 50 points', 'Yes, every time', 'Only on weekends'], 'Checking your own report is not a credit application and does not affect scores.'),
    c('A', 'Balances total $1,200 on limits of $4,000. What is the utilization?', 'pctOf', [1200, 4000], 'pct1', [12, 3.3, 70], ok => `1,200 ÷ 4,000 = ${ok} of available credit is in use.`),
    c('A', 'Limits total $6,000. What balance gives 15% utilization?', 'share', [6000, 15], 'usd', [150, 1500, 600], ok => `Utilization is balances ÷ limits, so 15% × 6,000 = ${ok} in balances.`),
    q('A', 'scenario', 'Nina has a 90% utilization rate and wants a better score. Which step helps most quickly?', 'Paying balances down', ['Closing her oldest card', 'Applying for three new cards', 'Paying a day late each month'], 'Lower balances cut utilization, which is a major scoring factor.'),
    q('N', 'reasoning', 'Why can a higher score save money?', 'Lower risk earns lower rates', ['Scores pay interest directly', 'High scores remove taxes', 'Banks pay you for high scores'], 'Better scores signal lower risk, which usually earns lower interest rates and better terms.'),
    q('N', 'reasoning', 'Why might closing an old, unused card raise utilization?', 'Total available credit falls', ['It adds a new balance', 'It counts as a missed payment', 'It doubles other balances'], 'With less total credit available, the same balances become a larger share.')
  ]
},
{
  title: 'Comparing Loan Offers', level: 'Applied', minutes: 9,
  objectives: ['Compare loans by APR, term and total cost.', 'Spot features such as prepayment penalties and variable rates.', 'Choose a loan that fits a budget and goal.'],
  intro: 'Two loans for the same amount can differ by thousands of dollars. Comparing them on the right measures, not just the monthly payment, is one of the simplest ways to save money.',
  sections: [
    {h: 'What to compare', blocks: [
      {list: ['**APR**: the yearly cost including certain fees.', '**Term**: length of the loan; longer usually means more interest.', '**Total cost**: all payments minus the amount borrowed.', '**Fixed or variable rate**: variable rates can rise.', '**Fees and penalties**: origination fees, late fees, prepayment penalties.']},
      {p: 'A **prepayment penalty** is a fee for paying off a loan early. Avoiding it keeps the option to save interest later. A **variable rate** can change with a benchmark, so payments may rise; a **fixed rate** stays the same.'}
    ]},
    {h: 'A side-by-side comparison', blocks: [
      {table: {head: ['$10,000 offer', 'APR', 'Term', 'Payment', 'Total interest'], rows: [['Offer A', '6%', '36 months', '$304.22', '$951.90'], ['Offer B', '6%', '60 months', '$193.33', '$1,599.68'], ['Offer C', '9%', '36 months', '$318.00', '$1,447.90']]}},
      {p: 'Offer B has the lowest payment but more interest than A. Offer C has the same term as A but a higher APR, so it costs more. If A’s payment fits the budget, it is the cheapest overall.'},
      chk('Which offer above is cheapest in total, if its payment fits the budget?', 'Offer A', ['Offer B', 'Offer C', 'They all cost the same'], ['B has a lower payment but about $648 more interest.', 'C has a higher APR, adding about $496 of interest.', 'Total interest differs clearly between the offers.'], 'Offer A has the lowest APR and the shortest term, so it charges the least interest.')
    ]}
  ],
  terms: [['Prepayment penalty', 'A fee for paying a loan off early.'], ['Variable rate', 'An interest rate that can change over the loan.'], ['Fixed rate', 'An interest rate that stays the same for the loan.']],
  recap: ['Compare APR, term and total cost together.', 'Watch for variable rates and prepayment penalties.', 'The lowest payment is often not the cheapest loan.'],
  sources: [SRC.aprRate, SRC.cfpbBudget],
  quiz: [
    q('F', 'concept', 'What is a prepayment penalty?', 'A fee for paying off early', ['A fee for paying late', 'A discount for paying early', 'A bonus for on-time payments'], 'Some loans charge a fee if you repay before the end of the term.'),
    q('F', 'concept', 'What can happen to payments on a variable-rate loan?', 'They can rise', ['They can never change', 'They always fall', 'They stop after a year'], 'A variable rate follows a benchmark, so payments can increase.'),
    c('A', 'What is the monthly payment on $8,000 at 5% APR for 48 months?', 'payment', [8000, 5, 48], 'usd2', [166.67, 200, 175], ok => `With a monthly rate of 5% ÷ 12 over 48 months the payment is about ${ok}.`),
    c('A', 'What is the total interest on $8,000 at 5% APR over 48 months?', 'loanInterest', [8000, 5, 48], 'usd2', [1600, 400, 1200], ok => `Payment × 48 − 8,000 ≈ ${ok}. A flat 5% × 4 years overstates it.`),
    q('A', 'scenario', 'Two loans have the same APR; one is 36 months, one 60. What is true?', 'The 60-month loan costs more interest', ['The 36-month loan costs more interest', 'Both cost exactly the same', 'The 60-month loan has a higher payment'], 'Same rate, longer term: lower payment but more total interest.'),
    q('A', 'scenario', 'Eli might get a bonus next year and repay early. Which feature matters most?', 'No prepayment penalty', ['The lowest possible payment', 'A variable rate', 'A longer term'], 'Without a penalty he can repay early and save interest.'),
    q('N', 'reasoning', 'Why can a fixed rate be worth a slightly higher starting APR?', 'Payments cannot rise later', ['Fixed loans have no interest', 'Fixed rates always fall', 'Lenders refund the difference'], 'Certainty protects the budget if market rates climb.'),
    q('N', 'reasoning', 'Why should total cost be compared alongside the monthly payment?', 'A low payment can hide high total interest', ['Monthly payments include all costs', 'Total cost never changes', 'Lenders require it'], 'Stretching the term lowers payments but adds interest, so both numbers matter.')
  ]
},
{
  title: 'Paying Off Debt: Avalanche and Snowball', level: 'Analytical', minutes: 9,
  objectives: ['Explain the avalanche and snowball methods.', 'Compare their interest costs and motivation.', 'Build a simple payoff order.'],
  intro: 'With several debts, where should extra money go? Two popular methods answer differently. One saves the most interest; the other builds momentum. Knowing both helps you choose a plan you will stick with.',
  sections: [
    {h: 'Two methods', blocks: [
      {p: 'With both methods you pay the minimum on every debt and put any extra money toward one target. When that debt is gone, its payment rolls into the next target.'},
      {list: ['**Avalanche**: target the debt with the highest interest rate first. This usually saves the most interest.', '**Snowball**: target the smallest balance first. Quick wins can keep you motivated, but it may cost more interest.']},
      {table: {head: ['Debt', 'Balance', 'APR', 'Avalanche order', 'Snowball order'], rows: [['Card A', '$4,000', '24%', '1st', '3rd'], ['Store card', '$600', '18%', '2nd', '1st'], ['Car loan', '$2,500', '7%', '3rd', '2nd']]}}
    ]},
    {h: 'Choosing', blocks: [
      {p: 'Mathematically the avalanche wins, because each extra dollar stops the most expensive interest. But a plan only works if you follow it. If clearing a small balance quickly keeps you going, the snowball may lead to better results for you. Either beats paying only minimums, which can stretch repayment over many years.'},
      chk('Using the avalanche method on the table above, which debt gets extra money first?', 'Card A at 24%', ['The store card with $600', 'The car loan at 7%', 'All debts equally'], ['The $600 card is first in the snowball, which targets the smallest balance.', 'The car loan has the lowest rate, so it comes last in the avalanche.', 'Both methods focus extra money on one debt at a time.'], 'The avalanche targets the highest rate first to cut the most interest.')
    ]}
  ],
  terms: [['Avalanche method', 'Paying extra on the highest-rate debt first.'], ['Snowball method', 'Paying extra on the smallest balance first.'], ['Roll over', 'Adding a paid-off debt’s payment to the next target.']],
  recap: ['Pay minimums on all, extra on one target.', 'Avalanche saves the most interest; snowball builds motivation.', 'The best method is the one you will follow.'],
  sources: [SRC.cfpbBudget, SRC.cardTerms],
  quiz: [
    q('F', 'concept', 'Which debt does the avalanche method target first?', 'The highest interest rate', ['The smallest balance', 'The newest loan', 'The largest balance'], 'Avalanche stops the most expensive interest first.'),
    q('F', 'concept', 'Which debt does the snowball method target first?', 'The smallest balance', ['The highest interest rate', 'The oldest loan', 'The mortgage'], 'Snowball clears small balances first for quick wins.'),
    q('F', 'concept', 'In both methods, what happens to the other debts?', 'They still get minimum payments', ['They are ignored', 'They are closed', 'They get extra payments too'], 'Minimums continue on every debt to avoid late fees and damage to credit.'),
    q('A', 'data', 'Debts: $900 at 12%, $3,000 at 22%, $400 at 15%. Which does the avalanche target first?', 'The $3,000 at 22%', ['The $400 at 15%', 'The $900 at 12%', 'Split evenly'], 'The highest rate, 22%, is first in the avalanche.'),
    q('A', 'data', 'Same debts. Which does the snowball target first?', 'The $400 at 15%', ['The $3,000 at 22%', 'The $900 at 12%', 'Split evenly'], 'The smallest balance, $400, is first in the snowball.'),
    q('A', 'scenario', 'Lia pays off a $300 card. Its $50 payment is now free. What should she do with it?', 'Add it to the next target debt', ['Spend it on extras', 'Stop paying other debts', 'Open a new card'], 'Rolling the payment forward speeds up the next payoff.'),
    q('N', 'reasoning', 'Why does the avalanche usually cost less interest than the snowball?', 'It targets the highest rate', ['It pays smaller balances first', 'It skips minimum payments', 'Lenders give avalanche discounts'], 'Reducing the highest-rate balance first cuts the most interest per dollar.'),
    q('N', 'reasoning', 'When might the snowball be the better choice for a person?', 'When quick wins keep them on track', ['When rates are all different', 'When they want to pay more interest', 'Never, it is always worse'], 'Motivation matters: a plan followed beats a cheaper plan abandoned.')
  ]
},
{
  title: 'Debt Traps and Predatory Lending', level: 'Analytical', minutes: 9,
  objectives: ['Recognize high-cost loans such as payday loans.', 'Explain how short-term fees become very high APRs.', 'Spot warning signs of predatory lending and safer alternatives.'],
  intro: 'Some loans are designed so borrowers struggle to escape. Very high fees, short terms and repeat borrowing can turn a small loan into a long, expensive cycle. Recognizing these traps protects your money.',
  sections: [
    {h: 'High-cost short-term loans', blocks: [
      {p: 'A **payday loan** is a short-term, high-cost loan, often due on your next payday. The CFPB gives an example: a two-week loan with a $15 fee per $100 borrowed equals an APR of almost 400%. Many borrowers cannot repay in two weeks and **roll over** the loan, paying new fees each time.'},
      {calc: {title: 'Worked example: fee to APR (fictional)', given: ['$300 borrowed for 14 days with a $45 fee.'], steps: ['Fee rate: 45 ÷ 300 = 15% for 14 days.', 'Yearly: 15% × 365 ÷ 14 ≈ 391%.'], result: 'A “small” $45 fee is about a 391% APR.'}},
      {p: '**Buy now, pay later** plans split purchases into installments. Some charge no interest if paid on time, but late fees, stacking several plans and missed payments can cause trouble.'}
    ]},
    {h: 'Warning signs and alternatives', blocks: [
      {list: ['Pressure to sign fast, or blank spaces in documents.', 'Fees or APR not clearly disclosed.', 'Loans that require access to your bank account or car title.', 'Offers that target people with poor credit with “guaranteed approval.”']},
      {p: 'Safer options can include a credit union small-dollar loan, a payment plan with the biller, help from a nonprofit credit counselor, or an emergency fund built in advance (Unit 3).'},
      chk('Which is a warning sign of a predatory loan?', 'Guaranteed approval with unclear fees', ['A clearly stated APR and term', 'A credit union payment plan', 'Time to read the contract'], ['Clear APR and terms are signs of a transparent loan.', 'Credit union small loans are a common safer alternative.', 'Being allowed to read and think is a good sign, not a warning.'], 'Promising approval while hiding costs is a classic predatory pattern.')
    ]}
  ],
  terms: [['Payday loan', 'A short-term, high-cost loan usually due on the next payday.'], ['Rollover', 'Extending a short-term loan by paying a new fee.'], ['Predatory lending', 'Lending practices that exploit borrowers with unfair or hidden terms.']],
  recap: ['Small short-term fees can equal APRs in the hundreds.', 'Rollovers can trap borrowers in repeated fees.', 'Credit union loans, payment plans and counseling are safer options.'],
  sources: [SRC.payday, SRC.aprRate],
  quiz: [
    q('F', 'concept', 'What is a payday loan?', 'A short, high-cost loan due soon', ['A long-term mortgage', 'A low-cost student loan', 'A savings account bonus'], 'Payday loans are short-term and carry high fees.'),
    q('F', 'concept', 'In the CFPB example, a $15 fee per $100 for two weeks is about what APR?', 'Almost 400%', ['15%', '30%', '100%'], 'Spreading the two-week fee over a year gives an APR of almost 400%.'),
    q('F', 'concept', 'What does rolling over a payday loan mean?', 'Paying a new fee to extend it', ['Paying it off early for a discount', 'Moving it to a savings account', 'Turning it into a mortgage'], 'Each rollover adds another fee while the original debt remains.'),
    c('A', 'A $200 loan for 14 days has a $30 fee. What is the APR equivalent?', 'feeApr', [30, 200, 14], 'pct1', [15, 30, 210], ok => `30 ÷ 200 = 15% for 14 days; × 365 ÷ 14 ≈ ${ok} a year.`),
    q('A', 'scenario', 'Tom rolls over a $400 payday loan three times at $60 each. What has he paid in fees?', '$180, and still owes $400', ['$60 and owes nothing', '$400 in total', '$0, rollovers are free'], 'Three rollovers × $60 = $180 in fees, while the $400 principal remains.'),
    q('A', 'scenario', 'Ivy needs $300 for a car repair. Which is likely safest?', 'A credit union small-dollar loan', ['A title loan on her car', 'A payday loan', 'Three buy-now-pay-later plans'], 'Credit union small loans usually have far lower costs and clearer terms.'),
    q('N', 'reasoning', 'Why do rollovers make payday loans especially risky?', 'Fees repeat without reducing the debt', ['They lower the APR', 'They cancel the loan', 'They improve credit scores'], 'Each extension adds a fee while the principal stays, so costs pile up.'),
    q('N', 'reasoning', 'Why can several buy-now-pay-later plans at once be risky?', 'Payments stack up and are easy to miss', ['They always charge 400% APR', 'They are illegal to use', 'They lower prices too much'], 'Multiple installment schedules can overwhelm a budget and trigger late fees.')
  ]
},
{
  title: 'Using Credit Wisely', level: 'Analytical', minutes: 9,
  objectives: ['Set personal rules for borrowing.', 'Calculate a debt-to-income ratio.', 'Combine the unit’s ideas into a credit plan.'],
  intro: 'Credit is neither good nor bad on its own. Used with clear rules, it helps you buy a home, handle emergencies and build a record. This lesson pulls the unit together into a practical approach.',
  sections: [
    {h: 'Debt-to-income', blocks: [
      {p: 'Lenders often look at **debt-to-income (DTI)**: monthly debt payments divided by gross monthly income. A lower DTI means more room in your budget. It is also a useful personal check before taking on new debt.'},
      {calc: {title: 'Worked example: DTI (fictional)', given: ['Gross monthly income $4,000. Payments: car $350, student loan $250, card minimum $100.'], steps: ['Total payments: 350 + 250 + 100 = $700.', 'DTI: 700 ÷ 4,000 = 17.5%.'], result: 'A new $300 payment would raise DTI to 1,000 ÷ 4,000 = 25%.'}}
    ]},
    {h: 'Personal credit rules', blocks: [
      {list: ['Borrow for things that last or raise income, not for everyday wants.', 'Pay card statements in full; treat the card like a debit card.', 'Compare APR and total cost before any loan.', 'Keep utilization low and pay every bill on time.', 'Check your credit reports regularly.', 'Keep an emergency fund so surprises do not become debt.']},
      {p: 'These rules are guidelines, not laws. The aim is to use credit on purpose, so that payments never crowd out your savings and goals.'},
      chk('Which rule best prevents a surprise bill from turning into debt?', 'Keeping an emergency fund', ['Getting a higher card limit', 'Paying only minimums', 'Opening a store card'], ['A higher limit makes borrowing easier, not less likely.', 'Minimums keep balances and interest high.', 'A store card is another way to borrow, not a cushion.'], 'Savings set aside for emergencies cover surprises without borrowing.')
    ]}
  ],
  terms: [['Debt-to-income ratio (DTI)', 'Monthly debt payments as a share of gross monthly income.'], ['Gross income', 'Income before taxes and deductions.'], ['Credit plan', 'Personal rules for when and how to borrow.']],
  recap: ['DTI shows how much income goes to debt.', 'Clear personal rules keep credit a tool, not a trap.', 'An emergency fund prevents many debt problems.'],
  sources: [SRC.creditScore, SRC.cfpbBudget],
  quiz: [
    q('F', 'concept', 'How is debt-to-income calculated?', 'Debt payments ÷ income', ['Total savings ÷ total debt', 'Credit limit ÷ balance', 'Rent ÷ take-home pay'], 'DTI divides monthly debt payments by income before taxes.'),
    q('F', 'concept', 'What does a lower DTI generally mean?', 'More room in the budget', ['A worse credit score', 'Higher loan rates', 'Less income'], 'Less of each paycheck is committed to debt, leaving more flexibility.'),
    c('A', 'Monthly debt payments are $900 and gross income is $5,000. What is the DTI?', 'pctOf', [900, 5000], 'pct1', [9, 55.6, 1.8], ok => `900 ÷ 5,000 = ${ok} of gross income goes to debt.`),
    c('A', 'Income is $3,600 a month and debts are $540. What is the DTI?', 'pctOf', [540, 3600], 'pct1', [5.4, 66.7, 1.5], ok => `540 ÷ 3,600 = ${ok}, the share of income committed to debt.`),
    q('A', 'scenario', 'Ben wants to finance a $1,200 TV at 20% APR. Which rule from the lesson applies?', 'Avoid borrowing for everyday wants', ['Borrow for anything with a payment plan', 'Pay only the minimum', 'Open a new card for the TV'], 'A TV is a want that does not raise income; saving first avoids interest.'),
    q('A', 'scenario', 'Sara uses her card for groceries and pays the full balance monthly. What is she doing?', 'Using credit without paying interest', ['Building high-cost debt', 'Raising her utilization to 100%', 'Missing the grace period'], 'Paying in full uses the card for convenience while avoiding interest.'),
    q('N', 'reasoning', 'Why might a lender hesitate when a borrower’s DTI is high?', 'Payments eat much of income', ['High DTI means high savings', 'DTI does not matter to lenders', 'High DTI raises credit scores'], 'A large share of income going to debt leaves little room for new payments or surprises.'),
    q('N', 'reasoning', 'Which combination best reflects wise credit use?', 'Low balances, on-time pay, a cushion', ['Many cards, minimum payments, no savings', 'Long loans for every purchase', 'Payday loans for emergencies'], 'Low utilization, a strong payment history and savings keep credit useful and cheap.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is revolving credit?', 'A line of credit you can reuse', ['A fixed-term car loan', 'A home mortgage', 'A personal installment loan'], 'Revolving credit can be borrowed, repaid and borrowed again up to a limit.'),
  x(1, 'N', 'reasoning', 'When is borrowing most likely to be worthwhile?', 'When the benefit outweighs the full cost', ['Whenever a lender approves you', 'When payments are low', 'When you want something now'], 'Debt makes sense only if what you gain is worth the interest and fees.'),
  x(2, 'F', 'concept', 'What does APR include beyond the interest rate?', 'Certain fees', ['Your income', 'Your credit score', 'The item’s price'], 'APR folds certain fees into the yearly cost of the loan.'),
  xc(2, 'A', 'A $3,500 balance is carried for a year at 19% APR with no principal paid. How much interest is that?', 'interest', [3500, 19], 'usd', [19, 4165, 350], ok => `19% × 3,500 = 0.19 × 3,500 = ${ok} of interest for the year.`),
  xc(3, 'A', 'What is the monthly payment on $15,000 at 6% APR for 60 months?', 'payment', [15000, 6, 60], 'usd2', [250, 325, 315], ok => `Using a 0.5% monthly rate over 60 months, the payment is about ${ok}.`),
  x(3, 'N', 'reasoning', 'Why does most of an early mortgage payment go to interest?', 'The balance is largest at the start', ['Lenders front-load fees by law', 'Principal cannot be paid early', 'Interest rates fall each year'], 'Interest is charged on the balance, which is highest early in the loan.'),
  x(4, 'F', 'concept', 'What is the statement balance?', 'The cycle-end balance', ['Your credit limit', 'Your minimum payment', 'Your available credit'], 'The statement balance is the total owed when the billing cycle closed.'),
  x(4, 'A', 'scenario', 'Paying only the $35 minimum on a $1,800 card balance at 22% APR will most likely do what?', 'Take years and cost a lot of interest', ['Clear the debt in a month', 'Avoid all interest', 'Lower the APR'], 'Most of the minimum covers interest, so the balance falls slowly.'),
  x(5, 'F', 'concept', 'Which company is a nationwide credit bureau?', 'Experian', ['The Federal Reserve', 'The FDIC', 'The SEC'], 'Equifax, Experian and TransUnion are the three nationwide bureaus.'),
  x(5, 'A', 'scenario', 'An account on Leo’s report shows a late payment he made on time. What should he do?', 'File a dispute with documents', ['Ignore it', 'Close the account', 'Pay it again'], 'Disputing with the bureau and the lender, with proof, is the way to fix errors.'),
  xc(6, 'A', 'Card balances are $750 and $450; limits are $2,500 and $1,500. What is utilization?', 'pctOf', [1200, 4000], 'pct1', [12, 50, 25], ok => `(750 + 450) ÷ (2,500 + 1,500) = 1,200 ÷ 4,000 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why do on-time payments matter so much for scores?', 'Past payments predict future repayment', ['They raise your income', 'They lower your balance to zero', 'They remove inquiries'], 'Scores predict repayment, and payment history is a strong signal.'),
  x(7, 'F', 'concept', 'Which loan feature can raise payments later?', 'A variable rate', ['A fixed rate', 'A short term', 'No prepayment penalty'], 'Variable rates follow a benchmark and can increase.'),
  x(7, 'A', 'scenario', 'Offer X: 7% for 36 months. Offer Y: 7% for 72 months. Which has less total interest?', 'Offer X', ['Offer Y', 'They are equal', 'It cannot be known'], 'At the same rate, the shorter term accrues less interest.'),
  x(8, 'A', 'data', 'Debts: $2,000 at 9%, $500 at 26%, $1,200 at 17%. Which is first in the avalanche?', '$500 at 26%', ['$2,000 at 9%', '$1,200 at 17%', 'All at once'], 'The avalanche targets the highest rate, 26%, first.'),
  x(8, 'N', 'reasoning', 'Why roll a paid-off debt’s payment into the next one?', 'It speeds up each later payoff', ['It lowers credit limits', 'It is required by lenders', 'It avoids minimum payments'], 'The freed payment adds to the next target, building momentum.'),
  xc(9, 'A', 'A $500 loan for 14 days costs a $75 fee. What is the APR equivalent?', 'feeApr', [75, 500, 14], 'pct1', [15, 75, 300], ok => `75 ÷ 500 = 15% for 14 days; × 365 ÷ 14 ≈ ${ok} a year.`),
  x(9, 'F', 'concept', 'Which is a common sign of predatory lending?', 'Pressure to sign quickly', ['A clear APR disclosure', 'Time to compare offers', 'A written contract'], 'Rushing borrowers is a typical warning sign.'),
  xc(10, 'A', 'Gross income is $6,000 a month and debt payments are $1,500. What is the DTI?', 'pctOf', [1500, 6000], 'pct1', [15, 40, 4], ok => `1,500 ÷ 6,000 = ${ok} of gross income goes to debt.`),
  x(0, 'N', 'reasoning', 'Which habit most improves both credit costs and credit scores?', 'Paying on time and keeping balances low', ['Opening many new accounts', 'Using payday loans for emergencies', 'Paying only minimums'], 'On-time payments and low utilization improve scores and avoid interest.')
];

module.exports = {unit: 7, tier: 'compact', status: 'complete', title: 'Understanding Debt and Credit', lessons, exam, sources: SRC};
