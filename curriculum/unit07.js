/* Unit 7: Financial Goals and Time Horizons (compact tier).
   No time-sensitive figures. All people, amounts and returns are fictional; assumed returns are not forecasts. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cfpbBudget', 'emergencyGuide', 'alloc', 'guide', 'compound', 'cds', 'risk', 'makingBudget');

const lessons = [
{
  title: 'Why Financial Goals Matter', level: 'Foundational', minutes: 8,
  objectives: ['Explain how a goal turns saving into a plan.', 'Tell a wish from a goal.', 'Name common personal finance goals.'],
  intro: 'Saving “some money someday” rarely works. Saving $3,000 by next June for a laptop and a trip usually does. Goals give your money a job, make trade-offs clearer and help you stay motivated when spending is tempting.',
  sections: [
    {h: 'From wish to goal', blocks: [
      {p: 'A **wish** is something you would like: “I want to travel.” A **financial goal** adds what it costs and when you need the money: “I will save $1,800 for a trip by next August.” The extra detail lets you work out how much to set aside each month and check whether you are on track.'},
      {p: 'Goals also help with trade-offs. Every dollar can only be spent once. When you know a goal is coming, it is easier to skip a purchase that does not matter as much. The CFPB’s budgeting guidance starts from the same idea: decide what you want your money to do, then plan spending around it.'},
      chk('Which statement is a financial goal rather than a wish?', 'Save $600 for a bike by May 1', ['I would love a new bike sometime', 'Bikes are fun and good exercise', 'I should probably save more money'], ['This has no amount or date, so you cannot plan for it.', 'This is a reason to want a bike, not a plan to pay for one.', 'This is a feeling about saving, with no target or deadline.'], 'A goal names the amount and the date, which lets you plan monthly saving.')
    ]},
    {h: 'Common goals', blocks: [
      {table: {head: ['Goal', 'Typical amount', 'Typical timing'], rows: [['Emergency fund', '3–6 months of essential costs (a rule of thumb)', 'Build over months, keep ready'], ['Car, trip or laptop', 'Hundreds to thousands of dollars', 'Months to a few years'], ['Home deposit or education', 'Thousands to tens of thousands', 'Several years'], ['Retirement', 'Often the largest goal', 'Decades']]}},
      {p: 'Most people juggle several goals at once. Later lessons show how to price them, sort them by time horizon and decide which comes first.'}
    ]}
  ],
  terms: [['Financial goal', 'A specific amount of money needed by a specific date for a purpose.'], ['Wish', 'Something you want without a cost or deadline attached.'], ['Trade-off', 'Giving up one use of money to have another.']],
  recap: ['Goals give money a job and make saving measurable.', 'A goal includes an amount and a date.', 'Most people balance several goals at once.'],
  sources: [SRC.cfpbBudget, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'What turns a wish into a financial goal?', 'An amount and a date', ['A strong feeling about it', 'Telling friends about it', 'Opening any bank account'], 'With a cost and deadline you can plan how much to save and track progress.'),
    q('F', 'concept', 'What is a trade-off in personal finance?', 'Giving up one use of money', ['Swapping one bank for another bank', 'A fee for changing an account type', 'A loan taken to pay a different loan'], 'Each dollar can be used only once, so choosing one goal means not using that money elsewhere.'),
    q('F', 'concept', 'Of these goals, which is likely furthest away?', 'Retirement', ['A weekend trip next month', 'Concert tickets in two weeks', 'A phone repair this month'], 'Retirement saving often runs for decades, far longer than short-term purchases.'),
    q('A', 'scenario', 'Ben says, “I want to be better with money.” What would make this a goal?', 'Save $50 a week into savings until June', ['Think more often about spending less', 'Read about money when he has free time', 'Feel less worried about his account'], 'Only the first option has an amount and a timeframe that can be measured.'),
    q('A', 'scenario', 'Ivy wants a $900 laptop and a $300 concert trip, both in four months. What should she do first?', 'Decide which matters more or delay one', ['Charge both and decide later on payment', 'Save for neither until she earns more', 'Assume both will fit in her budget'], 'Naming goals exposes trade-offs. If both do not fit, she ranks them or moves a date.'),
    q('A', 'scenario', 'A goal reads: “Save for a car.” What is missing?', 'The cost and the target date', ['A reason for wanting a car at all', 'The car’s color and preferred model', 'The name of the bank she will use'], 'Without an amount and date she cannot work out monthly saving or check progress.'),
    q('N', 'reasoning', 'Why do written goals often lead to more saving than general intentions?', 'Progress becomes measurable', ['Banks pay extra interest on written goals', 'Writing a goal legally locks the money away', 'General intentions are banned by budgeting rules'], 'A measurable target shows whether you are on track and helps you skip lower-priority spending.'),
    q('N', 'reasoning', 'Why is an emergency fund often treated as a first goal?', 'It shields other goals from surprises', ['It earns the highest return of any goal', 'Lenders require one before any purchase', 'It can be spent on any want at any time'], 'Without a cushion, a surprise bill can force borrowing or raiding savings meant for other goals.')
  ]
},
{
  title: 'Setting SMART Goals', level: 'Foundational', minutes: 8,
  objectives: ['Describe the five parts of a SMART goal.', 'Rewrite a vague goal as a SMART goal.', 'Spot which part of a goal is missing.'],
  intro: 'A popular way to write goals is SMART: specific, measurable, achievable, relevant and time-bound. It is a checklist, not a law, but it quickly shows whether a goal is ready to act on.',
  sections: [
    {h: 'The five checks', blocks: [
      {list: ['**Specific**: what exactly is the goal? “A $1,200 used scooter,” not “transport.”', '**Measurable**: a number you can track, such as dollars saved.', '**Achievable**: realistic for your income and other costs.', '**Relevant**: it matters to you and fits your priorities.', '**Time-bound**: a deadline, such as “by March 31.”']},
      {p: 'A goal can fail one check and still be useful, but each missing part makes it harder to follow. “Save a lot soon” is neither specific, measurable nor time-bound. “Save $1,200 for a scooter by March 31 by putting $100 a month aside” passes all five if $100 a month fits the budget.'}
    ]},
    {h: 'Fixing a goal', blocks: [
      {calc: {title: 'Worked example: making a goal achievable (fictional)', given: ['Leo wants $3,000 in 6 months but can spare only $300 a month.'], steps: ['Needed per month: 3,000 ÷ 6 = $500.', 'He can save $300, so in 6 months he reaches 300 × 6 = $1,800.', 'Options: extend to 10 months (3,000 ÷ 300 = 10), lower the target, or find $200 more a month.'], result: 'Adjusting the time or amount makes the goal achievable.'}},
      chk('“I will save $2,000.” Which SMART part is clearly missing?', 'Time-bound', ['Specific', 'Measurable', 'Relevant'], ['The dollar amount already makes it fairly specific.', '$2,000 is a number you can track, so it is measurable.', 'Relevance depends on the person; the missing piece is the deadline.'], 'There is no date, so you cannot work out a monthly amount or check progress.')
    ]}
  ],
  terms: [['SMART goal', 'A goal that is specific, measurable, achievable, relevant and time-bound.'], ['Achievable', 'Realistic given your income and other commitments.'], ['Time-bound', 'Having a clear deadline.']],
  recap: ['SMART is a checklist for clear goals.', 'Missing a deadline or number makes a goal hard to follow.', 'Adjust the amount or time to make a goal achievable.'],
  sources: [SRC.cfpbBudget, SRC.makingBudget],
  quiz: [
    q('F', 'concept', 'In SMART, what does the M stand for?', 'Measurable', ['Monthly', 'Meaningful', 'Maximum'], 'Measurable means there is a number, such as dollars saved, to track progress.'),
    q('F', 'concept', 'What makes a goal time-bound?', 'A deadline', ['A large dollar amount', 'A savings account', 'A written list'], 'Time-bound goals have a date by which the money is needed.'),
    q('F', 'concept', 'What does “achievable” mean for a savings goal?', 'It fits your income and costs', ['It is as large as possible to stretch you', 'It was suggested by a bank or adviser', 'It can be reached without saving at all'], 'An achievable goal is realistic given what you earn and must spend.'),
    c('A', 'Mae wants $1,500 in 10 months. How much should she save each month?', 'perMonth', [1500, 10], 'usd', [1500, 15, 300], ok => `1,500 ÷ 10 = ${ok} a month. Divide the goal by the number of months left.`),
    c('A', 'Raj can save $250 a month toward a $2,000 goal. How many months will it take?', 'monthsToGoal', [2000, 250], 'int', [7, 10, 250], ok => `2,000 ÷ 250 = ${ok} months of saving $250 to reach the goal.`),
    q('A', 'scenario', '“Save money for stuff eventually.” Which fix covers the most SMART checks?', 'Save $40 a week for a $480 bike by June', ['Save more money for stuff very soon', 'Try to spend a bit less on fun things', 'Save money for something important'], 'Only the first option names an item, an amount, a weekly plan and a date.'),
    q('N', 'reasoning', 'A goal needs $600 a month but only $350 is spare. Which response keeps it SMART?', 'Extend the date or lower the amount', ['Keep the plan and hope it works out', 'Use a credit card for the shortfall', 'Drop the deadline so there is no pressure'], 'Changing time or amount keeps the goal achievable and time-bound; the others break a SMART check or add debt.'),
    q('N', 'reasoning', 'Why does “relevant” matter in a SMART goal?', 'Caring keeps you on track', ['Relevant goals earn more interest', 'Banks only accept relevant goals', 'It makes the math simpler'], 'Motivation fades for goals that do not matter to you, so relevance helps you follow through.')
  ]
},
{
  title: 'Short-, Medium- and Long-Term Goals', level: 'Applied', minutes: 8,
  objectives: ['Sort goals into short, medium and long term.', 'Explain why the time horizon shapes how money is held.', 'Recognize that horizons shrink over time.'],
  intro: 'When you need money matters as much as how much you need. Money for next month and money for 30 years from now face different risks, so they belong in different places.',
  sections: [
    {h: 'Three horizons', blocks: [
      {p: 'A **time horizon** is how long until a goal’s money is needed. Planners often group goals roughly like this, though the cut-offs are rules of thumb:'},
      {table: {head: ['Horizon', 'Rough length', 'Examples'], rows: [['Short term', 'Under about 3 years', 'Emergency fund, trip, laptop'], ['Medium term', 'About 3–10 years', 'Car, home deposit, further study'], ['Long term', 'More than about 10 years', 'Retirement, a young child’s college']]}},
      {p: 'The shorter the horizon, the less time money has to recover from a drop in value. That is why short-term money is usually kept in stable places such as savings accounts and CDs, while long-term money can be invested for growth.'}
    ]},
    {h: 'Horizons shrink', blocks: [
      {p: 'A goal’s horizon gets shorter every year. College money for a newborn starts as long-term, then becomes medium-term, then short-term in the last few years. Many plans gradually move money from growth investments to stable ones as the date approaches. Some funds, often called target-date funds, do this shift automatically on a schedule.'},
      chk('Rosa is saving for a home deposit she plans to use in 6 years. Which horizon is this?', 'Medium term', ['Short term', 'Long term', 'No horizon'], ['Short term is usually under about 3 years.', 'Long term is usually more than about 10 years.', 'Any goal with a date has a time horizon.'], 'Six years falls in the roughly 3-to-10-year medium-term range.')
    ]}
  ],
  terms: [['Time horizon', 'How long until the money for a goal is needed.'], ['Short-term goal', 'A goal needed in roughly under 3 years.'], ['Long-term goal', 'A goal needed in roughly more than 10 years.']],
  recap: ['Goals are grouped by when the money is needed.', 'Short horizons call for stability; long ones allow growth.', 'Horizons shrink as goals approach.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which is usually a short-term goal?', 'A trip next summer', ['Retirement at 67', 'College for a newborn', 'Paying off a 30-year mortgage'], 'Next summer is under about three years away, so it is short term.'),
    q('F', 'concept', 'What is a common way to hold money for a short-term goal?', 'A savings account or CD', ['A single risky stock', 'A 30-year bond', 'Collectible sneakers'], 'Short-term money needs stability so it is there when needed.'),
    q('F', 'concept', 'What happens to a goal’s time horizon each year?', 'It gets shorter', ['It gets longer', 'It stays the same', 'It resets to zero'], 'As the date approaches, less time remains, so the horizon shrinks.'),
    q('A', 'scenario', 'A parent starts saving for a newborn’s college. How should this goal be classed today?', 'Long term', ['Short term', 'Medium term', 'It has no horizon'], 'College is roughly 18 years away, well beyond 10 years.'),
    q('A', 'scenario', 'Kim needs $4,000 for tuition in 8 months. Why is a stock fund risky for this money?', 'It could drop right before she pays', ['Stock funds cannot be sold in 8 months', 'Stock funds pay no returns ever', 'Tuition must be paid in stock'], 'Short horizons leave little time to recover from a market drop.'),
    q('A', 'scenario', 'A 60-year-old plans to retire at 65. How has their retirement horizon changed since age 30?', 'It is now five years', ['It is still 35 years long', 'It grew longer with age', 'It no longer matters'], 'With five years left, more of the money must be ready soon, so it needs more stability.'),
    q('N', 'reasoning', 'Why do many plans shift money to stable assets as a goal date nears?', 'Less time to recover', ['Stable assets always earn more', 'Laws require it at a set age', 'Stocks stop trading near goal dates'], 'Near the deadline, a loss may not be recoverable, so protecting the amount matters more than growth.'),
    q('N', 'reasoning', 'Why can long-term money be invested in assets that swing in value?', 'There is time to ride out downturns', ['Long-term money never loses value', 'Swings only affect short-term accounts', 'Investments are guaranteed after 10 years'], 'Over long periods temporary drops have time to recover, though recovery is not guaranteed.')
  ]
},
{
  title: 'Putting a Price and Date on a Goal', level: 'Applied', minutes: 9,
  objectives: ['Estimate the full cost of a goal, including extras.', 'Work out the monthly amount needed.', 'Adjust a long-term goal for inflation.'],
  intro: 'A goal’s sticker price is rarely its full cost. Taxes, fees and rising prices can add more than you expect. Pricing a goal carefully is how you avoid falling short at the finish line.',
  sections: [
    {h: 'Count the full cost', blocks: [
      {p: 'List everything the goal requires. A used car may need tax, registration and insurance; a trip needs travel, lodging, food and spending money. Then add a buffer for surprises, often around 10%.'},
      {calc: {title: 'Worked example: pricing a trip (fictional)', given: ['Flights $420, lodging $360, food $180, activities $90. Trip is 7 months away.'], steps: ['Total: 420 + 360 + 180 + 90 = $1,050.', 'Add a 10% buffer: 1,050 × 1.10 = $1,155.', 'Monthly saving: 1,155 ÷ 7 = $165.'], result: 'Save $165 a month for 7 months.'}}
    ]},
    {h: 'Long goals need inflation', blocks: [
      {p: 'For goals several years away, prices will likely rise. Unit 6 showed how: multiply today’s cost by (1 + inflation) for each year. A $10,000 cost today at 3% a year becomes about $11,593 in 5 years. Use the future price when setting the monthly amount. For goals only a few months away, the sticker price plus a buffer is usually close enough, since prices have little time to change.'},
      chk('A $500 goal is 5 months away. You also expect $50 of extra costs. How much should you save each month?', '$110', ['$100', '$550', '$10'], ['$100 a month covers only the $500 sticker price, not the extras.', '$550 is the full total, not the monthly amount.', '$10 a month would cover only the extra $50.'], 'Full cost is 500 + 50 = $550, and 550 ÷ 5 = $110 a month.')
    ]}
  ],
  terms: [['Full cost', 'The total of all expenses a goal requires, not just its headline price.'], ['Buffer', 'Extra money added to a goal to cover surprises.'], ['Future cost', 'What a goal will likely cost when it arrives, after inflation.']],
  recap: ['Include every cost, plus a buffer.', 'Monthly saving = full cost ÷ months left.', 'Use inflation-adjusted cost for long goals.'],
  sources: [SRC.makingBudget, SRC.compound],
  quiz: [
    q('F', 'concept', 'Why add a buffer to a savings goal?', 'To cover surprise costs', ['To earn more interest', 'To pay bank fees on goals', 'To reduce taxes owed'], 'Unexpected costs are common; a buffer keeps the goal on track.'),
    q('F', 'concept', 'What is a goal’s full cost?', 'Every expense it requires', ['Only the advertised price', 'The price after a discount', 'The cost of the cheapest option'], 'Taxes, fees and related expenses are all part of what you must save.'),
    c('A', 'A goal costs $2,400 and is 8 months away. What is the monthly saving needed?', 'perMonth', [2400, 8], 'usd', [240, 3000, 2400], ok => `2,400 ÷ 8 = ${ok} a month. Divide the full cost by the months left.`),
    c('A', 'A $6,000 goal is 4 years away and prices rise 3% a year. About what will it cost?', 'fv', [6000, 0.03, 4], 'usd', [6720, 6180, 6556], ok => `6,000 × 1.03^4 ≈ ${ok}. Inflation compounds, so do not just add 12%.`),
    q('A', 'scenario', 'Omar budgets $8,000 for a car but forgets tax, registration and insurance. What is the likely result?', 'He will be short when he buys', ['He will have money left over', 'The dealer will pay the extras', 'Insurance is included in the price'], 'Leaving out related costs means the saved amount will not cover the full purchase.'),
    q('A', 'data', 'Costs are $300, $200 and $100, plus a 10% buffer. What is the target?', '$660', ['$600', '$610', '$700'], '300 + 200 + 100 = 600; 600 × 1.10 = $660.'),
    q('N', 'reasoning', 'Why is using today’s price risky for a goal 8 years away?', 'Prices will likely rise', ['Prices always fall over 8 years', 'Banks require future prices', 'Today’s price includes the buffer'], 'Over several years rising prices can leave a target set in today’s dollars too low.'),
    q('N', 'reasoning', 'Why recheck a goal’s cost every year?', 'Prices and plans change over time', ['The law requires it each January', 'Monthly savings must always increase', 'It lowers the interest you earn'], 'Updating the cost keeps the monthly amount realistic as prices and needs shift.')
  ]
},
{
  title: 'Prioritizing Competing Goals', level: 'Applied', minutes: 9,
  objectives: ['Rank goals by urgency and importance.', 'Explain a common order for financial priorities.', 'Split savings between several goals.'],
  intro: 'Most people have more goals than money. Deciding which comes first is one of the most important money skills. A simple ranking avoids spreading savings so thin that nothing gets done.',
  sections: [
    {h: 'A common order', blocks: [
      {p: 'There is no single right order, but many guides suggest a sequence like this: cover essentials, build a starter emergency fund, take any free employer retirement match, pay down high-interest debt, then save for other goals and invest for the long term. The logic is to deal first with what protects you or costs the most.'},
      {list: ['Essentials: housing, food, utilities, minimum debt payments.', 'Starter emergency fund for surprises.', 'Free money such as an employer match (Unit 9).', 'High-interest debt, such as credit cards.', 'Medium- and long-term goals.']}
    ]},
    {h: 'Splitting money between goals', blocks: [
      {p: 'You do not have to finish one goal before starting another. Many people split savings, for example 50% to the emergency fund, 30% to debt and 20% to a trip, then change the split as goals are reached.'},
      {calc: {title: 'Worked example: splitting $400 a month (fictional)', given: ['Ana saves $400 a month: 50% emergency fund, 30% extra debt payment, 20% trip.'], steps: ['Emergency fund: 400 × 0.50 = $200.', 'Debt: 400 × 0.30 = $120.', 'Trip: 400 × 0.20 = $80.'], result: '$200 + $120 + $80 = $400 each month.'}},
      chk('Which usually comes before saving for a vacation?', 'Paying down a 24% credit card', ['Buying a newer phone', 'Upgrading a car early', 'Starting a collectibles hobby'], ['A phone upgrade is a want with no urgent cost.', 'An early car upgrade is a want, not a protection.', 'A new hobby is optional and can wait.'], 'High-interest debt grows quickly, so paying it down often beats saving for wants.')
    ]}
  ],
  terms: [['Priority', 'A goal’s place in the order of what to fund first.'], ['Starter emergency fund', 'A small first cushion built before other goals.'], ['Split', 'Dividing monthly savings among several goals.']],
  recap: ['Fund what protects you or costs most first.', 'High-interest debt usually outranks wants.', 'Savings can be split and rebalanced as goals change.'],
  sources: [SRC.emergencyGuide, SRC.cfpbBudget],
  quiz: [
    q('F', 'concept', 'Why do many guides put high-interest debt early in the order?', 'It grows quickly and costs a lot', ['It is the easiest goal to forget', 'Lenders give rewards for early payment', 'It is always tax-deductible'], 'High interest compounds fast, so reducing it saves more than most savings earn.'),
    q('F', 'concept', 'What usually comes first in a list of financial priorities?', 'Covering essential costs', ['Buying investments', 'Planning a vacation', 'Upgrading electronics'], 'Housing, food and utilities must be covered before other goals.'),
    c('A', 'Leo saves $500 a month and puts 40% toward his emergency fund. How much is that?', 'share', [500, 40], 'usd', [40, 300, 460], ok => `40% × 500 = 0.40 × 500 = ${ok} to the emergency fund.`),
    q('A', 'scenario', 'Jia has no emergency savings and wants to invest everything in stocks. What is a sensible change?', 'Build a starter emergency fund first', ['Borrow more to invest faster', 'Skip savings until stocks rise', 'Put emergency costs on a card'], 'Without a cushion, a surprise bill could force her to sell investments at a bad time or borrow.'),
    q('A', 'scenario', 'Theo splits $300 evenly among three goals. One goal is a debt at 25% interest. What might improve the plan?', 'Send more to the high-interest debt', ['Split it among five goals instead', 'Stop paying the debt for now', 'Move all money into a trip fund'], 'Shifting money toward the costliest debt reduces interest and frees cash sooner.'),
    q('A', 'data', 'A plan sends $150 to debt, $100 to savings and $50 to a trip. What share goes to debt?', '50%', ['15%', '33%', '150%'], '150 ÷ (150 + 100 + 50) = 150 ÷ 300 = 50%.'),
    q('N', 'reasoning', 'Why is there no single correct order of goals for everyone?', 'Situations, risks and values differ', ['Banks set a different order each year', 'The order is decided by tax law', 'All goals always have the same urgency'], 'A common order is a guide; job security, family needs and debts change what comes first.'),
    q('N', 'reasoning', 'Why might someone pay extra on debt and save at the same time?', 'It keeps a cushion while cutting interest', ['Saving is always better than paying debt', 'Lenders require a savings account', 'Debt payments are optional'], 'Holding some savings prevents new borrowing for emergencies while extra payments reduce costly debt.')
  ]
},
{
  title: 'Time Horizon and Risk', level: 'Applied', minutes: 9,
  objectives: ['Explain why time horizon affects how much risk fits.', 'Describe volatility and the chance of a loss when money is needed.', 'Match a horizon to a reasonable mix of assets.'],
  intro: 'Investments that can grow more also tend to swing more. Whether that swing is a problem depends on when you need the money. This lesson links time horizon to the risk–return trade-off from Unit 1.',
  sections: [
    {h: 'Risk you can wait out', blocks: [
      {p: 'Stocks have historically offered higher long-run returns than cash or bonds, but with larger ups and downs, called **volatility**. A fall of 20% or more in a year has happened many times. If you need the money next year, that fall could be permanent for you. If you need it in 25 years, you have time for prices to recover, though recovery is never guaranteed.'},
      {p: 'The SEC’s guidance on asset allocation makes the same point: your time horizon and your risk tolerance are the main factors in how you divide money among stocks, bonds and cash.'}
    ]},
    {h: 'Matching mix to horizon', blocks: [
      {table: {head: ['Horizon', 'Illustrative mix (not advice)', 'Reason'], rows: [['Under 3 years', 'Mostly cash and short-term savings', 'Little time to recover from drops'], ['3–10 years', 'A blend of bonds, stocks and cash', 'Balance growth and stability'], ['10+ years', 'Mostly diversified stocks, some bonds', 'Time to ride out volatility']]}},
      chk('Ella needs $5,000 in 6 months for school fees. Which holding fits best?', 'A high-yield savings account', ['A stock index fund', 'A single tech stock', 'A long-term bond fund'], ['A stock fund can fall sharply within six months.', 'One stock is even more volatile than a fund.', 'Long-term bond prices can fall when rates rise.'], 'Money needed in six months should be stable and available, even if it earns less.')
    ]}
  ],
  terms: [['Volatility', 'How much an investment’s value moves up and down.'], ['Risk tolerance', 'How much ups and downs you can accept, financially and emotionally.'], ['Asset allocation', 'How money is divided among stocks, bonds and cash.']],
  recap: ['Higher expected returns come with more volatility.', 'Longer horizons allow more time to recover from drops.', 'Allocation depends on horizon and risk tolerance.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is volatility?', 'How much a value moves up and down', ['The yearly fee on a fund', 'A guaranteed rate of return', 'The interest charged on a loan'], 'Volatility describes the size of price swings.'),
    q('F', 'concept', 'According to SEC guidance, which two factors most shape asset allocation?', 'Time horizon and risk tolerance', ['Age of the bank and its location', 'Current news and social media', 'A friend’s choices and returns'], 'Investor.gov highlights time horizon and risk tolerance as the key factors.'),
    q('F', 'concept', 'Why can long-term investors hold more stocks?', 'They have time to recover from drops', ['Stocks never fall over long periods', 'Long-term stocks pay fixed interest', 'Stocks are insured by the FDIC'], 'Time allows recovery from downturns, though it is not guaranteed.'),
    q('A', 'scenario', 'A 22-year-old saving for retirement panics and sells after a 15% market drop. What did the drop cost her in the long run?', 'It made a temporary drop permanent', ['Nothing, since selling always protects money', 'It doubled her retirement savings', 'It removed all future risk forever'], 'With decades to go, selling turned a temporary decline into a permanent loss.'),
    q('A', 'scenario', 'Sam needs $20,000 for a home deposit in 4 years. Which approach fits a medium horizon?', 'A blend of stability and growth', ['All money in one volatile stock', 'All money in a 30-year bond', 'Cash under the mattress'], 'A medium horizon balances some growth with protection against a big drop near the date.'),
    q('A', 'scenario', 'Two investors hold the same stock fund. One needs the money in 1 year, one in 20 years. Who faces more risk from a crash?', 'The investor who needs it in 1 year', ['The investor who needs it in 20 years', 'Both face exactly the same risk', 'Neither, because funds cannot crash'], 'Same holding, different horizon: the one-year investor may have to sell during the drop.'),
    q('N', 'reasoning', 'Why does a plan’s risk level usually fall as a goal date approaches?', 'A late loss may not be recoverable', ['Returns rise automatically near the date', 'Risk tolerance always increases with age', 'Funds close near goal dates'], 'Near the deadline there is no time to recover, so protecting the amount matters more.'),
    q('N', 'reasoning', 'Why are the mixes in this lesson labeled illustrative, not advice?', 'The right mix depends on each person', ['Mixes are illegal to suggest', 'Every investor must hold the same mix', 'Allocation has no effect on results'], 'Income, goals and comfort with risk differ, so no single mix fits everyone.')
  ]
},
{
  title: 'Matching Accounts to Goals', level: 'Applied', minutes: 9,
  objectives: ['Match goals with suitable account types.', 'Compare liquidity, safety and growth.', 'Explain why one account rarely fits every goal.'],
  intro: 'Different accounts are built for different jobs. A checking account handles bills, a savings account holds an emergency fund, and investment and retirement accounts aim for growth. Putting each goal in the right place makes plans work.',
  sections: [
    {h: 'Three qualities', blocks: [
      {p: 'Compare accounts on three qualities. **Liquidity** is how quickly you can get money without losing value. **Safety** is how stable the value is (insured bank deposits are very safe up to the limit). **Growth potential** is how much it may earn over time. No account is best at all three.'},
      {table: {head: ['Account', 'Liquidity', 'Safety', 'Growth'], rows: [['Checking', 'Very high', 'High (insured)', 'Very low'], ['Savings / high-yield savings', 'High', 'High (insured)', 'Low'], ['CD', 'Lower until maturity', 'High (insured)', 'Low to moderate'], ['Brokerage (stocks, funds)', 'High, but value varies', 'Not insured against losses', 'Higher, with volatility'], ['Retirement account', 'Limited before retirement age', 'Depends on investments', 'Higher, with tax benefits']]}}
    ]},
    {h: 'Putting goals in place', blocks: [
      {p: 'An emergency fund fits a savings account: liquid and safe. A known purchase in 18 months might suit a CD that matures just before it. Retirement fits a retirement account (Unit 9), where tax benefits help growth. A goal 10 years away that is not retirement may fit a regular brokerage account with diversified funds.'},
      chk('Which account best fits an emergency fund?', 'An insured savings account', ['A CD locked for five years', 'A single company’s stock', 'A retirement account'], ['A five-year CD may charge a penalty if you need the money early.', 'A stock can fall just when an emergency hits.', 'Retirement accounts often limit or penalize early withdrawals.'], 'Emergency money must be both safe and quickly available.')
    ]}
  ],
  terms: [['Liquidity', 'How quickly money can be accessed without losing value.'], ['Growth potential', 'How much an account may earn over time.'], ['Brokerage account', 'An account for buying and selling investments such as stocks and funds.']],
  recap: ['Accounts trade off liquidity, safety and growth.', 'Short-term goals suit insured, liquid accounts.', 'Long-term goals suit investment and retirement accounts.'],
  sources: [SRC.cds, SRC.emergencyGuide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is liquidity?', 'How fast money can be used', ['How much interest an account earns', 'How risky an investment is', 'How many accounts you own'], 'Liquid money can be accessed fast without losing value.'),
    q('F', 'concept', 'Which account usually has the highest growth potential, with volatility?', 'A brokerage account holding stock funds', ['A checking account at a local bank', 'An insured savings account at a bank', 'A cash envelope kept at home'], 'Stock investments aim for growth but can rise and fall in value.'),
    q('F', 'concept', 'Are investments in a brokerage account insured against market losses?', 'No', ['Yes, by the FDIC', 'Yes, by the Federal Reserve', 'Only if the account is large'], 'FDIC insurance covers bank deposits, not market losses on investments.'),
    q('A', 'scenario', 'Nora will pay a $3,000 fee in 12 months and wants a bit more interest than savings. What could fit?', 'A 12-month CD', ['A 5-year CD', 'A single growth stock', 'A retirement account'], 'A CD that matures when the money is needed adds interest without early-withdrawal penalties.'),
    q('A', 'scenario', 'Jay keeps his 30-year retirement savings in checking. What is the main drawback?', 'It barely grows', ['It is not liquid enough', 'It is too volatile', 'It is not insured'], 'Checking is liquid and safe but offers little growth, so inflation erodes it over decades.'),
    q('A', 'scenario', 'Lia wants to buy a car in 2 years and also save for retirement. What is a sensible setup?', 'Separate accounts for each goal', ['One account for both goals', 'All in a 10-year CD', 'All in a single stock'], 'Different horizons need different accounts so each goal’s money matches its timing.'),
    q('N', 'reasoning', 'Why does no single account work best for every goal?', 'Qualities trade off', ['Banks limit customers to one goal', 'Laws require one account per goal', 'All accounts earn the same'], 'Gaining growth usually means giving up some safety or liquidity, so each goal needs the right balance.'),
    q('N', 'reasoning', 'Why might an early-withdrawal penalty be acceptable on a CD for a planned purchase?', 'It is avoided if the CD matures in time', ['Penalties are always refunded', 'CDs have no penalties', 'Penalties raise the interest earned'], 'Matching the CD’s maturity to the purchase date means you never need to withdraw early.')
  ]
},
{
  title: 'Saving Automatically and Tracking Progress', level: 'Applied', minutes: 8,
  objectives: ['Explain how automatic transfers support goals.', 'Track progress as a percentage of a goal.', 'Respond when you fall behind.'],
  intro: 'The best plan fails if saving depends on remembering each month. Automating transfers and checking progress regularly turn goals into habits that keep working even on busy or tempting months.',
  sections: [
    {h: 'Pay yourself first', blocks: [
      {p: '**Pay yourself first** means moving savings out on payday, before spending. An **automatic transfer** from checking to savings, or a split direct deposit, does it for you. The CFPB suggests automatic transfers because they remove the need to decide each time.'},
      {p: 'Separate savings accounts, or named “buckets” within one account, make it easy to see each goal’s balance and to avoid spending goal money by mistake. Start small if needed: even $20 a week builds the habit, and the amount can rise with each raise. Schedule transfers for the day after payday so the money moves before anything else is bought.'}
    ]},
    {h: 'Check and adjust', blocks: [
      {calc: {title: 'Worked example: progress check (fictional)', given: ['Goal: $2,400 in 12 months ($200 a month). After 5 months Ivy has $800.'], steps: ['Planned by now: 200 × 5 = $1,000.', 'Progress: 800 ÷ 2,400 = 33%; planned was 1,000 ÷ 2,400 ≈ 42%.', 'Shortfall: $200. Remaining 7 months need (2,400 − 800) ÷ 7 ≈ $229 a month.'], result: 'Ivy is behind and can raise her transfer to about $229 or move the date.'}},
      chk('A goal is $1,000. You have saved $250. What percent is complete?', '25%', ['250%', '75%', '2.5%'], ['250% treats the saved amount as a share of $100.', '75% is the part still to go.', '2.5% divides by 10,000 instead of 1,000.'], '250 ÷ 1,000 = 0.25, which means 25% of the goal is complete.')
    ]}
  ],
  terms: [['Pay yourself first', 'Saving on payday before spending on other things.'], ['Automatic transfer', 'A scheduled move of money from one account to another.'], ['Progress rate', 'The share of a goal already saved.']],
  recap: ['Automate saving so it happens without effort.', 'Track saved ÷ goal and compare with plan.', 'If behind, raise the amount or move the date.'],
  sources: [SRC.cfpbBudget, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'Which habit is called paying yourself first?', 'Save on payday before spending', ['Buy what you want first', 'Pay all bills before saving', 'Give yourself a raise'], 'Moving savings out first ensures it happens before money is spent elsewhere.'),
    q('F', 'concept', 'Why do automatic transfers help?', 'Saving happens without remembering', ['They earn higher interest rates', 'They avoid all bank fees', 'They make goals smaller'], 'Automation removes the monthly decision, so saving is consistent.'),
    c('A', 'A goal is $3,000 and $1,200 is saved. What percent is complete?', 'pctOf', [1200, 3000], 'pct1', [25, 60, 2.5], ok => `1,200 ÷ 3,000 = 0.4, so ${ok} of the goal is saved.`),
    c('A', 'You need $1,800 more and have 6 months left. What must you save monthly now?', 'perMonth', [1800, 6], 'usd', [1800, 3000, 360], ok => `1,800 ÷ 6 = ${ok} a month for the remaining six months.`),
    q('A', 'scenario', 'Max often spends money meant for his trip because it sits in checking. What simple change helps?', 'Move it to a separate savings account', ['Keep it in checking and try harder', 'Withdraw it all as cash', 'Spend it now and save later'], 'A separate account keeps goal money out of everyday spending.'),
    q('A', 'scenario', 'After 3 of 10 months, Pia has saved 20% of a goal. Is she on track for an even pace?', 'No, an even pace would be 30%', ['Yes, 20% is ahead of plan', 'Yes, any progress is on track', 'No, she should have 3%'], 'An even pace after 3 of 10 months is 30%; she is behind.'),
    q('N', 'reasoning', 'Why is it useful to recalculate the monthly amount after falling behind?', 'It sets a realistic new target', ['It cancels missed months', 'It lowers the goal automatically', 'It increases bank interest'], 'Dividing the remaining amount by remaining months gives a realistic new target.'),
    q('N', 'reasoning', 'Why can named savings buckets improve results?', 'Progress is easy to see', ['They earn guaranteed returns', 'They remove the need to save', 'They are required by law'], 'Seeing each balance helps you notice shortfalls and avoid using one goal’s money for another.')
  ]
},
{
  title: 'When Goals or Life Change', level: 'Analytical', minutes: 9,
  objectives: ['Decide how to adjust goals after a life change.', 'Weigh pausing, shrinking or delaying a goal.', 'Explain why plans should be reviewed regularly.'],
  intro: 'Jobs change, families grow, prices jump and priorities shift. A goal set two years ago may no longer fit. Good planning is not sticking rigidly to the original plan; it is adjusting thoughtfully.',
  sections: [
    {h: 'Common changes and responses', blocks: [
      {table: {head: ['Change', 'Possible response'], rows: [['Income falls', 'Pause or shrink lower-priority goals; protect essentials and the emergency fund'], ['Income rises', 'Raise savings before spending rises (avoid lifestyle creep)'], ['A big surprise cost', 'Use the emergency fund, then rebuild it first'], ['Priorities change', 'Retire old goals and redirect their savings'], ['Prices rise', 'Re-price goals and adjust monthly amounts']]}},
      {p: '**Lifestyle creep** is when spending rises to match each raise, leaving savings unchanged. Directing part of every raise to goals keeps progress going.'}
    ]},
    {h: 'Review on a schedule', blocks: [
      {p: 'Many people review goals once or twice a year and after any big life event, such as a new job, a move or a new child. A review checks costs, dates, progress and whether each goal still matters. The SEC suggests rebalancing investments on a similar schedule, so the two reviews can happen together. Writing down what changed and why makes the next review faster.'},
      chk('Kofi gets a 10% raise. What helps avoid lifestyle creep?', 'Send part of the raise to his goals', ['Spend it all on upgrades', 'Ignore it until next year', 'Cancel his emergency fund'], ['Spending all of it leaves savings unchanged, which is lifestyle creep.', 'Ignoring it usually means it gets spent anyway.', 'An emergency fund still matters after a raise.'], 'Directing part of each raise to goals lets income growth speed up progress.')
    ]}
  ],
  terms: [['Lifestyle creep', 'Spending rising as income rises, so savings do not grow.'], ['Goal review', 'A regular check of costs, dates, progress and priorities.'], ['Rebuild', 'Refilling a fund after it has been used.']],
  recap: ['Adjust goals after life changes instead of abandoning them.', 'Protect essentials and the emergency fund first.', 'Review goals regularly and after big events.'],
  sources: [SRC.guide, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'Which pattern is called lifestyle creep?', 'Spending rising with each raise', ['Savings growing faster than pay', 'Prices falling over time', 'A goal getting closer each month'], 'When spending grows to match income, savings do not improve.'),
    q('F', 'concept', 'When should goals be reviewed?', 'Regularly and after big life events', ['Only when a goal is reached', 'Never once they are set', 'Every day'], 'Scheduled reviews plus checks after changes keep plans realistic.'),
    q('F', 'concept', 'After using the emergency fund, what should usually happen next?', 'Rebuild it', ['Close the account', 'Invest the rest in stocks', 'Take a loan to replace it'], 'The fund must be refilled so it is ready for the next surprise.'),
    q('A', 'scenario', 'Ruth’s hours are cut and her income falls 25%. Which response protects her most?', 'Cover essentials, pause extras', ['Keep all goals and use credit cards', 'Stop paying rent to keep saving', 'Invest her emergency fund for growth'], 'Protecting essentials and her cushion avoids new debt during a tight period.'),
    q('A', 'scenario', 'Ian decides he no longer wants the boat he was saving for. What is a sensible move?', 'Redirect that money to other goals', ['Keep saving for the boat anyway', 'Spend the savings right away', 'Close all his savings accounts'], 'Retiring an outdated goal frees its savings for priorities that still matter.'),
    q('A', 'scenario', 'Tuition for a goal rose 8% since it was set. What should the plan do?', 'Re-price it and adjust savings', ['Ignore the rise', 'Lower the monthly saving', 'Move the date earlier'], 'Updating the cost keeps the monthly amount high enough to reach the goal.'),
    q('N', 'reasoning', 'Why might shrinking a goal be better than abandoning it after a setback?', 'The habit survives', ['Smaller goals earn more interest', 'Abandoned goals are taxed', 'Goals cannot be restarted'], 'Saving a little keeps the habit and some progress, which is easier to scale back up later.'),
    q('N', 'reasoning', 'Why link goal reviews with investment rebalancing?', 'Both depend on dates, amounts and risk', ['Banks require them on the same day', 'Rebalancing cancels goal reviews', 'Goals have nothing to do with investments'], 'Changing goals change the right investment mix, so reviewing them together keeps plans consistent.')
  ]
},
{
  title: 'Building Your Goal Plan', level: 'Analytical', minutes: 10,
  objectives: ['Combine pricing, timing, priority and accounts into one plan.', 'Check that a plan fits monthly income.', 'Evaluate a sample plan and improve it.'],
  intro: 'This lesson puts the unit together. You will build a goal plan that lists each goal’s cost, date, monthly amount, priority and account, then test whether it fits.',
  sections: [
    {h: 'A sample plan', blocks: [
      {table: {head: ['Goal', 'Cost', 'Months', 'Monthly', 'Account'], rows: [['Starter emergency fund', '$1,500', '10', '$150', 'Savings'], ['Laptop', '$900', '9', '$100', 'Savings bucket'], ['Car deposit', '$3,600', '36', '$100', 'CD ladder or savings'], ['Retirement', 'Long term', 'Ongoing', '$150', 'Retirement account']]}},
      {p: 'Total monthly saving: 150 + 100 + 100 + 150 = $500. The plan works only if $500 fits after essentials and minimum debt payments. If it does not, extend dates, shrink lower-priority goals or find more income.'}
    ]},
    {h: 'Stress-testing the plan', blocks: [
      {p: 'Ask what happens if something goes wrong. If income fell by 20%, which goals would pause? If the car cost 10% more, how much later would it arrive? A plan that already answers these questions is easier to stick with.'},
      {calc: {title: 'Worked example: does it fit? (fictional)', given: ['Take-home pay $3,200; essentials and minimum payments $2,500; flexible spending $400.'], steps: ['Left for goals: 3,200 − 2,500 − 400 = $300.', 'Plan needs $500, so it is $200 short.', 'Fix: extend the laptop to 18 months ($50) and the car to 72 months ($50), saving $100; trim flexible spending by $100.'], result: 'Adjusted plan: $300 a month in goals plus $100 less spending closes the gap.'}},
      chk('A plan needs $650 a month for goals, but only $500 is left after costs. What is the best first step?', 'Extend dates or trim lower-priority goals', ['Use a credit card for the gap', 'Skip the emergency fund forever', 'Ignore the gap and hope'], ['Borrowing to save usually costs more than the savings earn.', 'Dropping the cushion leaves every other goal exposed.', 'An unfunded gap means goals will miss their dates.'], 'Adjusting time or scope keeps the plan realistic without new debt.')
    ]}
  ],
  terms: [['Goal plan', 'A list of goals with cost, date, monthly amount, priority and account.'], ['Stress test', 'Checking how a plan holds up if things go wrong.'], ['Shortfall', 'The gap between what a plan needs and what is available.']],
  recap: ['A goal plan lists cost, date, monthly amount, priority and account.', 'The total must fit after essentials and minimum payments.', 'Stress-test the plan and adjust before problems arrive.'],
  sources: [SRC.cfpbBudget, SRC.alloc, SRC.emergencyGuide],
  quiz: [
    q('F', 'concept', 'Which item belongs in a goal plan?', 'The monthly amount for each goal', ['Your favorite stock tips', 'A list of past purchases', 'Friends’ account balances'], 'A plan lists each goal’s cost, date, monthly saving, priority and account.'),
    q('F', 'concept', 'What is a stress test of a plan?', 'Checking how it holds up if things go wrong', ['A test of the bank’s computer system', 'A medical test for money stress', 'A check of last year’s returns'], 'Asking “what if income falls or costs rise?” shows where the plan is fragile.'),
    q('A', 'data', 'Goals need $120, $80, $200 and $100 a month. What is the total?', '$500', ['$400', '$420', '$520'], '120 + 80 + 200 + 100 = $500 a month across all four goals.'),
    c('A', 'Take-home pay is $2,800, essentials $2,100 and flexible spending $350. How much is left for goals?', 'sum', [2800, -2100, -350], 'usd', [700, 1050, 2450], ok => `2,800 − 2,100 − 350 = ${ok} left each month for goals.`),
    q('A', 'scenario', 'A plan is $150 short each month. Which change avoids new debt?', 'Stretch a lower-priority goal’s date', ['Borrow $150 monthly', 'Stop minimum debt payments', 'Spend from the emergency fund monthly'], 'Extending a less urgent goal lowers its monthly need without borrowing.'),
    q('A', 'scenario', 'If income fell 20%, Hana’s plan would pause the trip fund and keep essentials and emergency savings. What does this show?', 'She set priorities early', ['Her plan is too large', 'She has no emergency fund', 'She should borrow instead'], 'Deciding ahead which goals pause makes a setback easier to handle.'),
    q('N', 'reasoning', 'Why should retirement saving often continue even when shorter goals compete?', 'Early compounding is hard to replace', ['Retirement goals are always smaller', 'Short goals do not matter', 'Retirement accounts never lose value'], 'Compounding rewards time, so pausing retirement for long can cost far more later.'),
    q('N', 'reasoning', 'What makes a goal plan more likely to succeed over years?', 'Automation plus regular reviews', ['Setting it once and never checking', 'Choosing the riskiest investments', 'Keeping goals secret from yourself'], 'Automatic saving keeps progress steady, and reviews keep costs, dates and priorities current.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is a financial goal, not a wish?', 'Save $1,200 for a bike by July', ['Someday I would like a bike', 'Bikes would make life easier', 'I hope to afford nice things'], 'Only the first names an amount and a date.'),
  x(1, 'N', 'reasoning', 'How do clear goals help with spending decisions?', 'They show what each purchase displaces', ['They raise your income automatically', 'They remove the need for a budget', 'They make every purchase affordable'], 'Knowing your goals makes trade-offs visible when tempted to spend.'),
  x(2, 'F', 'concept', 'Which SMART letter means the goal has a deadline?', 'T', ['S', 'M', 'R'], 'T stands for time-bound: there is a date to reach the goal.'),
  xc(2, 'A', 'A $2,700 goal is 9 months away. What is the monthly saving needed?', 'perMonth', [2700, 9], 'usd', [270, 2700, 3000], ok => `2,700 ÷ 9 = ${ok} a month. Divide the goal by the months left.`),
  x(3, 'A', 'scenario', 'Which goal is medium term?', 'A home deposit in 5 years', ['An emergency fund kept ready', 'Retirement in 35 years', 'A concert next month'], 'Five years sits in the roughly 3-to-10-year range.'),
  x(3, 'N', 'reasoning', 'A college fund started at birth is now 2 years from use. How should its handling change?', 'Shift toward stable holdings', ['Shift toward riskier holdings', 'No change is needed', 'Spend it early'], 'With little time left, protecting the amount matters more than growth.'),
  x(4, 'A', 'data', 'A goal’s items cost $400, $350 and $250, plus a 10% buffer. What is the target?', '$1,100', ['$1,000', '$1,010', '$1,250'], '400 + 350 + 250 = 1,000; 1,000 × 1.10 = $1,100.'),
  xc(4, 'A', 'A $12,000 goal is 3 years away with 4% yearly inflation. About what will it cost?', 'fv', [12000, 0.04, 3], 'usd', [13440, 12480, 12000], ok => `12,000 × 1.04^3 ≈ ${ok}. Using today’s price would leave the goal short.`),
  x(5, 'F', 'concept', 'Which should usually be funded before a new TV?', 'A starter emergency fund', ['A second streaming service', 'A designer jacket', 'A faster game console'], 'A cushion protects against surprises; a TV is a want that can wait.'),
  xc(5, 'A', 'Ana saves $600 a month and sends 25% to extra debt payments. How much is that?', 'share', [600, 25], 'usd', [25, 450, 240], ok => `25% × 600 = 0.25 × 600 = ${ok} toward extra debt payments.`),
  x(6, 'A', 'scenario', 'Money for a wedding in 10 months is in a stock fund. What is the main risk?', 'A drop just before it is needed', ['Earning too much interest', 'The fund cannot be sold', 'Inflation raising its value'], 'Short horizons leave little time to recover from a market fall.'),
  x(6, 'N', 'reasoning', 'Why can the same investment be suitable for one goal and unsuitable for another?', 'Goals have different time horizons', ['Investments change type each year', 'Only one goal can be invested', 'Banks decide suitability'], 'Volatility matters more when money is needed soon.'),
  x(7, 'F', 'concept', 'Which quality does a CD give up until maturity?', 'Some liquidity', ['All safety', 'All interest', 'Its insurance'], 'Withdrawing before maturity can bring a penalty, so access is limited.'),
  x(7, 'A', 'scenario', 'Which account fits money for a goal 15 years away that is not retirement?', 'A brokerage account', ['A checking account', 'A 6-month CD', 'Cash kept in a wallet at home'], 'A long horizon allows growth investments, which a brokerage account can hold.'),
  xc(8, 'A', 'You have saved $900 of a $3,600 goal. What percent is complete?', 'pctOf', [900, 3600], 'pct1', [75, 2.5, 40], ok => `900 ÷ 3,600 = 0.25, so ${ok} of the goal is complete.`),
  x(8, 'A', 'scenario', 'Halfway through a 12-month plan, Teo has 30% of his goal. What should he do?', 'Save more or move the date', ['Nothing, he is ahead', 'Abandon the goal', 'Borrow the difference today'], 'He should be near 50%. Recalculating keeps the goal reachable.'),
  x(9, 'F', 'concept', 'Zara’s raise goes entirely to nicer dinners and clothes. What is this?', 'Lifestyle creep', ['Paying yourself first', 'A stress test', 'Rebalancing'], 'Spending rising with income, leaving savings flat, is lifestyle creep.'),
  x(9, 'N', 'reasoning', 'Why protect the emergency fund when income drops?', 'It prevents borrowing for surprises', ['It earns the most interest', 'It is required by employers', 'It cannot be used in a downturn'], 'Keeping the cushion avoids high-cost debt during a tight period.'),
  x(10, 'N', 'reasoning', 'A plan needs more each month than is available. Which is the soundest fix?', 'Adjust dates and priorities', ['Fund the gap with card debt', 'Skip essentials for a while', 'Delete the emergency goal'], 'Changing timing or scope keeps the plan realistic and avoids costly debt.'),
  x(0, 'N', 'reasoning', 'Which combination best describes a solid goal plan?', 'Priced goals, right accounts, automatic saving', ['One account for everything and no dates', 'Only long-term goals in cash', 'Goals set once and never reviewed'], 'Clear costs and dates, matching accounts and automation together make goals reachable.')
];

module.exports = {unit: 6, tier: 'compact', status: 'complete', title: 'Financial Goals and Time Horizons', lessons, exam, sources: SRC};
