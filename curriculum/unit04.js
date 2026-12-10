/* Unit 4: Banking and the Financial System. Lessons 1-3 are here; lessons 4-10 are in unit04-lessons.js and the quiz
   banks and exam in unit04-quizzes.js.
   Figures and rules that change over time (re-check before each release; checked against the sources on 2026-12-10):
   - FDIC and NCUA insurance: $250,000 per depositor (or member), per insured institution, per ownership category.
   - FDIC goal of paying insured deposits within two business days of a failure; its record that no depositor has lost
     insured funds since insurance began in 1934.
   - Regulation E limits for lost or stolen debit cards ($50 within two business days, up to $500 after, unlimited for
     transfers after 60 days from the statement); Regulation Z $50 cap for credit cards.
   - Overdraft opt-in rule for ATM and one-time debit card transactions (Regulation E, in force since 2010).
   - Federal reserve requirement ratios: zero since March 26, 2020. The federal six-withdrawal limit on savings accounts
     was removed in April 2020; banks may keep their own limits.
   - SIPC limits: $500,000 per customer, including up to $250,000 for cash.
   - ACH settlement timing (Nacha) and instant payment services (FedNow went live July 20, 2023).
   - Silicon Valley Bank: about $42 billion of withdrawals on March 9, 2023; systemic risk exception invoked March 12, 2023.
   - CFPB page locations and guidance status: several CFPB blog and newsroom pages have moved under /archive/, and
     CFPB guidance can be withdrawn. Re-check every CFPB link and that cited guidance is still in force.
   Source URLs were confirmed by web search on 2026-12-10; direct fetches were blocked by this environment's network policy.
   Bank names, balances, fees and rates in examples are fictional practice numbers, not current market figures. */
const SRC = {
  fdic: ['Federal Deposit Insurance Corporation', 'Understanding Deposit Insurance', 'https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance'],
  notInsured: ['Federal Deposit Insurance Corporation', 'Financial Products That Are Not Insured by the FDIC', 'https://www.fdic.gov/resources/deposit-insurance/financial-products-not-insured'],
  fails: ['Federal Deposit Insurance Corporation', 'When a Bank Fails: Facts for Depositors, Creditors, and Borrowers', 'https://www.fdic.gov/bank-failures/when-bank-fails-facts-depositors-creditors-and-borrowers'],
  ncua: ['National Credit Union Administration (MyCreditUnion.gov)', 'What is Share Insurance?', 'https://mycreditunion.gov/share-insurance'],
  regE: ['Consumer Financial Protection Bureau', 'Regulation E, 12 CFR 1005.6: Liability of consumer for unauthorized transfers', 'https://www.consumerfinance.gov/rules-policy/regulations/1005/6/'],
  regZ: ['Consumer Financial Protection Bureau', 'Regulation Z, 12 CFR 1026.12: Special credit card provisions', 'https://www.consumerfinance.gov/rules-policy/regulations/1026/12/'],
  overdraft: ['Consumer Financial Protection Bureau', 'What’s your status when it comes to overdraft coverage?', 'https://www.consumerfinance.gov/archive/blog/whats-your-status-when-it-comes-to-overdraft-coverage/'],
  apps: ['Consumer Financial Protection Bureau', 'Issue Spotlight: Analysis of Deposit Insurance Coverage on Funds Stored Through Payment Apps (2023)', 'https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-analysis-of-deposit-insurance-coverage-on-funds-stored-through-payment-apps/'],
  fed: ['Board of Governors of the Federal Reserve System', 'The Fed Explained', 'https://www.federalreserve.gov/aboutthefed/the-fed-explained.htm'],
  reserves: ['Board of Governors of the Federal Reserve System', 'Reserve Requirements', 'https://www.federalreserve.gov/monetarypolicy/reservereq.htm'],
  ach: ['Nacha', 'ACH Payments Fact Sheet', 'https://www.nacha.org/content/ach-payments-fact-sheet'],
  fedNow: ['Board of Governors of the Federal Reserve System', 'About the FedNow Service', 'https://www.federalreserve.gov/paymentsystems/fednow_about.htm'],
  sipc: ['Securities Investor Protection Corporation', 'What SIPC Protects', 'https://www.sipc.org/for-investors/what-sipc-protects']
};

