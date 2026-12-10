/* Unit 3: Budgeting, Saving, and Emergency Funds. Lessons 1-3 are here; lessons 4-10 are in unit03-lessons.js and the
   quiz banks and exam in unit03-quizzes.js.
   Figures that change over time (re-check before each release; checked against the sources on 2026-12-10):
   - FDIC and NCUA insurance: at least $250,000 per depositor (or member), per insured institution, per ownership category.
   - Federal Reserve SHED: 63% of adults would cover a $400 emergency expense with cash or its equivalent (survey of 2025).
   - Savings rates and APYs in examples are fictional practice numbers, not current market rates.
   The 50/30/20 split and the three-to-six-month emergency fund are rules of thumb, and are taught as such. */
const SRC = {
  emergencyGuide: ['Consumer Financial Protection Bureau', 'An essential guide to building an emergency fund', 'https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/'],
  cfpbBudget: ['Consumer Financial Protection Bureau', 'Budgeting: How to create a budget and stick with it', 'https://www.consumerfinance.gov/about-us/blog/budgeting-how-to-create-a-budget-and-stick-with-it/'],
  makingBudget: ['Federal Trade Commission (consumer.gov)', 'Making a Budget', 'https://consumer.gov/your-money/making-budget'],
  finraEmergency: ['FINRA', 'Start an Emergency Fund', 'https://www.finra.org/investors/personal-finance/start-emergency-fund'],
  fdic: ['Federal Deposit Insurance Corporation', 'Understanding Deposit Insurance', 'https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance'],
  ncua: ['National Credit Union Administration (MyCreditUnion.gov)', 'What is Share Insurance?', 'https://mycreditunion.gov/share-insurance'],
  mmAccount: ['Consumer Financial Protection Bureau', 'What is a money market account?', 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-money-market-account-en-915/'],
  mmFunds: ['FINRA', 'Taking a Look at Money Market Funds', 'https://www.finra.org/investors/insights/money-market-funds'],
  cds: ['U.S. Securities and Exchange Commission (Investor.gov)', 'Certificates of Deposit (CDs)', 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/certificates-deposit-cds'],
  shed: ['Board of Governors of the Federal Reserve System', 'Economic Well-Being of U.S. Households in 2025: Executive Summary', 'https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-executive-summary.htm']
};

const lesson1 = {
  title: 'What a Budget Is and Why It Comes First', level: 'Foundational', minutes: 12,
  objectives: ['Explain the difference between tracking spending and budgeting.', 'Name the parts of a monthly budget: income, fixed costs, variable costs, irregular costs and savings.', 'Build a simple monthly plan and check that it balances.', 'Explain why a budget comes before investing.'],
  intro: 'In Unit 2 you measured money that had already moved: cash flow, net worth and a savings rate. A budget turns those measurements into a plan for next month. It is the tool that decides whether there will be any money to save or invest, so every later unit leans on it.',
  sections: [
    {h: 'A plan for money that has not been spent yet', blocks: [
      {p: 'The Federal Trade Commission’s consumer site describes a **budget** as a plan you write down to decide how you will spend your money each month. The key word is plan. Tracking tells you where last month’s money went; a budget decides in advance where next month’s money should go, and then you compare the two.'},
      {p: 'A budget is not a promise to spend as little as possible. It is a set of choices. Someone who budgets $150 for eating out has decided that eating out matters to them and has made room for it, while making sure rent, bills and savings are covered first.'},
      {table: {head: ['', 'Tracking', 'Budgeting'], rows: [['Looks at', 'Money already spent', 'Money not yet spent'], ['Question it answers', 'Where did it go?', 'Where should it go?'], ['Main output', 'Totals by category', 'A limit for each category'], ['Taught in', 'Unit 2 (cash flow)', 'This unit']]}},
      {p: 'The two work together. Without tracking, a budget is guesswork. Without a budget, tracking only describes the past and changes nothing.'}
    ]},
    {h: 'The building blocks', blocks: [
      {p: 'Every budget starts from **take-home income**: the money that actually arrives after taxes and deductions, which you learned to read on a pay stub in Unit 2. Planning from gross pay is a common mistake, because money that is withheld was never yours to spend.'},
      {list: ['**Fixed costs** stay about the same each month: rent, a loan payment, insurance, a phone plan.', '**Variable costs** change month to month: groceries, fuel, eating out, entertainment.', '**Irregular costs** arrive a few times a year or less: car registration, gifts, a yearly subscription.', '**Savings** is a line in the plan, not whatever happens to be left over.']},
      {calc: {title: 'Worked example: Leo’s first monthly plan (fictional)', given: ['Take-home pay: $2,800.', 'Fixed: rent $1,050, phone $45, insurance $110, student loan $190.', 'Variable: groceries $360, transport $220, eating out $150, other $135.', 'Irregular costs set aside: $90. Savings: $450.'], steps: ['Fixed: 1,050 + 45 + 110 + 190 = $1,395.', 'Variable: 360 + 220 + 150 + 135 = $865.', 'Everything planned: 1,395 + 865 + 90 + 450 = $2,800.', 'Income minus plan: 2,800 − 2,800 = $0.'], result: 'Every dollar has a job, and $450 (about 16%) goes to savings.'}},
      {check: {q: 'Leo plans his budget from gross pay of $3,400 instead of take-home pay of $2,800. What is the most likely result?', o: ['He will plan to spend $600 a month that never reaches his account.', 'His budget will be more accurate, because gross pay is his real income.', 'Nothing changes, because taxes are a fixed cost he already listed.', 'He will save more, because a bigger income leaves more room for savings.'], wrong: ['Gross pay includes money withheld for taxes and deductions, so it overstates what he can spend.', 'Taxes were withheld before the money arrived and were not in his list of fixed costs, so the plan would overspend.', 'A bigger number on paper does not create money. Planning from gross pay leads to overspending, not saving.'], why: 'Withheld taxes and deductions never arrive. Planning from $3,400 when $2,800 arrives builds a $600 monthly gap into the plan.'}}
    ]},
    {h: 'Why the budget comes before investing', blocks: [
      {p: 'Investing uses money that is not needed for bills or for emergencies. The only reliable way to create that money month after month is to plan for it. A budget that includes savings turns a hope (“I’ll invest what’s left”) into a decision (“$450 goes to savings on payday”).'},
      {p: 'A budget also protects investments that already exist. Someone without a plan or an emergency fund may have to sell an investment at a bad time to pay an unexpected bill. Later lessons in this unit cover that safety net in detail.'},
      {think: {prompt: 'Two friends each earn $2,800 a month. One budgets $450 of savings first. The other plans to save whatever is left at the end of the month. Who is more likely to save $450 in a typical month, and why?', reveal: 'The first friend. When savings is a planned line, it is set aside before discretionary spending. When it is “whatever is left”, small purchases through the month tend to use it up, and the leftover is often much less than planned.'}}
    ]}
  ],
  terms: [['Budget', 'A written plan for how money will be used in a coming period, usually a month.'], ['Take-home income', 'The pay that reaches your account after taxes and deductions.'], ['Fixed cost', 'An expense that stays about the same each month, such as rent.'], ['Variable cost', 'An expense that changes month to month, such as groceries.'], ['Irregular cost', 'An expense that arrives a few times a year or less, such as car registration.']],
  recap: ['Tracking looks back; a budget plans ahead. They work together.', 'Budgets start from take-home income, not gross pay.', 'A budget sorts spending into fixed, variable and irregular costs, and treats savings as a planned line.', 'Planned savings are what make investing possible.'],
  sources: [SRC.makingBudget, SRC.cfpbBudget]
};

const lesson2 = {
  title: 'Budgeting Methods Compared', level: 'Foundational', minutes: 13,
  objectives: ['Describe four common budgeting methods: 50/30/20, zero-based, envelope and pay-yourself-first.', 'Apply the 50/30/20 rule of thumb to a take-home income.', 'Compare the strengths and weaknesses of each method.', 'Choose a method that fits a person’s situation.'],
  intro: 'There is no single correct way to budget. The CFPB’s advice is to choose an approach you will actually use. This lesson compares four widely used methods, shows the arithmetic of each, and explains who each one suits, so you can pick a starting point and adjust it.',
  sections: [
    {h: 'The 50/30/20 rule of thumb', blocks: [
      {p: 'The **50/30/20 rule** splits take-home income into three parts: about 50% for needs (housing, utilities, groceries, minimum debt payments, insurance), about 30% for wants (eating out, hobbies, travel) and about 20% for savings and extra debt payments. It was popularized in a 2005 personal finance book and is now widely repeated.'},
      {p: 'It is a guideline, not a rule anyone enforces. In a city with high rents, needs alone may take 60% or more of take-home pay, and the split has to bend. Its value is as a quick check: if savings is near zero, the 50/30/20 numbers show how far the plan is from a common target.'},
      {calc: {title: 'Worked example: Maya applies 50/30/20 (fictional)', given: ['Maya’s take-home pay is $3,000 a month.'], steps: ['Needs: 50% × 3,000 = $1,500.', 'Wants: 30% × 3,000 = $900.', 'Savings and extra debt payments: 20% × 3,000 = $600.'], result: 'The guideline suggests about $600 a month toward savings and extra debt payments.'}},
      {check: {q: 'Under the 50/30/20 guideline, which group does a minimum car loan payment belong to?', o: ['Needs, because the minimum payment is required to avoid default.', 'Wants, because owning a car is a lifestyle choice.', 'Savings, because paying a loan increases net worth.', 'None, because loan payments are left out of a budget.'], wrong: ['The guideline counts required minimum payments as needs. A choice made years ago does not make today’s required payment optional.', 'Only payments above the minimum count in the 20% group. The minimum itself is a need.', 'Every payment that leaves the account belongs in the budget; leaving it out would make the plan overspend.'], why: 'Minimum debt payments are obligations, so they sit with needs. Extra payments above the minimum go in the 20% group with savings.'}}
    ]},
    {h: 'Zero-based, envelope and pay-yourself-first', blocks: [
      {p: 'A **zero-based budget** gives every dollar of take-home income a job, so income minus all planned categories equals zero. Savings and debt payoff are categories like any other. Leo’s plan in lesson 1 was zero-based. It is thorough but takes time each month.'},
      {p: 'The **envelope method** sets a fixed amount for each variable category and stops spending in that category when the amount is used. Originally people used cash in paper envelopes; today many use separate accounts or app categories. It is strong for categories where overspending is common, such as eating out.'},
      {p: '**Pay yourself first** moves a set amount to savings as soon as income arrives, then lets the rest cover bills and spending. It needs the least tracking, but it does not by itself stop overspending on other categories; it only protects the savings amount.'},
      {table: {head: ['Method', 'Main idea', 'Strength', 'Weakness'], rows: [['50/30/20', 'Three broad percentage groups', 'Quick to set up and check', 'Too rough where housing is expensive'], ['Zero-based', 'Every dollar assigned', 'Most complete picture', 'Takes the most time'], ['Envelope', 'Hard caps per category', 'Stops overspending in weak spots', 'Rigid if a cost is underestimated'], ['Pay yourself first', 'Savings moved on payday', 'Savings happen automatically', 'Does not control other spending']]}}
    ]},
    {h: 'Choosing a method', blocks: [
      {p: 'People combine methods all the time. A common pairing is pay-yourself-first for savings plus envelopes for the one or two categories that usually go over. What matters is that the method fits how a person handles money and that they keep using it, which is why the CFPB suggests starting one month at a time.'},
      {classify: {prompt: 'Which method best fits each person?', labels: ['Zero-based', 'Envelope', 'Pay yourself first'], items: [['Sam wants to see exactly where every dollar goes and enjoys planning.', 0, 'Zero-based budgeting assigns every dollar, which suits someone who wants full detail.'], ['Ari keeps overspending on takeout but is fine everywhere else.', 1, 'An envelope cap on takeout targets the one weak spot without tracking everything.'], ['Jo has no time to track but wants savings to happen reliably.', 2, 'Moving savings on payday protects the savings goal with very little tracking.']]}},
      {think: {prompt: 'Maya’s rent alone is $1,400 of her $3,000 take-home pay, so her needs come to 62%. Has she failed at budgeting?', reveal: 'No. The 50/30/20 split is a rough guideline. Her budget is doing its job if it shows the real numbers and still sets aside something for savings, even if that is less than 20% for now.'}}
    ]}
  ],
  terms: [['50/30/20 rule', 'A rule of thumb splitting take-home pay into about 50% needs, 30% wants and 20% savings and extra debt payments.'], ['Zero-based budget', 'A budget in which every dollar of income is assigned to a category, so income minus the plan equals zero.'], ['Envelope method', 'A budget that sets a fixed amount for a category and stops spending in it when the amount is used.'], ['Pay yourself first', 'Moving a set amount to savings as soon as income arrives, before other spending.'], ['Needs and wants', 'Needs are costs required to live and work; wants are choices that could be cut.']],
  recap: ['The 50/30/20 split is a quick guideline, not a requirement.', 'Zero-based budgets assign every dollar; envelopes cap risky categories; pay-yourself-first protects savings.', 'Methods can be combined.', 'The best method is the one a person keeps using.'],
  sources: [SRC.cfpbBudget, SRC.makingBudget]
};

const lesson3 = {
  title: 'Building and Tracking Your First Budget', level: 'Applied', minutes: 14,
  objectives: ['Follow the steps to build a monthly budget from income, bills and tracked spending.', 'Use a bill calendar to match due dates with paydays.', 'Compare planned and actual spending and calculate the difference for each category.', 'Decide how to adjust a budget after a month of tracking.'],
  intro: 'A budget is only as good as the numbers in it. This lesson walks through building one from real records, matching bills to paydays so money is in the account when it is needed, and then running the most useful check of all: comparing what you planned with what actually happened.',
  sections: [
    {h: 'Step by step', blocks: [
      {p: 'The CFPB’s budgeting guidance follows a simple order: list every source of income, track spending in a way you will keep doing (a notes app, a folder of receipts reviewed each week, or a bank export), note when each bill is due, then pull it all together into a working plan. The FTC’s consumer site adds a practical first step: gather recent pay stubs and bills so the numbers are real rather than remembered.'},
      {list: ['Gather pay stubs, bills and one to three months of bank and card statements.', 'Write down take-home income and when it arrives.', 'List bills with their amounts and due dates.', 'Group past spending into categories and average it.', 'Set a planned amount for each category, including savings.', 'Track the month, then compare plan with actual.']}
    ]},
    {h: 'Matching bills to paydays', blocks: [
      {p: 'A budget can balance for the month and still fail in the middle of it. If rent is due on the 1st but pay arrives on the 15th and 30th, the rent must come from the previous paycheck. A **bill calendar** lists each due date next to the paycheck that will cover it. The CFPB offers one as a free worksheet.'},
      {table: {head: ['Paycheck', 'Arrives', 'Bills it covers', 'Amount'], rows: [['A', '15th', 'Phone (18th), insurance (20th), loan (25th)', '$345'], ['B', '30th', 'Rent (1st of next month)', '$1,050'], ['Both', 'Each payday', 'Groceries, transport, savings transfer', 'Split evenly']]}},
      {callout: 'Paying a bill a few days early is usually free. Paying it late can cost a fee and, for loans and cards, may harm a credit record, which Unit 8 covers.', title: 'Why timing matters'}
    ]},
    {h: 'Plan versus actual', blocks: [
      {p: 'At the end of the month, put the actual spending next to the plan. The **variance** for a category is actual minus planned: a positive number means overspending, a negative one means spending less than planned. One month’s variance is information, not failure; the point is to adjust the next plan.'},
      {calc: {title: 'Worked example: Leo’s first month (fictional)', given: ['Groceries: planned $360, actual $410.', 'Eating out: planned $150, actual $235.', 'Transport: planned $220, actual $190.'], steps: ['Groceries: 410 − 360 = +$50 (over).', 'Eating out: 235 − 150 = +$85 (over).', 'Transport: 190 − 220 = −$30 (under).', 'Net: 50 + 85 − 30 = +$105 over plan.'], result: 'Leo overspent by $105 in total, mostly on eating out.'}},
      {check: {q: 'After the month above, which adjustment is most sensible for Leo’s next budget?', o: ['Lower eating out or move money to it from another want, keeping savings.', 'Stop tracking, since the budget did not match his spending.', 'Cut his $450 savings line to $345 so the plan matches last month.', 'Raise every category by $105 so nothing goes over next month.'], wrong: ['Tracking is what revealed the problem. Stopping it would hide the overspending, not fix it.', 'Cutting savings to fit overspending undoes the reason for budgeting. Look for the cut in wants first.', 'Raising every category spreads the problem and needs money he does not have; the overspending was in one place.'], why: 'The variance points to eating out. Either plan a realistic amount by trimming another want, or cap it with an envelope, while protecting the savings line.'}},
      {think: {prompt: 'Leo’s transport spending came in $30 under plan. Should he cut the transport budget next month?', reveal: 'Not from one month alone. Transport can vary (a car repair, a price change). If it comes in under for two or three months, lowering it makes sense; otherwise keep the buffer.'}}
    ]}
  ],
  terms: [['Bill calendar', 'A list of bill due dates matched to the paycheck that will pay each one.'], ['Variance', 'Actual spending minus planned spending for a category.'], ['Overspending', 'Spending more in a category than the budget planned.'], ['Spending tracker', 'Any record of purchases by category, such as an app, a notebook or bank exports.']],
  recap: ['Build the budget from real pay stubs, bills and statements.', 'Match bills to the paycheck that will cover them.', 'Variance = actual − planned; positive means over.', 'Adjust the plan in wants first and protect savings.'],
  sources: [SRC.cfpbBudget, SRC.makingBudget]
};

const quizzes = require('./unit03-quizzes');
const lessons = [lesson1, lesson2, lesson3, ...require('./unit03-lessons')(SRC)];
lessons.forEach((l, i) => { l.quiz = quizzes.lessons[i]; });
module.exports = {unit: 2, status: 'complete', title: 'Budgeting, Saving, and Emergency Funds', lessons, exam: quizzes.exam, sources: SRC};
