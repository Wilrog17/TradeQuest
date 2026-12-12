/* Unit 10: Building Your Personal Financial Plan (compact tier).
   This unit pulls together Units 1-9 into one written plan. It states no new time-sensitive figures; where it repeats
   the 2026 retirement limits it relies on Unit 9's sources (IRS IR-2025-111). Tax brackets in examples are simplified
   and fictional, labelled as such. All people, incomes and balances are fictional. Insurance is described in general
   terms only; this unit does not recommend specific policies or amounts. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('netWorth', 'cashFlow', 'cfpbBudget', 'makingBudget', 'emergencyGuide', 'finraEmergency', 'creditScore', 'k401', 'brackets', 'guide');

const lessons = [
{
  title: 'What a Financial Plan Is', level: 'Foundational', minutes: 8,
  objectives: ['Define a personal financial plan.', 'Name the main parts of a plan.', 'Explain why a written plan helps.'],
  intro: 'A financial plan is a map from where your money is today to where you want it to go. It connects goals, budgets, savings, debt and investing so that each decision supports the others instead of competing with them.',
  sections: [
    {h: 'The parts of a plan', blocks: [
      {p: 'A **personal financial plan** is a written summary of your goals and the steps to reach them. It does not need to be long. Most plans cover the same building blocks you have studied so far:'},
      {table: {head: ['Part', 'Question it answers'], rows: [['Snapshot', 'What do I own and owe today?'], ['Cash flow and budget', 'Where does my money go each month?'], ['Safety layer', 'What happens if income stops or a big bill arrives?'], ['Debt plan', 'Which debts do I pay first, and how fast?'], ['Goals and investing', 'What am I saving for, and where is it kept?'], ['Review', 'How will I check progress and adjust?']]}}
    ]},
    {h: 'Why write it down', blocks: [
      {p: 'Writing a plan turns vague hopes into specific actions with dates and amounts. It also makes trade-offs visible: a dollar sent to a vacation fund is a dollar not sent to debt. A plan is personal; two people with the same income can have very different, equally sensible plans because their goals and situations differ.'},
      chk('Which item belongs in the “snapshot” part of a plan?', 'A list of assets and debts', ['A ten-year stock forecast', 'Next year’s savings goals', 'A list of investments to buy'], ['No plan can forecast stock prices; the snapshot records facts.', 'Goals come in a later step; the snapshot shows where you are now.', 'Choosing investments comes after the snapshot and the goals.'], 'The snapshot records what you own and owe today, the starting point for every other step.')
    ]}
  ],
  terms: [['Financial plan', 'A written summary of goals and the steps to reach them.'], ['Snapshot', 'A record of current assets, debts and cash flow.'], ['Trade-off', 'Giving up one use of money to fund another.']],
  recap: ['A plan links goals, budget, safety, debt and investing.', 'Writing it down makes steps and trade-offs clear.', 'Good plans differ because people’s goals differ.'],
  sources: [SRC.cfpbBudget, SRC.netWorth],
  quiz: [
    q('F', 'concept', 'What is a personal financial plan?', 'A map of goals and steps', ['A bank statement', 'A credit report', 'A stock tip from a friend'], 'A plan sets out your goals and the specific steps and amounts to reach them.'),
    q('F', 'concept', 'Which part of a plan prepares for job loss or big surprise bills?', 'The safety layer', ['The snapshot', 'The investing part', 'The review'], 'The safety layer, such as an emergency fund and insurance, protects against shocks.'),
    q('F', 'concept', 'Why can two people with the same income have different plans?', 'Their goals differ', ['Their tax rates must differ', 'Only income matters', 'Banks assign plans'], 'Goals, families, debts and timelines differ, so sensible plans differ too.'),
    q('A', 'scenario', 'Noor wants to “be better with money” but has no numbers. What is her best next step?', 'Write specific goals', ['Buy a stock today', 'Open five new cards', 'Wait for a raise first'], 'A plan starts with clear goals and a snapshot, which turns a wish into steps.'),
    q('A', 'scenario', 'Theo sends $200 a month to travel. What does his plan help him see?', 'What else it could fund', ['That travel is free', 'That debt disappears', 'That saving is pointless'], 'Every dollar has one job; the plan shows what else that $200 could fund.'),
    q('A', 'scenario', 'Which of these is the most plan-like statement?', 'Save $3,000 by June', ['Spend less someday', 'Be rich eventually', 'Try to invest more'], 'A specific amount and date can be tracked; vague wishes cannot.'),
    q('N', 'reasoning', 'Why do the parts of a plan need to fit together?', 'They draw on the same money', ['Each part has its own bank', 'Parts never affect each other', 'Laws require them to match'], 'Budget, debt, savings and investing all share one income, so choices in one affect the rest.'),
    q('N', 'reasoning', 'Why is a short written plan better than none?', 'It turns wishes into steps', ['It guarantees returns', 'It removes all risk', 'It replaces a budget'], 'Even a one-page plan names steps, amounts and dates that can be checked later.')
  ]
},
{
  title: 'Your Starting Point: Net Worth', level: 'Foundational', minutes: 8,
  objectives: ['Calculate net worth from assets and liabilities.', 'Explain why net worth is tracked over time.', 'Read a simple balance sheet.'],
  intro: 'Every plan starts from a clear picture of today. Net worth adds up what you own and subtracts what you owe. The number itself matters less than its direction, which shows whether the plan is working.',
  sections: [
    {h: 'Building the snapshot', blocks: [
      {p: '**Assets** are things you own that have value: cash, savings, retirement accounts, investments, and the resale value of a car or home. **Liabilities** are debts: card balances, student loans, car loans, a mortgage. **Net worth = assets − liabilities.**'},
      {calc: {title: 'Worked example: Maya’s balance sheet (fictional)', given: ['Assets: checking $1,500; savings $4,000; 401(k) $9,500; car value $8,000.', 'Liabilities: car loan $6,000; student loan $14,000; card $1,000.'], steps: ['Assets: 1,500 + 4,000 + 9,500 + 8,000 = $23,000.', 'Liabilities: 6,000 + 14,000 + 1,000 = $21,000.', 'Net worth: 23,000 − 21,000 = $2,000.'], result: 'Maya’s net worth is $2,000. Tracking it each year shows her progress.'}}
    ]},
    {h: 'Reading the number', blocks: [
      {p: 'A negative net worth is common early in life, especially with student loans. What matters is the trend: paying down debt and adding savings both raise net worth. Value assets honestly, using what you could sell them for, not what you paid. Update the snapshot once or twice a year, using the same method each time so the numbers compare fairly.'},
      chk('Paying $1,000 off a loan from savings changes net worth by how much?', 'No change', ['Up $1,000', 'Down $1,000', 'Up $2,000'], ['Savings fall by the same $1,000, so assets drop too.', 'Debt also falls by $1,000, so liabilities shrink.', 'Only one $1,000 amount moved between accounts.'], 'Assets and liabilities both fall by $1,000, so the difference stays the same, though future interest falls.')
    ]}
  ],
  terms: [['Asset', 'Something you own that has value.'], ['Liability', 'Money you owe.'], ['Net worth', 'Assets minus liabilities.']],
  recap: ['Net worth = assets − liabilities.', 'The trend over time matters more than one number.', 'Value assets at what they could be sold for.'],
  sources: [SRC.netWorth],
  quiz: [
    q('F', 'concept', 'How is net worth calculated?', 'Assets − liabilities', ['Income − taxes', 'Assets + liabilities', 'Savings ÷ debts'], 'Net worth subtracts everything you owe from everything you own.'),
    q('F', 'concept', 'Which item is a liability?', 'A student loan', ['A savings account', 'A 401(k) balance', 'A paid-off car'], 'A liability is money owed, such as a student loan.'),
    c('A', 'Assets total $48,000 and liabilities total $31,000. What is net worth?', 'netWorth', [48000, 31000], 'usd', [79000, 31000, -17000], ok => `Subtract debts from assets: 48,000 − 31,000 = ${ok}.`),
    c('A', 'Assets are $12,000 and debts are $27,500. What is net worth?', 'netWorth', [12000, 27500], 'usd', [15500, 39500, 12000], ok => `12,000 − 27,500 = ${ok}; a negative net worth is common early on.`),
    q('A', 'scenario', 'Cai bought a car for $25,000 that would sell for $17,000. What value goes on his balance sheet?', '$17,000', ['$25,000', '$42,000', '$8,000'], 'Use the realistic sale value, because that is what the asset is worth today.'),
    q('A', 'scenario', 'Over a year, Ella saves $3,000 and pays $2,000 off her loan from income. How does net worth change?', 'Up $5,000', ['Up $1,000', 'Down $2,000', 'No change'], 'Assets rise $3,000 and liabilities fall $2,000, raising net worth by $5,000.'),
    q('N', 'reasoning', 'Why is a negative net worth not always a crisis for a young adult?', 'Early debt can be normal', ['It is always good', 'It cannot change', 'Banks ignore it'], 'Student loans often come before earnings rise; a rising trend matters more.'),
    q('N', 'reasoning', 'Why track net worth more than once?', 'The trend shows progress', ['It changes the law', 'One number is always enough', 'It lowers taxes'], 'Comparing snapshots over time shows whether saving and debt payoff are working.')
  ]
},
{
  title: 'Cash Flow and the Budget', level: 'Foundational', minutes: 9,
  objectives: ['Calculate monthly cash flow and savings rate.', 'Connect the budget to plan goals.', 'Choose a budgeting method that fits.'],
  intro: 'Net worth shows where you stand; cash flow shows where you are heading. A budget directs each month’s income toward the plan’s goals, so the plan happens in real life, one paycheck at a time.',
  sections: [
    {h: 'Cash flow and savings rate', blocks: [
      {p: '**Cash flow** is income minus spending for a period, usually a month. Positive cash flow is the fuel for every other part of the plan. The **savings rate** is the share of income not spent: (income − expenses) ÷ income.'},
      {calc: {title: 'Worked example: monthly cash flow (fictional)', given: ['Take-home pay $3,800. Expenses $3,230.'], steps: ['Cash flow: 3,800 − 3,230 = $570.', 'Savings rate: 570 ÷ 3,800 = 15%.'], result: '$570 a month is available for the emergency fund, debt payoff and goals.'}}
    ]},
    {h: 'Budgets that serve the plan', blocks: [
      {p: 'Any method can work: **50/30/20** (needs, wants, savings and debt), a **zero-based** budget where every dollar gets a job, or simple **pay-yourself-first** saving. The best method is the one you will keep using. What matters for the plan is that savings and extra debt payments are written into the budget, not left to whatever remains at the end of the month.'},
      chk('Why put savings at the top of the budget rather than the bottom?', 'So it happens before spending', ['Banks require it', 'Savings earn more at the top', 'It lowers your taxes'], ['No bank sets the order of your personal budget.', 'Where a line sits in a budget does not change interest.', 'The order of a budget has no effect on taxes.'], 'Paying yourself first makes saving automatic instead of depending on leftovers.')
    ]}
  ],
  terms: [['Cash flow', 'Income minus spending over a period.'], ['Savings rate', 'The share of income not spent.'], ['Pay yourself first', 'Moving savings out before spending the rest.']],
  recap: ['Cash flow is the fuel for the plan.', 'Savings rate = (income − expenses) ÷ income.', 'Write savings into the budget so they actually happen.'],
  sources: [SRC.cashFlow, SRC.makingBudget],
  quiz: [
    q('F', 'concept', 'What is monthly cash flow?', 'Income minus spending', ['Assets minus debts', 'Your credit limit', 'Interest on savings'], 'Cash flow measures what is left from income after spending in a period.'),
    q('F', 'concept', 'In a zero-based budget, what happens to every dollar?', 'It gets a job', ['It is spent on wants', 'It goes to taxes', 'It stays unassigned'], 'Every dollar is assigned to spending, saving or debt until income minus plan equals zero.'),
    c('A', 'Take-home pay is $4,200 and expenses are $3,780. What is the savings rate?', 'savingsRate', [4200, 3780], 'pct1', [11.1, 90, 4.2], ok => `(4,200 − 3,780) ÷ 4,200 = 420 ÷ 4,200 = ${ok}.`),
    c('A', 'Income is $2,900 and spending is $3,050. What is monthly cash flow?', 'cashFlow', [2900, 3050], 'usd', [150, 5950, 2900], ok => `2,900 − 3,050 = ${ok}: spending is above income, so the gap must close.`),
    q('A', 'scenario', 'Ike has negative cash flow every month. What must change before other goals?', 'Spending or income', ['His credit score', 'His bank’s name', 'His investment mix'], 'With more going out than coming in, no goal can be funded until the gap closes.'),
    q('A', 'scenario', 'Lia tried a detailed budget and quit after a week. What might help?', 'A simpler method', ['No budget at all', 'Borrowing to cover gaps', 'Tracking only once a year'], 'The best budget is one you will use; a simpler approach can be easier to keep.'),
    q('N', 'reasoning', 'Why is positive cash flow called the fuel of a plan?', 'It funds every goal', ['It raises net worth automatically', 'It removes debt', 'It is a tax credit'], 'Saving, debt payoff and investing all depend on money left after spending.'),
    q('N', 'reasoning', 'Why might pay-yourself-first beat saving leftovers?', 'Leftovers often vanish', ['It pays higher interest', 'It is required by law', 'It avoids all fees'], 'Money not set aside early tends to be spent, so saving first is more reliable.')
  ]
},
{
  title: 'The Safety Layer: Emergency Fund and Insurance', level: 'Foundational', minutes: 9,
  objectives: ['Size an emergency fund from essential expenses.', 'Explain what insurance is for.', 'Describe how the safety layer protects other goals.'],
  intro: 'Plans fail most often because of a shock: a lost job, a car repair, a medical bill. The safety layer absorbs those shocks so that you do not have to borrow at high rates or raid long-term savings.',
  sections: [
    {h: 'The emergency fund', blocks: [
      {p: 'An **emergency fund** is cash set aside for unexpected costs or lost income. A common guide is three to six months of essential expenses, kept in an insured savings account where it is safe and easy to reach. Starting small helps: even a few hundred dollars covers many common surprises.'},
      {calc: {title: 'Worked example: a target (fictional)', given: ['Essential monthly costs: rent $1,200, food $400, utilities $150, transport $250.'], steps: ['Essentials: 1,200 + 400 + 150 + 250 = $2,000 a month.', 'Three months: 3 × 2,000 = $6,000.'], result: 'A three-month fund for these essentials is $6,000.'}}
    ]},
    {h: 'Insurance', blocks: [
      {p: '**Insurance** transfers the risk of a large loss to an insurer in exchange for a **premium**. It is meant for costs too big to cover from savings, such as a major illness, a serious car accident or the loss of a home. Common types include health, auto, renters or homeowners, disability and life insurance. The emergency fund handles small and medium surprises; insurance handles the large ones.'},
      chk('Which risk is insurance best suited to?', 'A rare, very costly loss', ['A $20 parking fee', 'A monthly phone bill', 'A planned vacation'], ['A small fee is easy to pay from the budget.', 'A regular bill belongs in the budget, not insurance.', 'A planned cost is a savings goal, not a risk.'], 'Insurance makes sense for losses too large to absorb on your own.')
    ]}
  ],
  terms: [['Emergency fund', 'Cash set aside for unexpected costs or lost income.'], ['Insurance', 'A contract that transfers the risk of a large loss to an insurer.'], ['Premium', 'The price paid for insurance coverage.']],
  recap: ['A common emergency fund guide is three to six months of essentials.', 'Insurance covers large losses savings cannot absorb.', 'The safety layer protects every other goal from shocks.'],
  sources: [SRC.emergencyGuide, SRC.finraEmergency],
  quiz: [
    q('F', 'concept', 'In a financial plan, what job does the emergency fund do?', 'Covers surprises', ['Planned vacations', 'Stock purchases', 'Holiday gifts'], 'It is cash reserved for surprises such as job loss or urgent repairs.'),
    q('F', 'concept', 'What is an insurance premium?', 'The price of coverage', ['A claim payout', 'A bank fee', 'A tax refund'], 'The premium is what you pay the insurer for the protection the policy gives.'),
    c('A', 'Essential costs are $2,400 a month. What is a six-month emergency fund?', 'target', [2400, 6], 'usd', [400, 7200, 28800], ok => `Multiply monthly essentials by months: 6 × 2,400 = ${ok}.`),
    c('A', 'Essentials are $1,750 a month. What is a three-month fund?', 'target', [1750, 3], 'usd', [583, 10500, 1750], ok => `3 × 1,750 = ${ok} covers three months of essentials.`),
    q('A', 'scenario', 'Ari’s car needs an $800 repair and he has no savings. What problem does the plan show?', 'No safety layer yet', ['Too much insurance', 'Too much saving', 'Too low a credit limit'], 'Without an emergency fund, he may need high-cost borrowing for a routine surprise.'),
    q('A', 'scenario', 'Where should an emergency fund usually be kept?', 'An insured savings account', ['A single volatile stock', 'A locked 10-year CD', 'Cash in a car'], 'It should be safe and easy to reach quickly, which an insured savings account offers.'),
    q('N', 'reasoning', 'Why does an emergency fund protect retirement savings?', 'Surprises are paid from cash', ['It raises the 401(k) limit', 'It doubles investment returns', 'It removes taxes'], 'Covering shocks with cash avoids early withdrawals, taxes and lost growth.'),
    q('N', 'reasoning', 'Why use insurance for big risks but savings for small ones?', 'Savings are too small', ['Insurance is free', 'Small risks are illegal', 'Savings earn no interest'], 'Small costs are cheaper to self-cover; rare huge losses could wipe out savings.')
  ]
},
{
  title: 'Fitting Debt Into the Plan', level: 'Analytical', minutes: 9,
  objectives: ['Rank debts for payoff.', 'Use debt-to-income as a plan check.', 'Balance debt payoff with saving.'],
  intro: 'Debt competes with every other goal for the same dollars. A plan decides which debts to pay down first and how quickly, while still building savings so that new surprises do not create new debt.',
  sections: [
    {h: 'Ranking debts', blocks: [
      {p: 'List each debt with its balance, APR and minimum payment. Pay every minimum on time. Then aim extra money using the **avalanche** (highest rate first, least interest) or **snowball** (smallest balance first, quick wins). High-rate credit card debt is usually the top target; low-rate debt such as many mortgages can be paid on schedule. Writing the list down often reveals debts people had forgotten, such as a small store card.'},
      {table: {head: ['Debt (fictional)', 'Balance', 'APR', 'Plan'], rows: [['Credit card', '$3,200', '23%', 'Extra payments first'], ['Car loan', '$7,500', '6%', 'Pay on schedule'], ['Student loan', '$18,000', '5%', 'Pay on schedule']]}}
    ]},
    {h: 'Balancing debt and saving', blocks: [
      {p: 'Putting every spare dollar toward debt can backfire if a surprise then goes on a card. Many plans first build a small starter emergency fund, get any employer match, and then attack high-rate debt. **Debt-to-income (DTI)**, monthly debt payments divided by gross income, is a useful check: a falling DTI means more room for goals.'},
      chk('Which debt in the table is usually paid down first?', 'The card at 23%', ['The car loan at 6%', 'The student loan at 5%', 'All equally'], ['At 6%, the car loan costs far less interest per dollar.', 'The 5% student loan is the cheapest debt listed.', 'Spreading extra money evenly leaves the costliest debt growing.'], 'The card carries the highest rate, so extra dollars there save the most interest.')
    ]}
  ],
  terms: [['Debt payoff plan', 'An order and schedule for paying down debts.'], ['Minimum payment', 'The smallest payment due to keep an account in good standing.'], ['Debt-to-income (DTI)', 'Monthly debt payments divided by gross monthly income.']],
  recap: ['Pay all minimums, then target one debt.', 'High-rate debt usually comes before low-rate debt.', 'Keep a small cushion so new surprises do not add debt.'],
  sources: [SRC.creditScore, SRC.cfpbBudget],
  quiz: [
    q('F', 'concept', 'Which payment should never be skipped in a payoff plan?', 'Every minimum', ['Only the largest', 'Only the newest', 'Only the smallest'], 'Missing minimums brings fees, penalty rates and damage to credit.'),
    q('F', 'concept', 'What does a falling DTI suggest?', 'More room for goals', ['Rising debt', 'Lower income', 'A worse plan'], 'Less income committed to debt payments leaves more for saving and goals.'),
    c('A', 'Debt payments are $1,100 and gross income is $5,500 a month. What is DTI?', 'pctOf', [1100, 5500], 'pct1', [11, 50, 5], ok => `1,100 ÷ 5,500 = ${ok} of gross income goes to debt payments.`),
    c('A', 'A $3,200 card at 23% APR is carried for a year with no principal paid. About how much interest?', 'interest', [3200, 23], 'usd', [23, 3936, 320], ok => `23% × 3,200 = ${ok} in interest over the year.`),
    q('A', 'scenario', 'Bo has a 24% card and a 4% car loan and $300 extra a month. Where does it usually go?', 'The 24% card', ['The 4% car loan', 'Split evenly', 'Neither one'], 'Extra money on the highest-rate debt saves the most interest.'),
    q('A', 'scenario', 'Kim put all her savings toward debt, then a $600 repair went on her card. What lesson applies?', 'Keep a small cushion', ['Never pay debts', 'Use more cards', 'Stop budgeting'], 'A starter emergency fund prevents surprises from creating new debt.'),
    q('N', 'reasoning', 'Why can a 5% loan reasonably be paid on schedule?', 'Its cost is relatively low', ['It is interest-free', 'It cannot be repaid', 'It has no minimum'], 'Low-rate debt costs less, so extra dollars may do more in savings or costlier debts.'),
    q('N', 'reasoning', 'Why might someone choose the snowball over the avalanche?', 'Quick wins aid follow-through', ['It always costs less', 'It is required by lenders', 'It skips minimums'], 'Clearing small balances fast can keep motivation high, even if it costs some interest.')
  ]
},
{
  title: 'Goals, Accounts and Saving Schedules', level: 'Analytical', minutes: 9,
  objectives: ['Turn goals into monthly saving amounts.', 'Match each goal to a suitable account.', 'Order goals by priority and date.'],
  intro: 'Once safety and debt are handled, the plan funds goals. Each goal needs an amount, a date, a monthly saving figure and a home: an account whose risk matches how soon the money is needed.',
  sections: [
    {h: 'From goal to monthly amount', blocks: [
      {p: 'Divide the goal amount by the months until you need it. If the monthly figure is too high, change the amount, the date or the order of goals. Goals within a few years belong in safe places such as savings or CDs; goals decades away, such as retirement, can be invested for growth.'},
      {table: {head: ['Goal (fictional)', 'Amount', 'When', 'Per month', 'Account'], rows: [['Car replacement', '$6,000', '24 months', '$250', 'High-yield savings'], ['Home down payment', '$30,000', '60 months', '$500', 'Savings or CDs'], ['Retirement', 'Long-term', '35+ years', '10% of pay', '401(k) and IRA']]}}
    ]},
    {h: 'Priorities', blocks: [
      {p: 'Not every goal can be funded at once. Ask which goals are needs, which have firm dates, and which bring the most benefit. Automating each transfer on payday keeps every goal moving without constant decisions. Keeping each goal in its own account, or a labelled sub-account, makes progress easy to see and makes it less tempting to spend one goal’s money on another.'},
      chk('Where does a car fund needed in two years usually belong?', 'An insured savings account', ['A single growth stock', 'A retirement account', 'Under the mattress'], ['A stock could be down when the money is needed.', 'Retirement accounts usually charge for early withdrawals.', 'Cash at home earns nothing and can be lost or stolen.'], 'Short-term money should be safe and easy to reach, so an insured savings account fits.')
    ]}
  ],
  terms: [['Sinking fund', 'Money saved bit by bit for a known future cost.'], ['Goal horizon', 'The time until a goal’s money is needed.'], ['Automatic transfer', 'A scheduled move of money from checking to savings.']],
  recap: ['Goal ÷ months = monthly saving.', 'Short goals stay safe; long goals can be invested.', 'Automate transfers so goals advance every payday.'],
  sources: [SRC.cfpbBudget, SRC.guide],
  quiz: [
    q('F', 'concept', 'Saving $50 a month for next year’s car insurance bill is an example of what?', 'A sinking fund', ['A failing investment', 'A type of loan', 'A tax penalty'], 'It spreads a known future cost, like car repairs, over many months of saving.'),
    q('F', 'concept', 'Which goal can usually take more investment risk?', 'Retirement in 35 years', ['Rent due next month', 'A trip in six months', 'A car in one year'], 'A long horizon gives time to recover from market drops.'),
    c('A', 'A $9,000 goal is due in 36 months. How much should be saved each month?', 'perMonth', [9000, 36], 'usd', [9036, 750, 3000], ok => `Divide the goal by the months: 9,000 ÷ 36 = ${ok} a month.`),
    c('A', 'Ana saves $400 a month toward a $7,000 goal. How many months will it take?', 'monthsToGoal', [7000, 400], 'int', [17, 28, 7], ok => `7,000 ÷ 400 = 17.5, so it takes ${ok} whole months.`),
    q('A', 'scenario', 'Ty’s goals need $1,400 a month but he has $900. What is a sensible fix?', 'Delay or shrink a goal', ['Borrow the difference', 'Skip the emergency fund', 'Ignore the gap'], 'Changing a goal’s amount or date brings the plan back within cash flow.'),
    q('A', 'scenario', 'Mel needs a down payment in 4 years. Which home fits best?', 'Savings or CDs', ['All in one stock', 'Crypto only', 'A 401(k)'], 'A four-year goal should be kept safe from big losses, so savings or CDs suit it.'),
    q('N', 'reasoning', 'Why match the account to the goal’s date?', 'Risk must fit the time left', ['All accounts are the same', 'Dates don’t matter', 'Banks require it'], 'Money needed soon has no time to recover from losses, while long-term money can.'),
    q('N', 'reasoning', 'Why automate transfers on payday?', 'Goals advance on autopilot', ['It earns a bonus rate', 'It avoids all taxes', 'It is required by banks'], 'Automatic transfers remove the need to remember and resist spending each month.')
  ]
},
{
  title: 'Taxes in Your Plan', level: 'Analytical', minutes: 9,
  objectives: ['Explain marginal and average tax rates.', 'Use tax-advantaged accounts in the plan.', 'Check withholding to avoid surprises.'],
  intro: 'Taxes are one of the largest costs most people pay. A plan does not try to avoid taxes illegally; it uses the rules as written, such as retirement accounts, and avoids surprises at filing time.',
  sections: [
    {h: 'Marginal and average rates', blocks: [
      {p: 'U.S. federal income tax uses **brackets**: each slice of taxable income is taxed at its own rate. Your **marginal rate** is the rate on your last dollar; your **average rate** is total tax ÷ income, which is lower. Moving into a higher bracket taxes only the dollars above the line at the higher rate.'},
      {calc: {title: 'Worked example: simplified brackets (fictional)', given: ['Brackets: 10% up to $10,000; 20% above. Taxable income $30,000.'], steps: ['First $10,000 at 10% = $1,000.', 'Next $20,000 at 20% = $4,000.', 'Total tax $5,000; average rate 5,000 ÷ 30,000 ≈ 16.7%.'], result: 'The marginal rate is 20%, but the average rate is about 16.7%.'}}
    ]},
    {h: 'Using the rules', blocks: [
      {p: 'Retirement accounts lower taxes now (traditional) or later (Roth). Employer withholding takes tax from each paycheck based on your Form W-4; updating it after big life changes helps you avoid a large bill or a large refund. A big refund means you lent the government money interest-free during the year.'},
      chk('Pay rises enough to cross into a higher bracket. What gets taxed at the higher rate?', 'Only the dollars above the line', ['All of your income', 'None of the raise', 'Only your savings'], ['Brackets tax each slice separately, not the whole income.', 'The dollars above the line are taxed at the higher rate.', 'Savings are not what brackets apply to.'], 'Only income in the higher bracket gets the higher rate, so a raise never lowers take-home pay.')
    ]}
  ],
  terms: [['Marginal tax rate', 'The rate on the last dollar of taxable income.'], ['Average tax rate', 'Total tax divided by income.'], ['Withholding', 'Tax taken from each paycheck toward the yearly bill.']],
  recap: ['Brackets tax each slice of income at its own rate.', 'Your average rate is below your marginal rate.', 'Use tax-advantaged accounts and check withholding.'],
  sources: [SRC.brackets, SRC.k401],
  quiz: [
    q('F', 'concept', 'In a plan’s tax section, which rate applies to your next dollar of income?', 'The marginal rate', ['The average rate', 'The sales tax rate', 'The savings rate'], 'It is the rate applied to the top slice of taxable income.'),
    q('F', 'concept', 'What does a large tax refund usually mean?', 'Too much was withheld', ['Taxes were cut to zero', 'A penalty was paid', 'Income fell sharply'], 'Over-withholding returns your own money later, without interest.'),
    c('A', 'Fictional brackets: 10% up to $10,000 and 20% above. What is the tax on $40,000?', 'tax', [40000, [[10000, 10], [1e12, 20]]], 'usd', [8000, 4000, 6000], ok => `10% × 10,000 + 20% × 30,000 = 1,000 + 6,000 = ${ok}.`),
    c('A', 'Total tax is $6,600 on income of $55,000. What is the average rate?', 'pctOf', [6600, 55000], 'pct1', [6.6, 22, 83.3], ok => `Divide tax by income: 6,600 ÷ 55,000 = ${ok}.`),
    q('A', 'scenario', 'Gia declines a raise to “stay in a lower bracket.” What is the flaw?', 'Only new dollars pay more', ['Raises are tax-free', 'Brackets don’t exist', 'She will pay less tax'], 'Only income above the line is taxed at the higher rate, so the raise still adds take-home pay.'),
    q('A', 'scenario', 'Rob got married and had a child. What should he update?', 'His Form W-4', ['His credit limit', 'His car loan', 'His stock picks'], 'Life changes alter tax situations, so updating withholding avoids surprises.'),
    q('N', 'reasoning', 'Why is the average rate below the marginal rate?', 'Lower slices use lower rates', ['Averages ignore taxes', 'The IRS gives discounts', 'It always equals zero'], 'Early slices of income are taxed at lower rates, which pulls the average down.'),
    q('N', 'reasoning', 'Why do retirement accounts belong in the tax part of a plan?', 'They change when tax is paid', ['They remove all taxes', 'They raise brackets', 'They replace withholding'], 'Traditional and Roth accounts lower tax now or later, legally reducing lifetime tax costs.')
  ]
},
{
  title: 'Putting Priorities in Order', level: 'Analytical', minutes: 9,
  objectives: ['Arrange plan steps in a sensible sequence.', 'Explain the reasoning behind the order.', 'Adapt the order to personal situations.'],
  intro: 'With limited money, order matters. A widely used sequence moves from safety to free money to costly debt to long-term growth. Knowing why each step comes where it does helps you adapt the order to your own life.',
  sections: [
    {h: 'A common sequence', blocks: [
      {list: ['1. Budget so cash flow is positive.', '2. Build a starter emergency fund.', '3. Capture any full employer match.', '4. Pay down high-rate debt.', '5. Grow the emergency fund to three to six months.', '6. Save more for retirement in tax-advantaged accounts.', '7. Fund other goals and invest further.']},
      {p: 'Each step protects the next. Without positive cash flow nothing else can be funded. Without a cushion, surprises create debt. The match is an immediate return few investments offer. High-rate debt costs more than investments can reliably earn.'}
    ]},
    {h: 'Adapting it', blocks: [
      {p: 'This order is a guide, not a law. Someone with very stable income might keep a smaller emergency fund; someone with low-rate debt might invest sooner. The reasoning, rather than the exact list, is what transfers to your plan.'},
      {calc: {title: 'Worked example: match versus extra loan payments (fictional)', given: ['$1,000 a year could go to a 401(k) with a 50% match or to a 6% loan.'], steps: ['401(k): the employer adds 50% × 1,000 = $500 at once.', 'Loan: extra payments save about 6% × 1,000 = $60 of interest a year.'], result: 'The match adds far more in the first year, which is why it usually comes first.'}},
      chk('Why does capturing an employer match come before paying extra on a 6% loan?', 'The match is an instant return', ['Loans can’t be prepaid', 'Matches are tax-free forever', 'Debt never matters'], ['Most loans can be paid early without trouble.', 'Matched money is usually taxed on withdrawal.', 'Debt matters; this one simply costs less than the match gives.'], 'A 50% or 100% match on each dollar beats the 6% saved by extra loan payments.')
    ]}
  ],
  terms: [['Priority order', 'The sequence in which a plan funds its steps.'], ['Starter emergency fund', 'A small first cushion, often a month of costs or less.'], ['Free money', 'An employer match or similar benefit gained by contributing.']],
  recap: ['Safety first, then the match, then costly debt.', 'Each step protects the next.', 'Adapt the order using the reasoning behind it.'],
  sources: [SRC.k401, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'What must be true before any other step can be funded?', 'Positive cash flow', ['A high credit score', 'A brokerage account', 'A paid-off home'], 'Every step needs money left after spending, so cash flow comes first.'),
    q('F', 'concept', 'Which step usually comes right after a starter emergency fund?', 'Capturing the match', ['Buying a home', 'Picking stocks', 'Paying off the mortgage'], 'The employer match is an immediate, large return on each contributed dollar.'),
    q('A', 'scenario', 'Jen has no savings, a 25% card balance and a match she isn’t taking. What comes first?', 'A starter cushion', ['A new car', 'Day trading', 'Extra mortgage payments'], 'A small cushion stops new surprises from adding to the card while she fixes the rest.'),
    q('A', 'scenario', 'Ben has a full emergency fund, no costly debt and takes his full match. What is a sensible next step?', 'Save more for retirement', ['Close his savings', 'Open new cards', 'Stop the match'], 'With the earlier steps done, adding to tax-advantaged retirement saving comes next.'),
    q('A', 'scenario', 'Ava’s income is very steady and she has two incomes at home. How might she adapt?', 'A smaller cushion may do', ['Skip all saving', 'Borrow to invest', 'Drop insurance'], 'Stable, multiple incomes lower the chance of a long income gap, so needs may be smaller.'),
    c('A', 'A match pays 50% on $3,000 of contributions. What is the instant return in dollars?', 'share', [3000, 50], 'usd', [300, 6000, 50], ok => `50% × 3,000 = ${ok} added by the employer at once.`),
    q('N', 'reasoning', 'Why does high-rate debt come before extra investing?', 'Its cost beats likely returns', ['Investing is illegal', 'Debt has no interest', 'Returns are guaranteed'], 'Paying off 20%+ debt is a sure saving that few investments can reliably beat.'),
    q('N', 'reasoning', 'Why learn the reasons behind the order, not just the list?', 'So it can be adapted', ['Lists change daily', 'Reasons are required by law', 'The order never needs changing'], 'Understanding why each step comes first lets you fit the sequence to your situation.')
  ]
},
{
  title: 'Tracking Progress With Key Numbers', level: 'Analytical', minutes: 9,
  objectives: ['Track a few key plan ratios.', 'Read changes in those ratios over time.', 'Set simple checkpoints.'],
  intro: 'A plan needs a scoreboard. A handful of numbers, checked regularly, shows whether the plan is on track long before problems become serious. Tracking also makes progress visible, which keeps people motivated.',
  sections: [
    {h: 'A simple scoreboard', blocks: [
      {table: {head: ['Number', 'How to compute it', 'Direction you want'], rows: [['Savings rate', '(Income − spending) ÷ income', 'Up'], ['Emergency months', 'Emergency fund ÷ monthly essentials', 'Up to target'], ['Debt-to-income', 'Debt payments ÷ gross income', 'Down'], ['Net worth', 'Assets − liabilities', 'Up over time']]}},
      {p: 'You do not need dozens of measures. These four cover saving, safety, debt and overall progress. Check them monthly or quarterly, and write them down so you can compare. A simple spreadsheet or notebook page with one row per month is enough. Over a year, the rows tell a story: you can see the month a raise lifted your savings rate, or the month a car repair dipped the emergency fund and how quickly it recovered. Watching the trend, rather than any single month, keeps a bad month from feeling like failure.'}
    ]},
    {h: 'Checkpoints', blocks: [
      {p: 'Set checkpoints such as “three months of essentials by December” or “card paid off by June.” If you fall behind, ask why: did spending grow, did income drop, or was the target unrealistic? Adjust the plan rather than abandoning it. Small, steady gains add up, and every checkpoint you meet builds confidence for the next one.'},
      chk('An emergency fund holds $4,500; essentials are $1,500 a month. How many months does it cover?', '3 months', ['1 month', '6 months', '4.5 months'], ['$1,500 would be one month.', 'Six months would need $9,000.', '4.5 is the fund in thousands, not months.'], 'Divide the fund by monthly essentials: 4,500 ÷ 1,500 = 3 months.')
    ]}
  ],
  terms: [['Scoreboard', 'A short list of numbers used to track a plan.'], ['Checkpoint', 'A dated target used to measure progress.'], ['Emergency months', 'How many months of essentials the fund covers.']],
  recap: ['Four numbers cover saving, safety, debt and progress.', 'Check them regularly and write them down.', 'If behind, find the cause and adjust the plan.'],
  sources: [SRC.netWorth, SRC.cashFlow],
  quiz: [
    q('F', 'concept', 'Which direction should debt-to-income move?', 'Down', ['Up', 'It should not change', 'It does not matter'], 'A lower DTI means less income committed to debt payments.'),
    q('F', 'concept', 'What does “emergency months” measure?', 'Months of essentials covered', ['Months until payday', 'Loan length', 'Account age'], 'It divides the emergency fund by monthly essential costs.'),
    c('A', 'An emergency fund holds $7,200; essentials are $1,800 a month. How many months does it cover?', 'ratio', [7200, 1800], 'num1', [3, 7.2, 5], ok => `7,200 ÷ 1,800 = ${ok} months of essential costs.`),
    c('A', 'Income is $5,000 and spending is $4,250. What is the savings rate?', 'savingsRate', [5000, 4250], 'pct1', [85, 7.5, 17.6], ok => `(5,000 − 4,250) ÷ 5,000 = 750 ÷ 5,000 = ${ok}.`),
    q('A', 'data', 'Liz’s savings rate went from 8% to 12% while DTI fell from 20% to 15%. How is the plan going?', 'Improving', ['Getting worse', 'No change', 'Impossible to tell'], 'Saving more and owing less of income both show progress.'),
    q('A', 'scenario', 'Kofi missed his December savings checkpoint. What is the best response?', 'Find the cause and adjust', ['Abandon the plan', 'Borrow to hit it', 'Stop tracking'], 'Learning why he fell behind lets him fix the budget or reset the target.'),
    q('N', 'reasoning', 'Why track only a few numbers?', 'Few are easy to keep up', ['More numbers are illegal', 'Numbers never change', 'One number is never useful'], 'A short scoreboard is easy to check often, which matters more than detail.'),
    q('N', 'reasoning', 'Why write the numbers down each time?', 'To compare over time', ['To pay less tax', 'Banks require it', 'It raises the score'], 'Recorded snapshots show trends that a single check cannot.')
  ]
},
{
  title: 'Reviewing and Adjusting the Plan', level: 'Analytical', minutes: 9,
  objectives: ['Schedule a regular plan review.', 'Identify life events that call for changes.', 'Write a one-page plan.'],
  intro: 'Life changes: new jobs, moves, marriages, children, layoffs and windfalls. A good plan is a living document. Regular reviews keep it matched to your life, and a one-page summary keeps it simple enough to use.',
  sections: [
    {h: 'When to review', blocks: [
      {p: 'Review the plan at least once a year, and after any major life event: a new job or raise, job loss, marriage or divorce, a new child, a move, a large inheritance or a big medical bill. During a review, update the snapshot, check the scoreboard, confirm goals and dates, check beneficiaries and insurance, and reset monthly amounts.'},
      {p: 'Windfalls such as a bonus or tax refund deserve a plan too. Many people split them: part to the current priority step, part to goals, part to enjoy. Deciding the split before the money arrives makes it easier to stick to. Keep the plan where you will see it, and note what changed at each review so you can learn from past choices.'}
    ]},
    {h: 'A one-page plan', blocks: [
      {table: {head: ['Section', 'Example entry (fictional)'], rows: [['Goals', 'Emergency fund $6,000 by Dec; card paid off by June'], ['Monthly plan', '$250 savings, $200 extra on card, 6% to 401(k)'], ['Safety', '1 month saved so far; renters insurance in place'], ['Scoreboard', 'Savings rate 12%, DTI 18%, net worth $4,200'], ['Next review', 'January, or after any big change']]}},
      chk('Which event most clearly calls for a plan review?', 'Losing a job', ['A rainy weekend', 'A new phone case', 'A movie night'], ['Weather does not change your finances.', 'A small purchase fits within the budget.', 'Routine fun spending is already planned for.'], 'Losing income changes cash flow, priorities and the safety layer, so the plan needs updating.')
    ]}
  ],
  terms: [['Plan review', 'A regular check and update of a financial plan.'], ['Life event', 'A major change such as a new job, marriage or child.'], ['Windfall', 'A large, unexpected sum such as a bonus or inheritance.']],
  recap: ['Review at least yearly and after big life events.', 'Give windfalls a plan too.', 'A one-page plan keeps goals and steps in view.'],
  sources: [SRC.cfpbBudget, SRC.netWorth],
  quiz: [
    q('F', 'concept', 'How often should a plan be reviewed at minimum?', 'Once a year', ['Once a decade', 'Never', 'Only at retirement'], 'An annual review catches changes in pay, goals and rules before they cause problems.'),
    q('F', 'concept', 'Which of these counts as a windfall for plan purposes?', 'An inheritance', ['A monthly paycheck', 'A late fee', 'A regular bill'], 'Bonuses, refunds and inheritances are windfalls that can speed up the plan.'),
    c('A', 'Zia gets a $2,000 bonus and sends 60% to her card. How much is that?', 'share', [2000, 60], 'usd', [600, 1400, 1300], ok => `60% × 2,000 = ${ok} goes to the card; the rest can fund goals.`),
    q('A', 'scenario', 'Ned just had a baby. Which plan items most need updating?', 'Budget and insurance', ['Nothing at all', 'Only his car color', 'Only his phone plan'], 'A child changes costs, protection needs and who should inherit accounts.'),
    q('A', 'scenario', 'Ivy got a 10% raise. What does a review suggest?', 'Raise savings with it', ['Spend all of it', 'Cut her 401(k)', 'Skip the review'], 'Sending part of a raise to savings speeds progress without lowering lifestyle.'),
    q('A', 'scenario', 'Kai’s one-page plan lists no next review date. Why add one?', 'So the review happens', ['It lowers taxes', 'Banks need it', 'It raises his score'], 'A set date turns the review from an intention into an appointment.'),
    q('N', 'reasoning', 'Why is a plan called a living document?', 'It changes as life does', ['It is legally binding', 'It never changes', 'It is written by a bank'], 'Goals, income and costs shift, so the plan must be updated to stay useful.'),
    q('N', 'reasoning', 'Why keep the plan to one page?', 'Simple plans get used', ['Long plans are illegal', 'One page earns interest', 'Details never matter'], 'A short plan is easy to review and follow, which matters more than detail.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which part of a plan records what you own and owe today?', 'The snapshot', ['The review', 'The safety layer', 'The investing part'], 'The snapshot is the starting point that lists assets and debts.'),
  x(1, 'N', 'reasoning', 'Why do budget, debt and saving decisions affect each other?', 'They share one income', ['They use separate banks', 'Laws link them', 'They never interact'], 'Every part of a plan draws from the same money, so choices trade off.'),
  xc(2, 'A', 'Assets total $65,000 and liabilities $41,000. What is net worth?', 'netWorth', [65000, 41000], 'usd', [106000, 41000, -24000], ok => `Subtract liabilities from assets: 65,000 − 41,000 = ${ok}.`),
  x(2, 'A', 'scenario', 'A $1,000 loan payment comes from savings. What happens to net worth?', 'It stays the same', ['It rises $1,000', 'It falls $1,000', 'It doubles'], 'Assets and liabilities both fall by $1,000, so net worth does not change.'),
  xc(3, 'A', 'Income is $3,600 and expenses are $3,060. What is the savings rate?', 'savingsRate', [3600, 3060], 'pct1', [85, 5.4, 17.6], ok => `(3,600 − 3,060) ÷ 3,600 = 540 ÷ 3,600 = ${ok}.`),
  x(3, 'F', 'concept', 'In a plan’s budget, what does paying yourself first put ahead of spending?', 'Saving', ['Shopping', 'Borrowing more', 'Entertainment'], 'Savings move out first, so they do not depend on what is left over.'),
  xc(4, 'A', 'Essentials are $2,200 a month. What is a four-month emergency fund?', 'target', [2200, 4], 'usd', [550, 6600, 26400], ok => `Multiply monthly essentials by months: 4 × 2,200 = ${ok}.`),
  x(4, 'F', 'concept', 'What is insurance best suited for?', 'Rare, very large losses', ['Small regular bills', 'Planned trips', 'Monthly groceries'], 'Insurance protects against losses too big to absorb from savings.'),
  x(5, 'A', 'scenario', 'Debts: card at 22%, car at 5%, student loan at 4%. Where does extra money usually go first?', 'The card', ['The car loan', 'The student loan', 'Evenly to all'], 'The highest-rate debt costs the most, so paying it first saves the most interest.'),
  x(5, 'N', 'reasoning', 'Why keep a small cushion while paying off debt?', 'Surprises won’t add new debt', ['It raises interest rates', 'Lenders require it', 'It pays off debt faster'], 'Cash for small shocks prevents new card balances during payoff.'),
  xc(6, 'A', 'A $4,800 goal is due in 24 months. What monthly saving is needed?', 'perMonth', [4800, 24], 'usd', [2400, 480, 4824], ok => `Divide the goal by the months left: 4,800 ÷ 24 = ${ok} a month.`),
  x(6, 'F', 'concept', 'Where should money for a goal one year away usually be kept?', 'Insured savings', ['A single stock', 'A retirement account', 'Crypto only'], 'Short-term goals need safety and quick access.'),
  x(7, 'F', 'concept', 'When reviewing taxes in a plan, how is the average tax rate found?', 'Total tax ÷ income', ['The top bracket rate', 'The sales tax', 'The rate on the last dollar'], 'The average rate spreads total tax over all income and is below the marginal rate.'),
  xc(7, 'A', 'Fictional brackets: 10% up to $20,000 and 25% above. What is the tax on $50,000?', 'tax', [50000, [[20000, 10], [1e12, 25]]], 'usd', [12500, 5000, 7500], ok => `10% × 20,000 + 25% × 30,000 = 2,000 + 7,500 = ${ok}.`),
  x(8, 'A', 'scenario', 'Sam has positive cash flow and a starter fund but skips his match. What is the next step?', 'Take the full match', ['Buy a boat', 'Close savings', 'Day trade'], 'The match is an immediate return, so it usually comes right after the starter fund.'),
  x(8, 'N', 'reasoning', 'Why is the priority order a guide rather than a law?', 'Situations differ', ['It changes daily', 'Laws forbid it', 'It only applies to high earners'], 'Income stability, debt rates and goals differ, so the sequence can be adapted.'),
  xc(9, 'A', 'A fund holds $5,400 and essentials are $1,800 a month. How many months does it cover?', 'ratio', [5400, 1800], 'num1', [5.4, 6, 2], ok => `Divide the fund by monthly essentials: 5,400 ÷ 1,800 = ${ok} months.`),
  x(9, 'A', 'data', 'Savings rate rose and DTI fell over a year. What does this show?', 'Progress', ['Trouble', 'No change', 'Nothing useful'], 'Saving more and committing less income to debt both signal a plan on track.'),
  x(10, 'F', 'concept', 'Which event most calls for a plan review?', 'A new child', ['A rainy day', 'A new phone case', 'A weekend trip'], 'A child changes costs, insurance needs and beneficiaries.'),
  x(10, 'N', 'reasoning', 'Why give a windfall a plan?', 'So it advances goals', ['It is taxed less', 'Banks require it', 'It must be spent'], 'Without a plan, windfalls tend to be spent; directing them speeds up goals.')
];

module.exports = {unit: 9, tier: 'compact', status: 'complete', title: 'Building Your Personal Financial Plan', lessons, exam, sources: SRC};