const lesson1 = {
  title: 'What Banks Do', level: 'Foundational', minutes: 12,
  objectives: ['Describe the two sides of a bank: taking deposits and making loans.', 'Explain how a bank earns money from the gap between loan and deposit rates.', 'Explain why a bank does not keep every deposited dollar in its vault.', 'Explain why trust matters so much to a bank.'],
  intro: 'Unit 3 ended with money parked in an insured savings account. This unit looks at the institution on the other side of that account. Knowing what a bank does with your deposit explains why deposit insurance exists, why banks charge the fees they do, and why the whole financial system leans on banks to move money.',
  sections: [
    {h: 'Two sides of the same business', blocks: [
      {p: 'A **bank** does two basic things. It takes **deposits** from people and businesses who want a safe place for money they may need at any time, and it makes **loans** to people and businesses who want to borrow: mortgages, car loans, credit cards and business lines of credit.'},
      {p: 'The two sides are connected. Most of the money that sits in checking and savings accounts is not kept as cash in a vault. The bank lends much of it out and holds the rest as cash, reserves at the central bank and easy-to-sell assets such as government bonds. Your balance is a promise from the bank to pay you on demand, not a labelled pile of your own banknotes.'},
      {table: {head: ['', 'Deposits', 'Loans'], rows: [['Who provides the money', 'Savers', 'The bank'], ['Who pays interest', 'The bank pays savers', 'Borrowers pay the bank'], ['Typical length', 'Available on demand, or for a fixed term (CDs)', 'Months to decades'], ['On the bank’s books', 'Something it owes (a liability)', 'Something it owns (an asset)']]}},
      {p: 'This setup is sometimes called **maturity transformation**: the bank turns short-term money that savers can withdraw at any time into long-term loans. It is useful to the economy, because a family can borrow for 30 years using money that other families keep available for next week. It is also the source of a bank’s main risk, which later lessons return to.'}
    ]},
    {h: 'How a bank earns money', blocks: [
      {p: 'A bank charges borrowers a higher interest rate than it pays depositors. The difference, called the **interest spread**, is the main source of income for most banks. Banks also earn **fees**: account maintenance fees, overdraft fees, ATM fees, wire fees and card fees paid by merchants.'},
      {calc: {title: 'Worked example: a tiny bank’s year (fictional)', given: ['Depositors keep $1,000,000 at Harbor Community Bank and are paid 2% a year.', 'The bank lends $800,000 at 7% a year and keeps the rest in cash and reserves.'], steps: ['Interest earned on loans: 7% × 800,000 = $56,000.', 'Interest paid to depositors: 2% × 1,000,000 = $20,000.', 'Net interest income: 56,000 − 20,000 = $36,000.'], result: 'Before staff, buildings, technology and loan losses are paid, the spread brings in $36,000.'}},
      {p: 'That $36,000 is not profit yet. The bank still pays salaries and rent, and some borrowers will not repay. A bank whose loan losses grow larger than its spread loses money, which is one reason banks check borrowers’ credit before lending.'},
      {check: {q: 'A bank pays savers 1.5% and charges borrowers 6.5%. Where does most of its income come from?', o: ['The gap between the rate it charges borrowers and the rate it pays savers.', 'The interest that savers pay the bank for keeping their money safe.', 'Money printed by the central bank and handed to each bank every year.', 'Selling depositors’ account balances to other banks at a profit.'], wrong: ['Savers do not pay interest to the bank. The bank pays interest to savers, and fees are a separate charge.', 'Central banks do not hand out yearly income to commercial banks. Banks earn mainly from lending at a higher rate than they pay.', 'Deposits are not sold off. They stay as balances the bank owes its customers and partly funds its loans.'], why: 'Borrowers pay 6.5% and savers receive 1.5%, so the bank keeps the 5-point spread on the money it lends, plus any fees.'}}
    ]},
    {h: 'Why trust holds the system together', blocks: [
      {p: 'Because most deposits are lent out, a bank could not pay every depositor at once. In normal times that does not matter: on any given day, only a small share of customers withdraw, and new deposits arrive. The trouble starts if many depositors fear the bank is in danger and all try to withdraw together. That is a **bank run**, and it can bring down even a bank whose loans are sound, because those loans cannot be turned into cash overnight.'},
      {p: 'Bank runs were common in the United States before the 1930s. In the early 1930s thousands of banks failed and many families lost their savings. Congress responded by creating the Federal Deposit Insurance Corporation in 1933. Lessons 4 to 6 explain how deposit insurance works and why it makes runs by insured depositors much less likely.'},
      {think: {prompt: 'If a rumor spreads that a bank is about to fail, why might it fail even if the rumor was false?', reveal: 'Depositors who believe the rumor withdraw at once. The bank has lent most deposits out in loans that cannot be sold instantly, so it can run out of cash even though its loans would have been repaid in time. The fear itself causes the failure.'}}
    ]}
  ],
  terms: [['Bank', 'A business that takes deposits and makes loans, and moves payments between accounts.'], ['Deposit', 'Money placed with a bank that the bank owes back to the depositor.'], ['Interest spread', 'The difference between the rate a bank charges borrowers and the rate it pays depositors.'], ['Maturity transformation', 'Using short-term deposits to fund long-term loans.'], ['Bank run', 'Many depositors withdrawing at once because they fear a bank will fail.']],
  recap: ['Banks take deposits and make loans; most deposits are lent out, not stored as cash.', 'The spread between loan and deposit rates, plus fees, is how banks earn money.', 'A bank cannot pay every depositor at once, so confidence matters.', 'Bank runs in the early 1930s led to the creation of the FDIC in 1933.'],
  sources: [SRC.fed, SRC.fdic]
};

const lesson2 = {
  title: 'Banks, Credit Unions, and Online Banks', level: 'Foundational', minutes: 12,
  objectives: ['Compare commercial banks, credit unions and online banks.', 'Explain who owns a credit union and what that means for members.', 'Tell the difference between an insured bank and an app that partners with one.', 'Name the federal insurance program for each kind of institution.'],
  intro: 'People often say “bank” for any place that holds money. In practice there are several kinds of institution, owned in different ways and insured by different programs. Some popular money apps are not banks at all. Knowing which is which tells you who protects your money and what to check before you open an account.',
  sections: [
    {h: 'Commercial banks and credit unions', blocks: [
      {p: 'A **commercial bank** is a company owned by shareholders. Its goal is to earn a profit for those owners. Commercial banks range from small community banks with a few branches to very large national banks. Deposits at banks that are members of the FDIC are covered by FDIC insurance.'},
      {p: 'A **credit union** is a not-for-profit cooperative owned by its **members**, the people who keep money there. Members usually share a common bond, such as an employer, a school, a community or a membership group. Each member typically gets one vote in electing the board, however much they have deposited. Because there are no outside shareholders to pay, credit unions often return earnings to members as lower loan rates, higher savings rates or lower fees, although this varies.'},
      {p: 'Credit union deposits are called **shares**. At federally insured credit unions they are protected by the **National Credit Union Share Insurance Fund**, run by the National Credit Union Administration (NCUA), with the same standard amount as FDIC insurance.'},
      {table: {head: ['', 'Commercial bank', 'Credit union'], rows: [['Owned by', 'Shareholders', 'Members (account holders)'], ['Aims to', 'Earn profit for owners', 'Serve members; not-for-profit'], ['Who can join', 'Anyone the bank accepts', 'People who meet the membership rules'], ['Federal deposit insurance', 'FDIC', 'NCUA share insurance']]}}
    ]},
    {h: 'Online banks and money apps', blocks: [
      {p: 'An **online bank** is a chartered, insured bank without a branch network. With fewer buildings to run, online banks often pay higher savings rates. The account is protected in exactly the same way as at a bank with branches, provided the bank is FDIC-insured.'},
      {p: 'Many money apps are different. A **financial technology (fintech) company** may offer a card and an app but not be a bank itself. It often partners with an insured bank that actually holds customer money. Whether your balance is insured then depends on how the money is held: in some setups it can be covered as if deposited at the partner bank, but only if certain conditions are met. The CFPB warned in 2023 that money stored in some popular payment apps may not be covered by deposit insurance at all.'},
      {classify: {prompt: 'What protects each balance if the institution fails?', labels: ['FDIC insurance', 'NCUA share insurance', 'Check the details first'], items: [['A savings account at an FDIC-insured online bank', 0, 'An online bank that is FDIC-insured is covered just like a bank with branches.'], ['A share savings account at a federally insured credit union', 1, 'Federally insured credit unions are covered by the NCUA’s Share Insurance Fund.'], ['A balance left sitting in a peer-to-peer payment app', 2, 'Payment app balances may or may not be insured, depending on how and where the app holds the money.']]}}
    ]},
    {h: 'Choosing among them', blocks: [
      {p: 'No kind of institution is best for everyone. A person who wants in-person help or to deposit cash often may prefer a bank or credit union with nearby branches. Someone who wants the highest savings rate may prefer an online bank. Someone who qualifies for a credit union may find lower loan rates there. Lesson 10 brings these points together into a checklist.'},
      {check: {q: 'Jordan uses a budgeting app with a debit card. The app’s website says it “is a financial technology company, not a bank.” What should Jordan check first?', o: ['Which bank holds the money and whether the balance is covered by deposit insurance.', 'Whether the app has more downloads than other budgeting apps.', 'Whether the debit card has a different color from Jordan’s old card.', 'Nothing, because every debit card balance is insured by law.'], wrong: ['Popularity says nothing about whether the money is protected if the company or its partner fails.', 'Card design has nothing to do with where the money is held or whether it is insured.', 'Insurance depends on the money being a deposit at an insured institution. A debit card alone does not make a balance insured.'], why: 'A fintech that is not a bank usually holds money through a partner bank. Coverage depends on that bank being insured and the account meeting the conditions.'}},
      {think: {prompt: 'Why might a credit union pay a slightly higher savings rate than a large commercial bank down the street?', reveal: 'A credit union is owned by its members and has no outside shareholders expecting a profit, so it can return more of its earnings to members through rates and fees. This is a tendency, not a guarantee; rates should always be compared.'}}
    ]}
  ],
  terms: [['Commercial bank', 'A bank owned by shareholders that aims to earn a profit.'], ['Credit union', 'A not-for-profit cooperative owned by its members.'], ['Share account', 'A credit union deposit account; members own shares in the credit union.'], ['Online bank', 'A chartered, insured bank that serves customers without a branch network.'], ['Fintech company', 'A technology company offering financial services, often through a partner bank.']],
  recap: ['Commercial banks are owned by shareholders; credit unions are owned by members.', 'FDIC insurance covers banks; NCUA share insurance covers federally insured credit unions.', 'Online banks are real banks; many money apps are not banks and rely on partner banks.', 'Check who holds the money and whether it is insured before keeping a balance anywhere.'],
  sources: [SRC.ncua, SRC.fdic, SRC.apps]
};

const lesson3 = {
  title: 'Checking and Savings Accounts', level: 'Applied', minutes: 14,
  objectives: ['Compare checking and savings accounts by purpose, access and interest.', 'Identify common account fees and calculate what they cost in a year.', 'Explain overdrafts and the opt-in rule for ATM and one-time debit card transactions.', 'Choose ways to avoid common fees.'],
  intro: 'Most people’s first contact with a bank is a checking account, often followed by a savings account. The two are built for different jobs. This lesson compares them, then looks at the fees that can quietly eat into a balance, including overdraft fees, and the simple habits that avoid most of them.',
  sections: [
    {h: 'Two accounts, two jobs', blocks: [
      {p: 'A **checking account** is for everyday money that moves in and out: pay arriving, bills leaving, card purchases and transfers. It is built for frequent access and usually pays little or no interest. A **savings account** is for money you are setting aside. It usually pays more interest and is meant for fewer withdrawals.'},
      {p: 'Federal rules used to limit some withdrawals from savings accounts to six a month. The Federal Reserve removed that limit in April 2020, but many banks still set their own limits or fees, so the account terms are what count.'},
      {table: {head: ['', 'Checking', 'Savings'], rows: [['Main job', 'Paying bills and spending', 'Holding money for goals and emergencies'], ['Access', 'Debit card, checks, transfers, bill pay', 'Transfers; sometimes ATM access'], ['Interest', 'Usually little or none', 'Usually higher'], ['Typical fees to watch', 'Monthly fee, overdraft, ATM', 'Monthly fee, excess withdrawal fee']]}}
    ]},
    {h: 'Fees that add up', blocks: [
      {p: 'Common fees include a **monthly maintenance fee** (often waived with direct deposit or a minimum balance), **out-of-network ATM fees** (charged by your bank and often by the ATM owner too), **overdraft fees** and **non-sufficient funds (NSF) fees**. Each looks small, but a monthly fee is charged twelve times a year.'},
      {calc: {title: 'Worked example: Nia’s fees for a year (fictional)', given: ['Monthly maintenance fee: $12.', 'She uses an out-of-network ATM twice a month and pays $3 to her bank plus $3 to the ATM owner each time.'], steps: ['Maintenance: 12 × $12 = $144.', 'ATM: 2 uses × 12 months × $6 = $144.', 'Total: 144 + 144 = $288 a year.'], result: 'Nia pays $288 a year just to hold and reach her money. Setting up direct deposit and using in-network ATMs could cut most of it.'}},
      {p: 'An **overdraft** happens when a payment goes through even though the account does not have enough money, leaving a negative balance. The bank may charge an overdraft fee for covering it. If instead the bank refuses the payment, it may charge an NSF fee. Fees vary widely by bank, and some banks have dropped them.'}
    ]},
    {h: 'The opt-in rule and avoiding overdrafts', blocks: [
      {p: 'Under Regulation E, a bank may not charge an overdraft fee on an **ATM withdrawal or a one-time debit card purchase** unless you have **opted in** to overdraft coverage for those transactions. If you have not opted in, a purchase without enough money is usually declined instead, with no overdraft fee. The opt-in rule does not cover checks or recurring payments such as automatic bill payments, which follow the bank’s own policy. You can change your choice at any time.'},
      {list: ['Set a low-balance alert so you hear before the account runs dry.', 'Link savings to checking so a shortfall is covered by a transfer, which may have a smaller fee or none.', 'Match bill due dates to paydays, as the bill calendar in Unit 3 did.', 'Keep a small buffer in checking that you treat as zero.']},
      {check: {q: 'Sam has not opted in to overdraft coverage. He tries to buy a $40 meal with his debit card when his checking balance is $25. What most likely happens?', o: ['The purchase is declined, and he pays no overdraft fee for it.', 'The purchase goes through and he is charged an overdraft fee.', 'The bank moves $15 from his credit card without asking him.', 'The restaurant must accept the card and bill Sam later.'], wrong: ['Without his opt-in, the bank may not charge an overdraft fee on a one-time debit card purchase, so it usually declines the payment.', 'Banks do not draw on a separate credit card unless the customer has set up that link in advance.', 'Merchants are not required to accept a declined card or to send a bill later.'], why: 'The opt-in rule means a one-time debit purchase without enough money is usually declined rather than overdrawn with a fee.'}},
      {think: {prompt: 'Why might someone choose to opt in to overdraft coverage despite the fees?', reveal: 'Some people would rather have an urgent purchase go through, such as fuel or medicine, than have it declined. The fee is the price of that convenience. Others prefer a decline, since it costs nothing. The choice is personal; what matters is making it knowingly.'}}
    ]}
  ],
  terms: [['Checking account', 'An account for everyday payments and frequent access.'], ['Savings account', 'An account for money set aside, usually paying more interest with fewer withdrawals.'], ['Overdraft', 'A payment that leaves an account with a negative balance because the bank covered it.'], ['NSF fee', 'A fee some banks charge when they refuse a payment for lack of funds.'], ['Overdraft opt-in', 'Your consent, required before a bank may charge overdraft fees on ATM and one-time debit card transactions.']],
  recap: ['Checking is for spending; savings is for setting money aside.', 'Monthly and ATM fees are small each time but add up over a year.', 'Overdraft fees on ATM and one-time debit transactions require your opt-in.', 'Alerts, linked savings, a buffer and matched due dates prevent most overdrafts.'],
  sources: [SRC.overdraft, SRC.fdic]
};

const quizzes = require('./unit04-quizzes');
const lessons = [lesson1, lesson2, lesson3, ...require('./unit04-lessons')(SRC)];
lessons.forEach((l, i) => { l.quiz = quizzes.lessons[i]; });
module.exports = {unit: 3, status: 'complete', title: 'Banking and the Financial System', lessons, exam: quizzes.exam, sources: SRC};
