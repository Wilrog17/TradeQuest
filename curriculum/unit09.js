/* Unit 9: Retirement Accounts and Long-Term Planning (compact tier).
   Time-sensitive facts (checked 2026-12-10, IRS IR-2025-111 and IRS retirement topics):
   - 2026 401(k) elective deferral limit $24,500; catch-up for ages 50+ $8,000; higher catch-up for ages 60-63 $11,250.
   - 2026 IRA contribution limit $7,500 across all traditional and Roth IRAs; catch-up for ages 50+ $1,100.
   - Withdrawals before age 59½ generally owe a 10% additional tax unless an exception applies.
   - Roth IRAs have income limits for contributing; traditional IRA deductions can be limited for people covered by a workplace plan.
   These limits change most years; update this header and the lessons when the IRS announces new figures.
   Salaries, balances, matches and returns in examples are fictional. Growth examples assume a steady yearly return, which
   real investments do not deliver. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('irs2026', 'iraLimits', 'iras', 'k401', 'compound', 'alloc', 'fundFees', 'guide');

const lessons = [
{
  title: 'Why Plan for Retirement Early', level: 'Foundational', minutes: 8,
  objectives: ['Explain why retirement needs its own plan.', 'Describe how a long horizon helps compounding.', 'Name the main sources of retirement income.'],
  intro: 'Retirement may be decades away, yet it is often the largest goal a person ever funds. Paychecks stop, but bills do not. Planning early gives your money the one thing that is hard to buy later: time to grow.',
  sections: [
    {h: 'A long goal with a big price', blocks: [
      {p: 'Retirement can last twenty or thirty years. During that time, income usually comes from a mix of sources: **Social Security** or a similar public pension, **workplace plans** such as a 401(k), **personal savings** such as an IRA, and sometimes part-time work. Public benefits help, but they are generally not designed to replace a full paycheck, so personal saving fills the gap.'},
      {p: 'Because the goal is so far away, it is easy to postpone. But the further away a goal is, the more work compounding can do. Money invested in your twenties has four decades or more to grow, and growth earned in early years keeps earning in later years.'},
      {table: {head: ['Source', 'Who funds it', 'Typical role'], rows: [['Social Security', 'Payroll taxes', 'A base level of income'], ['Workplace plan (401(k))', 'You, often with employer help', 'A main savings engine'], ['IRA', 'You', 'Extra tax-advantaged savings'], ['Taxable savings', 'You', 'Flexible money for any goal']]}}
    ]},
    {h: 'The cost of waiting', blocks: [
      {p: 'Starting late is possible, but it means saving much more each year to reach the same target. Early, small, steady contributions often beat later, larger ones because the early money has more years to compound.'},
      {p: 'For example, saving $3,000 a year from age 25 to 65 at a steady 7% a year grows to about $598,905, while starting at 35 gives about $283,382. Real returns vary and are never guaranteed; a steady rate is used only to compare choices.'},
      chk('Why does money saved at 25 usually grow more than the same amount saved at 45?', 'It has more years to compound', ['Younger savers earn higher rates', 'Accounts pay bonuses to young people', 'Taxes are lower before 30'], ['Account rates do not depend on the saver’s age.', 'No standard account pays an age bonus.', 'Tax rates depend on income, not on age.'], 'Time is the key input: twenty extra years of growth on growth can multiply the original amount.')
    ]}
  ],
  terms: [['Retirement plan', 'A strategy and set of accounts for funding life after work.'], ['Social Security', 'A U.S. public program that pays benefits funded by payroll taxes.'], ['Time horizon', 'How long until money is needed.']],
  recap: ['Retirement can last decades and needs its own savings plan.', 'Income usually comes from several sources, not just one.', 'Starting early lets compounding do more of the work.'],
  sources: [SRC.compound, SRC.k401],
  quiz: [
    q('F', 'concept', 'Which is usually a source of retirement income in the U.S.?', 'Social Security', ['A credit card limit', 'A car loan', 'A checking overdraft'], 'Social Security pays benefits funded by payroll taxes and forms a base for many retirees.'),
    q('F', 'concept', 'Why does retirement need its own savings plan?', 'Paychecks stop but bills continue', ['Retirement costs nothing', 'Employers pay all retirement costs', 'Savings are not allowed after 60'], 'Once work income ends, savings and benefits must cover living costs for many years.'),
    q('F', 'concept', 'What gives early retirement savers the biggest advantage?', 'Time', ['Luck', 'Higher fees', 'A bigger tax bill'], 'More years let growth build on earlier growth, which is the heart of compounding.'),
    q('A', 'scenario', 'Kai, 24, thinks retirement saving can wait until 40. What is the main trade-off?', 'He must save far more later', ['He will pay no taxes later', 'He will get a bigger match later', 'Nothing changes at all'], 'Skipping sixteen years of growth means larger yearly contributions are needed to catch up.'),
    q('A', 'scenario', 'Rosa expects Social Security to cover all her costs. What should she know?', 'It covers only part', ['It pays double her salary', 'It is only for people under 30', 'It replaces every expense'], 'Public benefits are generally designed to replace part of earnings, so personal savings fill the gap.'),
    q('A', 'scenario', 'Which person is likely to need the most yearly saving to reach the same goal?', 'One who starts at 50', ['One who starts at 22', 'One who starts at 30', 'One who starts at 35'], 'The later the start, the fewer years compounding has, so each year must carry more of the load.'),
    q('N', 'reasoning', 'Why can a small amount saved early beat a larger amount saved late?', 'Early money compounds longer', ['Small deposits earn higher rates', 'Late deposits are taxed twice', 'Banks cap large deposits'], 'Growth earned in early years keeps earning in every later year, so time can outweigh size.'),
    q('N', 'reasoning', 'Why do planners count on several income sources in retirement?', 'Each covers part of the need', ['Only one source is allowed by law', 'Several accounts raise fees on purpose', 'One source always pays everything'], 'Benefits, workplace plans and personal savings each cover a share, which spreads the risk.')
  ]
},
{
  title: 'Estimating How Much You Might Need', level: 'Foundational', minutes: 9,
  objectives: ['Use a replacement-rate estimate for retirement spending.', 'Turn yearly spending into a rough savings target.', 'Explain the limits of rules of thumb.'],
  intro: 'A goal without a number is hard to plan for. Retirement estimates are rough because the future is uncertain, but even a rough number tells you whether your saving is in the right range and when to adjust.',
  sections: [
    {h: 'Replacement rate', blocks: [
      {p: 'One starting point is a **replacement rate**: the share of your pre-retirement income you expect to need. Many planners use roughly 70% to 80% as a first guess, since work costs and retirement saving end. Your number could be higher if you plan to travel or have health costs, or lower if your home is paid off.'},
      {p: 'Subtract expected benefits such as Social Security to find the gap your savings must fill.'},
      {calc: {title: 'Worked example: a rough target (fictional)', given: ['Income before retirement: $60,000. Replacement rate: 75%. Expected benefits: $20,000 a year.'], steps: ['Spending need: 75% × 60,000 = $45,000 a year.', 'Gap from savings: 45,000 − 20,000 = $25,000 a year.', 'Rule-of-thumb nest egg: 25 × 25,000 = $625,000.'], result: 'About $625,000 of savings would cover the gap under this rough rule.'}}
    ]},
    {h: 'Using rules of thumb carefully', blocks: [
      {p: 'The “25 times spending” rule comes from the idea of withdrawing about 4% a year. It is a planning shortcut, not a promise: returns, inflation, taxes and how long you live all change the answer. Treat any target as a checkpoint to revisit every few years.'},
      chk('Planners often start with which replacement rate?', 'About 70% to 80% of income', ['About 10% of income', 'About 200% of income', 'Exactly 100% for everyone'], ['10% would leave most retirees far short of everyday costs.', 'Few people need twice their working income once work ends.', 'Needs differ, so no single rate fits everyone.'], 'Many costs of working end at retirement, so a share of income below 100% is a common first guess.')
    ]}
  ],
  terms: [['Replacement rate', 'The share of pre-retirement income expected to be needed in retirement.'], ['Nest egg', 'The savings built up to fund retirement.'], ['Rule of thumb', 'A simple planning shortcut that gives a rough answer.']],
  recap: ['A replacement rate turns income into a spending estimate.', 'Benefits reduce the gap savings must cover.', 'Rules of thumb are checkpoints, not guarantees.'],
  sources: [SRC.k401, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a retirement replacement rate describe?', 'Income share still needed', ['The return on a 401(k)', 'The tax rate on withdrawals', 'The age you must retire'], 'It is the portion of pre-retirement income you expect to need once you stop working.'),
    q('F', 'concept', 'Why is a retirement estimate only a rough guide?', 'The future is uncertain', ['Estimates are banned', 'Spending never changes', 'Returns are fixed by law'], 'Returns, inflation, health and lifespan are unknown, so any target needs revisiting over time.'),
    c('A', 'Income is $80,000 and the planned replacement rate is 70%. How much yearly spending is that?', 'share', [80000, 70], 'usd', [24000, 70000, 80000], ok => `Multiply income by the rate: 70% × 80,000 = ${ok} a year of planned spending.`),
    c('A', 'A $30,000 yearly gap uses the 25-times rule. What savings target does that give?', 'product', [30000, 25], 'usd', [120000, 300000, 1200000], ok => `Multiply the yearly gap by 25: 25 × 30,000 = ${ok} as a rough target.`),
    q('A', 'scenario', 'Lena’s spending need is $50,000 and benefits pay $22,000. What gap must savings cover?', '$28,000 a year', ['$72,000 a year', '$50,000 a year', '$22,000 a year'], 'Subtract benefits from spending: 50,000 − 22,000 = $28,000 a year from savings.'),
    q('A', 'scenario', 'Omar plans to travel a lot in retirement. How might that change his rate?', 'It may need to be higher', ['It should drop to zero', 'It cannot change', 'It must equal his tax rate'], 'Extra planned spending raises the share of income he will need, so his estimate should rise.'),
    q('N', 'reasoning', 'Where does the “25 times spending” shortcut come from?', 'A 4% yearly withdrawal idea', ['A law that sets savings', 'The 401(k) contribution limit', 'The Social Security formula'], 'Withdrawing 4% a year means a nest egg of 25 times the yearly amount, a rough planning rule.'),
    q('N', 'reasoning', 'Why revisit a retirement target every few years?', 'Income, costs and markets change', ['Targets expire under tax law', 'Accounts close after five years', 'Rules of thumb never need updating'], 'New information about pay, spending and returns can move the target up or down.')
  ]
},
{
  title: 'Tax-Advantaged Accounts: The Big Idea', level: 'Foundational', minutes: 9,
  objectives: ['Explain what makes an account tax-advantaged.', 'Compare tax-deferred and tax-free growth.', 'Describe the trade-off of rules and limits.'],
  intro: 'In an ordinary investment account, you may owe tax on interest, dividends and gains each year. Retirement accounts change when you pay tax, and that change can add up to a large difference over decades of saving.',
  sections: [
    {h: 'Two ways to save on tax', blocks: [
      {p: 'A **tax-advantaged account** gets special tax treatment in exchange for rules about contributions and withdrawals. There are two main types:'},
      {list: ['**Tax-deferred (traditional)**: contributions may reduce taxable income now; growth is untaxed each year; withdrawals are taxed as income later.', '**Tax-free (Roth)**: contributions come from money already taxed; qualified withdrawals, including growth, are tax-free.']},
      {p: 'Either way, investments grow without a yearly tax bill, so more money stays invested and compounds.'},
      {table: {head: ['', 'Traditional', 'Roth', 'Taxable account'], rows: [['Tax on money going in', 'Often deducted now', 'Already taxed', 'Already taxed'], ['Tax on yearly growth', 'None', 'None', 'Often yes'], ['Tax on qualified withdrawals', 'Taxed as income', 'Tax-free', 'Gains may be taxed']]}}
    ]},
    {h: 'The trade-off', blocks: [
      {p: 'The tax benefit comes with rules: yearly contribution limits, and in most cases extra tax if you take money out before retirement age. That makes these accounts best for long-term money, not for an emergency fund.'},
      chk('In a traditional account, when is tax usually paid?', 'When money is withdrawn', ['When money is deposited', 'Every year on growth', 'Never'], ['Traditional contributions are often deducted, so they are not taxed on the way in.', 'Growth inside the account is not taxed each year.', 'Withdrawals are taxed as income, so the tax is delayed, not avoided.'], 'Traditional accounts defer the tax: you skip it now and pay income tax on withdrawals in retirement.')
    ]}
  ],
  terms: [['Tax-advantaged account', 'An account with special tax treatment, such as a 401(k) or IRA.'], ['Tax-deferred', 'Tax is postponed until money is withdrawn.'], ['Roth', 'An account funded with taxed money whose qualified withdrawals are tax-free.']],
  recap: ['Retirement accounts change when tax is paid.', 'Traditional means tax later; Roth means tax now, not later.', 'Limits and withdrawal rules come with the benefit.'],
  sources: [SRC.iras, SRC.k401],
  quiz: [
    q('F', 'concept', 'What makes a retirement account tax-advantaged?', 'Special tax treatment', ['A guaranteed return', 'FDIC insurance', 'No investment risk'], 'These accounts get tax breaks in exchange for limits and withdrawal rules, not guaranteed returns.'),
    q('F', 'concept', 'For a Roth account, how are qualified withdrawals taxed?', 'They are tax-free', ['Taxed as income', 'Taxed at 50%', 'Taxed twice'], 'Roth contributions are made with taxed money, so qualified withdrawals, growth included, are tax-free.'),
    q('F', 'concept', 'What happens to yearly growth inside a 401(k)?', 'It is not taxed each year', ['It is taxed monthly', 'It is paid out in cash', 'It is capped at 2%'], 'Growth stays sheltered inside the account, so the full amount keeps compounding.'),
    c('A', 'A $2,000 traditional contribution is deducted by someone in the 22% bracket. How much tax is avoided now?', 'share', [2000, 22], 'usd', [22, 1560, 2000], ok => `The deduction lowers taxable income by 2,000, so 22% × 2,000 = ${ok} less tax this year.`),
    q('A', 'scenario', 'Jo wants money she might need in six months. Is a retirement account a good fit?', 'No, rules limit early access', ['Yes, it is built for short goals', 'Yes, it has no limits at all', 'No, it cannot hold cash'], 'Early withdrawals usually trigger extra tax, so retirement accounts suit long-term money.'),
    q('A', 'scenario', 'Two savers earn the same returns, one in a taxable account and one in a 401(k). Who keeps more invested?', 'The 401(k) saver', ['The taxable saver', 'They always keep the same', 'Neither can invest'], 'No yearly tax on growth inside the 401(k) means more stays invested to compound.'),
    q('N', 'reasoning', 'Why do tax-advantaged accounts have contribution limits?', 'To cap the tax break', ['To stop people saving', 'To raise fees', 'To guarantee returns'], 'Limits control how much income can get the tax benefit each year.'),
    q('N', 'reasoning', 'Why can avoiding tax on yearly growth matter over decades?', 'More money stays to compound', ['Growth becomes guaranteed', 'Fees disappear', 'The account stops losing value'], 'Money not paid out in tax each year keeps earning, and that gap widens over time.')
  ]
},
{
  title: 'Workplace Plans: The 401(k)', level: 'Foundational', minutes: 9,
  objectives: ['Describe how a 401(k) works.', 'State the 2026 contribution limits.', 'Explain payroll deductions and investment choices.'],
  intro: 'For many workers, the main retirement account is the one their employer offers. Understanding how a 401(k) works, and what the limits are, helps you use it well from your first paycheck onward.',
  sections: [
    {h: 'How a 401(k) works', blocks: [
      {p: 'A **401(k)** is an employer-sponsored retirement plan. You choose a share of each paycheck to contribute, and it is taken out through **payroll deduction** before you see it. Many plans offer a traditional option, a Roth option, or both. Similar plans include the 403(b) for schools and nonprofits and the 457(b) for some government workers.'},
      {p: 'Inside the plan, you choose from a menu of investments, often mutual funds or target-date funds. The plan does not pick a return for you: your balance rises and falls with those investments. If you pick nothing, many plans place you in a default fund.'}
    ]},
    {h: 'Limits for 2026', blocks: [
      {table: {head: ['2026 limit', 'Amount'], rows: [['Employee contributions (elective deferrals)', '$24,500'], ['Extra catch-up, age 50 and older', '$8,000'], ['Higher catch-up, ages 60 to 63', '$11,250']]}},
      {p: 'These limits are announced by the IRS and usually change each year. Employer contributions do not count toward your $24,500 employee limit, though a higher overall limit applies.'},
      chk('In 2026, what is the employee contribution limit for a 401(k) for someone under 50?', '$24,500', ['$7,500', '$8,000', '$11,250'], ['$7,500 is the 2026 IRA limit, not the 401(k) limit.', '$8,000 is the extra catch-up for ages 50 and older.', '$11,250 is the higher catch-up for ages 60 to 63.'], 'The IRS set the 2026 elective deferral limit for 401(k) plans at $24,500.')
    ]}
  ],
  terms: [['401(k)', 'An employer-sponsored retirement savings plan.'], ['Payroll deduction', 'Money taken from a paycheck before it is paid out.'], ['Catch-up contribution', 'An extra amount allowed for savers age 50 and older.']],
  recap: ['A 401(k) collects contributions straight from your paycheck.', 'In 2026 employees can contribute up to $24,500, plus catch-up at 50+.', 'Your balance depends on the investments you choose.'],
  sources: [SRC.irs2026, SRC.k401],
  quiz: [
    q('F', 'concept', 'Who sponsors a 401(k) plan?', 'An employer', ['A credit bureau', 'The FDIC', 'A stock exchange'], 'A 401(k) is offered through an employer, which sets up the plan and its investment menu.'),
    q('F', 'concept', 'How are 401(k) contributions usually made?', 'Through payroll deduction', ['By mailing cash yearly', 'Through a credit card', 'By the IRS directly'], 'Contributions are taken out of each paycheck automatically before it is paid out.'),
    q('F', 'concept', 'What extra amount may savers 50 and older add to a 401(k) in 2026?', '$8,000 catch-up', ['$500 catch-up', 'No extra amount', 'Unlimited amounts'], 'The IRS allows an $8,000 catch-up in 2026 for ages 50 and up, with a higher amount at 60 to 63.'),
    q('A', 'scenario', 'Nia, 35, wants to put $30,000 of her own pay into her 401(k) in 2026. What applies?', 'Her limit is $24,500', ['There is no limit', 'Her limit is $7,500', 'Her limit is $50,000'], 'Under 50, the 2026 employee contribution limit is $24,500, so she cannot defer $30,000.'),
    q('A', 'scenario', 'Hal, 61, wants the largest 2026 employee contribution. What total may he defer?', '$35,750', ['$24,500', '$32,500', '$7,500'], 'Ages 60 to 63 get an $11,250 catch-up: 24,500 + 11,250 = $35,750 for 2026.'),
    c('A', 'Pay is $70,000 and Ava contributes 8% to her 401(k). How much is that for the year?', 'share', [70000, 8], 'usd', [8000, 560, 5000], ok => `Multiply pay by the rate: 8% × 70,000 = ${ok} contributed over the year.`),
    q('N', 'reasoning', 'Why does a 401(k) balance rise and fall?', 'It holds market investments', ['The employer changes it', 'The IRS sets a yearly return', 'Interest is fixed by law'], 'The balance tracks the funds you choose, so it moves with their prices.'),
    q('N', 'reasoning', 'Why might payroll deduction help people save?', 'Saving happens first', ['It pays a bonus rate', 'It removes all investment risk', 'It cancels taxes forever'], 'Automatic saving happens before the paycheck arrives, so it does not depend on willpower.')
  ]
},
{
  title: 'The Employer Match and Vesting', level: 'Analytical', minutes: 9,
  objectives: ['Calculate an employer match.', 'Explain why capturing the full match matters.', 'Describe vesting schedules.'],
  intro: 'Many employers add money to your 401(k) when you contribute. This match is part of your pay, and leaving it unclaimed is like turning down a raise. Vesting rules decide when the employer’s money becomes fully yours.',
  sections: [
    {h: 'How a match works', blocks: [
      {p: 'A common formula is “50% of your contributions, up to 6% of pay.” If you contribute 6%, the employer adds 3%. If you contribute 3%, the employer adds only 1.5%. Contributing above 6% is allowed, but the match stops growing.'},
      {calc: {title: 'Worked example: the match (fictional)', given: ['Salary $50,000. Match: 50% of contributions up to 6% of pay.'], steps: ['Contribute 6%: 0.06 × 50,000 = $3,000.', 'Match: 0.5 × 3,000 = $1,500.', 'At 3% the match would be 0.5 × 1,500 = $750.'], result: 'Contributing 6% instead of 3% earns $750 more in free employer money each year.'}}
    ]},
    {h: 'Vesting', blocks: [
      {p: 'Your own contributions are always 100% yours. Employer contributions may follow a **vesting schedule**. With **cliff vesting**, you own nothing of the match until a set date, then all of it. With **graded vesting**, ownership rises in steps, such as 20% a year. If you leave before fully vesting, you may forfeit the unvested part.'},
      chk('Under a 50% match up to 6% of pay, what does the employer add if you contribute 6%?', '3% of pay', ['6% of pay', '1.5% of pay', '12% of pay'], ['6% would be a 100% match, which this plan does not offer.', '1.5% is the match on a 3% contribution.', 'The match can never exceed the cap of 50% of 6%.'], 'Half of a 6% contribution is 3% of pay, the most this plan will add.')
    ]}
  ],
  terms: [['Employer match', 'Money an employer adds to a plan based on your contributions.'], ['Vesting', 'Gaining full ownership of employer contributions over time.'], ['Cliff vesting', 'Full ownership arrives all at once after a set period.']],
  recap: ['A match adds employer money when you contribute.', 'Contribute at least enough to get the full match if you can.', 'Vesting decides when the employer’s money is fully yours.'],
  sources: [SRC.k401, SRC.irs2026],
  quiz: [
    q('F', 'concept', 'What is an employer match?', 'Employer money tied to yours', ['A tax refund', 'A loan from your boss', 'A fee on your account'], 'The employer adds money based on how much you contribute, up to the plan’s limit.'),
    q('F', 'concept', 'Which contributions are always 100% yours immediately?', 'Your own', ['The employer’s match', 'Profit-sharing gifts', 'Unvested grants'], 'Money you contribute from your pay is always fully vested.'),
    c('A', 'Salary is $60,000; the plan matches 50% up to 6% of pay. Kim contributes 6%. What is the match?', 'product', [60000, 0.06, 0.5], 'usd', [3600, 900, 30000], ok => `Kim puts in 6% × 60,000 = $3,600, and half of that is ${ok} from the employer.`),
    c('A', 'Salary is $45,000 with a 100% match up to 4% of pay. Raj contributes 4%. What is the match?', 'product', [45000, 0.04, 1], 'usd', [900, 450, 4500], ok => `A dollar-for-dollar match on 4% × 45,000 adds ${ok} from the employer.`),
    q('A', 'scenario', 'A plan matches 50% up to 6%. Tess contributes 10%. What is her match rate?', '3% of pay', ['5% of pay', '10% of pay', '6% of pay'], 'The match stops at 6% of contributions, so she gets 50% × 6% = 3% of pay.'),
    q('A', 'scenario', 'Jay leaves after two years under four-year cliff vesting. How much of the match does he keep?', 'None of it', ['All of it', 'Half of it', 'Exactly 20%'], 'Cliff vesting gives nothing until the set date, so leaving early forfeits the match.'),
    q('N', 'reasoning', 'Why is skipping a match often compared to refusing a raise?', 'The match is part of pay', ['Matches are taxed twice', 'Matches cost the worker fees', 'Matches reduce your salary'], 'The employer pays it only if you contribute, so not contributing leaves compensation behind.'),
    q('N', 'reasoning', 'Why might vesting affect when someone changes jobs?', 'Leaving early can cost the match', ['Vesting raises the tax rate', 'Vesting blocks new jobs', 'Vesting applies to your own pay'], 'Staying until fully vested lets a worker keep employer money that would otherwise be lost.')
  ]
},
{
  title: 'Traditional or Roth?', level: 'Analytical', minutes: 9,
  objectives: ['Compare traditional and Roth tax timing.', 'Relate the choice to current and future tax rates.', 'Explain why many people use both.'],
  intro: 'Both traditional and Roth accounts grow without yearly tax. The real difference is timing: pay tax now or later. Which is better depends mostly on how your tax rate today compares with your tax rate in retirement.',
  sections: [
    {h: 'Now or later', blocks: [
      {p: 'With a **traditional** contribution, you skip tax now and pay income tax on withdrawals. With a **Roth** contribution, you pay tax now and qualified withdrawals are tax-free. If your tax rate is the same in both periods and returns are equal, the two end up about even.'},
      {list: ['Expect a **lower** rate in retirement than today? Traditional often wins.', 'Expect a **higher** rate later, for example early in your career? Roth often wins.', 'Unsure? Splitting contributions between both spreads the bet.']}
    ]},
    {h: 'Other differences', blocks: [
      {table: {head: ['Feature', 'Traditional', 'Roth'], rows: [['Tax break', 'Now', 'Later'], ['Withdrawals', 'Taxed as income', 'Tax-free if qualified'], ['Roth IRA contributions', 'Not applicable', 'Can be taken out without tax or penalty']]}},
      {p: 'Roth IRAs also do not require withdrawals during the owner’s lifetime, while traditional accounts require minimum withdrawals starting in your seventies. Having both types gives flexibility to manage taxes in retirement, because you can choose each year which account to draw from.'},
      chk('A new worker expects much higher income later in life. Which choice often fits?', 'Roth', ['Traditional', 'Neither one', 'A payday loan'], ['Traditional saves tax at today’s lower rate, which is less valuable.', 'Skipping both gives up tax-advantaged growth entirely.', 'A payday loan is high-cost debt, not a savings account.'], 'Paying tax now at a low rate and withdrawing tax-free later suits someone who expects a higher future rate.')
    ]}
  ],
  terms: [['Traditional contribution', 'A contribution that may be deducted now and taxed when withdrawn.'], ['Roth contribution', 'A contribution of taxed money with tax-free qualified withdrawals.'], ['Tax diversification', 'Holding both taxable-later and tax-free money for flexibility.']],
  recap: ['Traditional means tax later; Roth means tax now.', 'Compare today’s tax rate with your expected rate in retirement.', 'Using both spreads the uncertainty about future taxes.'],
  sources: [SRC.iras, SRC.k401],
  quiz: [
    q('F', 'concept', 'What is the main difference between traditional and Roth accounts?', 'When tax is paid', ['Whether money is invested', 'Who sponsors the plan', 'Whether fees exist'], 'Both grow without yearly tax; traditional taxes withdrawals, Roth taxes contributions.'),
    q('F', 'concept', 'Which account type often fits someone expecting a lower tax rate in retirement?', 'Traditional', ['Roth', 'Checking', 'A CD'], 'Taking the deduction at today’s higher rate and paying a lower rate later favors traditional.'),
    q('A', 'scenario', 'Eli is in a low bracket now and expects promotions. Which option often helps?', 'Roth contributions', ['Traditional only', 'No saving until promoted', 'Cash under a mattress'], 'Paying tax at today’s low rate locks in tax-free growth for later, when his rate may be higher.'),
    q('A', 'scenario', 'Maya’s tax rate will likely stay the same. How do the two compare?', 'About the same', ['Roth always wins', 'Traditional always wins', 'Neither grows'], 'With equal tax rates and equal returns, paying tax now or later gives roughly the same result.'),
    q('A', 'scenario', 'Sam is unsure about future tax rates. What is a reasonable approach?', 'Split between both', ['Avoid retirement accounts', 'Put everything in cash', 'Borrow to invest'], 'Splitting contributions spreads the risk of guessing future tax rates wrong.'),
    c('A', 'Lou puts $5,000 into a traditional account while in the 24% bracket. How much tax does he defer this year?', 'share', [5000, 24], 'usd', [24, 3800, 5000], ok => `The deduction cuts taxable income by 5,000, so 24% × 5,000 = ${ok} of tax is put off until withdrawal.`),
    q('N', 'reasoning', 'Why does a Roth suit someone whose tax rate will rise?', 'Tax is paid at a lower rate', ['Roth accounts have no limits', 'Roth growth is guaranteed', 'Roth money is FDIC insured'], 'Paying the lower rate now and nothing later beats deferring tax into a higher-rate future.'),
    q('N', 'reasoning', 'Why might a retiree value having both account types?', 'Flexibility in taxable income', ['It doubles the return', 'It removes all taxes forever', 'It lets them skip saving'], 'Choosing which account to draw from each year helps manage income and tax brackets.')
  ]
},
{
  title: 'Individual Retirement Accounts (IRAs)', level: 'Foundational', minutes: 9,
  objectives: ['Describe traditional and Roth IRAs.', 'State the 2026 IRA contribution limit.', 'Explain eligibility rules such as earned income and income limits.'],
  intro: 'An IRA is a retirement account you open yourself at a bank, brokerage or fund company. It works alongside a workplace plan or on its own, and it is the main option for people whose employer offers no plan.',
  sections: [
    {h: 'IRA basics', blocks: [
      {p: 'An **individual retirement account (IRA)** comes in traditional and Roth versions with the same tax timing as workplace plans. You choose the provider and the investments, which can include index funds, ETFs, bonds or CDs. You can hold an IRA in addition to a workplace plan.'},
      {table: {head: ['2026 IRA rule', 'Detail'], rows: [['Contribution limit', '$7,500 across all your IRAs'], ['Catch-up, age 50 and older', 'An extra $1,100'], ['Who can contribute', 'People with taxable compensation, such as wages']]}}
    ]},
    {h: 'Eligibility limits', blocks: [
      {p: 'The $7,500 limit is shared: putting $4,000 in a Roth IRA leaves $3,500 for a traditional IRA that year. You also cannot contribute more than your taxable compensation. **Roth IRA** contributions phase out above certain income levels, and the **deduction** for traditional IRA contributions can be limited if you or your spouse are covered by a workplace plan and income is above set levels. Those income levels change yearly, so check the current IRS tables before you contribute.'},
      chk('In 2026, Jan, 30, puts $5,000 in a Roth IRA. How much more can she add to a traditional IRA?', '$2,500', ['$7,500', '$5,000', '$24,500'], ['$7,500 is the total limit, and she has already used $5,000 of it.', '$5,000 would bring her to $10,000, over the shared limit.', '$24,500 is the 401(k) employee limit, not the IRA limit.'], 'The $7,500 IRA limit is shared across all IRAs, so 7,500 − 5,000 = $2,500 remains.')
    ]}
  ],
  terms: [['IRA', 'An individual retirement account opened by a person, not an employer.'], ['Taxable compensation', 'Earned income such as wages that allows IRA contributions.'], ['Phase-out', 'An income range over which a tax benefit shrinks to zero.']],
  recap: ['IRAs are opened by individuals and come in traditional and Roth versions.', 'The 2026 limit is $7,500 across all IRAs, plus $1,100 at 50+.', 'Income rules can limit Roth contributions and traditional deductions.'],
  sources: [SRC.irs2026, SRC.iraLimits, SRC.iras],
  quiz: [
    q('F', 'concept', 'Who opens an individual retirement account?', 'The saver', ['The employer', 'The IRS', 'A credit bureau'], 'An IRA is opened by the individual at a financial firm, not through an employer.'),
    q('F', 'concept', 'What is the 2026 IRA contribution limit for someone under 50?', '$7,500', ['$24,500', '$1,100', '$15,000'], 'The IRS set the 2026 IRA limit at $7,500, shared across traditional and Roth IRAs.'),
    q('F', 'concept', 'What kind of income allows IRA contributions?', 'Taxable compensation', ['Investment dividends only', 'Gifts from family', 'Loan proceeds'], 'You need earned income such as wages, and you cannot contribute more than that amount.'),
    q('A', 'scenario', 'Ray, 55, wants the most he can put into IRAs in 2026. What is his limit?', '$8,600', ['$7,500', '$24,500', '$11,250'], 'At 50 or older he adds the $1,100 catch-up: 7,500 + 1,100 = $8,600.'),
    q('A', 'scenario', 'Mo earned $3,000 from a summer job in 2026. What is the most he can put in an IRA?', '$3,000', ['$7,500', '$0', '$8,600'], 'Contributions cannot exceed taxable compensation, so his $3,000 of earnings caps him.'),
    q('A', 'scenario', 'Ana’s income is above the Roth IRA phase-out range. What does that mean?', 'No direct contributions', ['She must open a 401(k)', 'She owes a penalty', 'She can add double'], 'Above the phase-out range, direct Roth IRA contributions are not allowed that year.'),
    q('N', 'reasoning', 'Why does an IRA matter for workers without a workplace plan?', 'It gives them a tax break', ['It pays an employer match', 'It guarantees a pension', 'It has no limits'], 'Without a 401(k), an IRA is the main way to get tax benefits for retirement saving.'),
    q('N', 'reasoning', 'Why check IRS tables each year before contributing?', 'The limits change', ['Accounts close every year', 'Rates are set by the IRS', 'IRAs expire after a year'], 'The IRS updates limits and phase-out ranges, often yearly, so old figures may be wrong.')
  ]
},
{
  title: 'Withdrawal Rules and Early Access', level: 'Analytical', minutes: 9,
  objectives: ['Explain the age 59½ rule and the 10% additional tax.', 'Describe required minimum distributions.', 'Know the options when changing jobs.'],
  intro: 'Retirement accounts reward long-term saving and discourage early spending. Knowing the withdrawal rules helps you avoid surprise taxes and decide what to do with a 401(k) when you change jobs.',
  sections: [
    {h: 'Taking money out', blocks: [
      {p: 'Withdrawals before **age 59½** generally owe a **10% additional tax** on top of regular income tax, unless an exception applies (for example, certain disability or medical cases). Roth IRA contributions, but not earnings, can be taken out at any time without tax or penalty.'},
      {calc: {title: 'Worked example: an early withdrawal (fictional)', given: ['Dee, 40, withdraws $10,000 from a traditional 401(k). Her tax bracket is 22%.'], steps: ['Income tax: 22% × 10,000 = $2,200.', 'Additional tax: 10% × 10,000 = $1,000.', 'Left to spend: 10,000 − 2,200 − 1,000 = $6,800.'], result: 'Dee keeps about $6,800 and loses the future growth on the full $10,000.'}},
      {p: 'Later in life, traditional accounts require **required minimum distributions (RMDs)** starting in your seventies, so the deferred tax is eventually paid. Roth IRAs have no RMDs for the original owner.'}
    ]},
    {h: 'Changing jobs', blocks: [
      {list: ['Leave the money in the old plan, if allowed.', 'Roll it into the new employer’s plan.', 'Roll it into an IRA through a **direct rollover**.', 'Cash out, which usually triggers tax and possibly the 10% additional tax.']},
      chk('Which job-change option usually avoids tax right now?', 'A direct rollover to an IRA', ['Cashing out the balance', 'Spending it on a car', 'Taking it as a check to keep'], ['Cashing out is taxed and may owe the 10% additional tax.', 'Spending it means it was withdrawn and taxed first.', 'Keeping a check is a withdrawal unless redeposited in time.'], 'A direct rollover moves the money between retirement accounts, so it stays tax-advantaged.')
    ]}
  ],
  terms: [['Early withdrawal', 'Taking money from a retirement account before age 59½.'], ['Required minimum distribution (RMD)', 'A yearly withdrawal required from traditional accounts later in life.'], ['Rollover', 'Moving retirement money from one account to another without cashing out.']],
  recap: ['Early withdrawals usually owe a 10% additional tax plus income tax.', 'Traditional accounts require minimum withdrawals later in life.', 'Rolling over keeps savings growing when you change jobs.'],
  sources: [SRC.iras, SRC.k401],
  quiz: [
    q('F', 'concept', 'Before what age do most retirement withdrawals owe an additional tax?', '59½', ['40', '50', '80'], 'Withdrawals before 59½ generally owe a 10% additional tax unless an exception applies.'),
    q('F', 'concept', 'What is a rollover?', 'Moving retirement money', ['Cashing out a plan', 'Borrowing against a home', 'Paying a credit card'], 'A rollover moves savings to another retirement account so they stay tax-advantaged.'),
    q('F', 'concept', 'Which accounts have required minimum distributions for the owner?', 'Traditional accounts', ['Roth IRAs', 'Checking accounts', 'Savings accounts'], 'Traditional accounts require withdrawals later in life; Roth IRAs do not for the original owner.'),
    c('A', 'Lee, 35, withdraws $8,000 early. What is the 10% additional tax?', 'share', [8000, 10], 'usd', [80, 8000, 7200], ok => `The additional tax is 10% × 8,000 = ${ok}, on top of regular income tax.`),
    c('A', 'Tia, 45, withdraws $20,000 early; her bracket is 24%. What is income tax plus the 10% additional tax?', 'share', [20000, 34], 'usd', [4800, 2000, 13200], ok => `24% + 10% = 34% of 20,000, or ${ok}, so she keeps far less than she took out.`),
    q('A', 'scenario', 'Zoe put $6,000 into a Roth IRA, now worth $7,000. At 30, what can she take out penalty-free?', 'Her $6,000 of contributions', ['The full $7,000', 'Only $1,000 of growth', 'Nothing at all'], 'Roth IRA contributions can come out anytime without tax or penalty; earnings follow stricter rules.'),
    q('N', 'reasoning', 'Why do early withdrawals cost more than the taxes alone?', 'Future growth is lost too', ['Fees double each year', 'Balances reset to zero', 'Employers take the match back'], 'Money taken out stops compounding, so decades of possible growth disappear with it.'),
    q('N', 'reasoning', 'Why does the law require minimum distributions from traditional accounts?', 'So deferred tax gets paid', ['To raise investment returns', 'To close old accounts', 'To fund the employer match'], 'Traditional money was never taxed, so RMDs make sure it is eventually withdrawn and taxed.')
  ]
},
{
  title: 'Investing Inside Your Retirement Plan', level: 'Analytical', minutes: 9,
  objectives: ['Choose investments based on time horizon.', 'Explain how target-date funds work.', 'Estimate the cost of fund fees over time.'],
  intro: 'Opening an account is only half the job: the money must also be invested. Your choices of funds, your mix of stocks and bonds, and the fees you pay all shape how much your retirement savings can grow.',
  sections: [
    {h: 'Matching the mix to time', blocks: [
      {p: 'With decades to go, many savers hold mostly stock funds, accepting ups and downs for higher expected growth. As retirement nears, shifting toward bonds and cash can reduce the risk of a big loss right before the money is needed. Spreading money across many holdings, or **diversification**, reduces the damage any single investment can do.'},
      {p: 'A **target-date fund** handles this automatically. You pick the fund closest to your expected retirement year, and it gradually shifts from stocks toward bonds as that year approaches. Funds with the same date can still differ in mix and cost, so read the details.'}
    ]},
    {h: 'Fees add up', blocks: [
      {calc: {title: 'Worked example: yearly fund fees (fictional)', given: ['A $100,000 balance in two funds: one charges 1.00% a year, the other 0.10%.'], steps: ['Fund A: 1.00% × 100,000 = $1,000 a year.', 'Fund B: 0.10% × 100,000 = $100 a year.'], result: 'Fund A costs $900 more each year, money that no longer compounds for you.'}},
      chk('A 30-year-old picks a target-date fund. Which year is the best match?', 'The year closest to her planned retirement', ['The current year', 'The year she started work', 'Any year, since they are identical'], ['A fund dated this year is already near its most conservative mix.', 'Her start date does not tell the fund when she needs the money.', 'Funds with different dates hold different mixes.'], 'The date tells the fund when to become more conservative, so it should match retirement.')
    ]}
  ],
  terms: [['Target-date fund', 'A fund that shifts from stocks to bonds as a set year approaches.'], ['Expense ratio', 'A fund’s yearly cost as a percentage of the money invested.'], ['Diversification', 'Spreading money across many investments to reduce risk.']],
  recap: ['Long horizons can usually take more stock risk.', 'Target-date funds adjust the mix automatically.', 'Low fees leave more money compounding for you.'],
  sources: [SRC.alloc, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What does a target-date fund do as its date approaches?', 'Shifts toward bonds', ['Shifts toward more stocks', 'Closes automatically', 'Guarantees its value'], 'Target-date funds become more conservative over time to reduce risk near retirement.'),
    q('F', 'concept', 'What is an expense ratio?', 'A fund’s yearly cost', ['A fund’s yearly return', 'The match rate', 'A withdrawal penalty'], 'The expense ratio is the yearly percentage of your balance the fund charges.'),
    c('A', 'A $40,000 balance is in a fund with a 0.75% expense ratio. What is the yearly fee?', 'feeCost', [40000, 0.75], 'usd', [30, 3000, 750], ok => `0.75% × 40,000 = ${ok} a year, paid from the fund’s assets.`),
    c('A', 'A $250,000 balance pays a 0.05% expense ratio. What is the yearly fee?', 'feeCost', [250000, 0.05], 'usd', [1250, 12500, 50], ok => `0.05% × 250,000 = ${ok} a year, which is very low.`),
    q('A', 'scenario', 'Gus, 28, keeps his whole 401(k) in cash to avoid swings. What is the main risk?', 'Too little growth over decades', ['Losing FDIC insurance', 'Paying the 10% additional tax', 'Losing his match'], 'Cash rarely keeps up with long-term growth needs, so he may fall short of his goal.'),
    q('A', 'scenario', 'Pia, 62, retires in two years and holds only stocks. What risk stands out?', 'A late big loss', ['Too much bond income', 'Missing a target date', 'Paying no fees'], 'Little time remains to recover from a downturn, so a more balanced mix may suit her.'),
    q('N', 'reasoning', 'Why can a 1% fee matter over 30 years?', 'Less money compounds', ['It is charged only once', 'It raises returns', 'It is refunded at retirement'], 'Each year’s fee removes money that would have kept growing, so the cost compounds too.'),
    q('N', 'reasoning', 'Why read the details of two funds with the same target date?', 'Their mix and costs can differ', ['They are legally identical', 'Only the name matters', 'Dates are always wrong'], 'Different providers use different glide paths and fees, which change risk and results.')
  ]
},
{
  title: 'Building Your Retirement Plan', level: 'Analytical', minutes: 9,
  objectives: ['Put the unit’s steps in a sensible order.', 'Set a contribution rate and raise it over time.', 'Review the plan as life changes.'],
  intro: 'A retirement plan does not need to be perfect to start. It needs a clear order of steps, an automatic contribution and a regular review. This lesson pulls together accounts, matches, taxes and investments into one routine.',
  sections: [
    {h: 'A common order of steps', blocks: [
      {list: ['Build a starter emergency fund so surprises do not force early withdrawals.', 'Contribute enough to your workplace plan to get the full match.', 'Pay down high-interest debt such as credit cards.', 'Add to an IRA or increase plan contributions, choosing traditional or Roth.', 'Invest in a diversified, low-cost mix that fits your horizon.']},
      {p: 'This is a common sequence, not a rule. People weigh each step differently based on debts, income and goals.'}
    ]},
    {h: 'Raising and reviewing', blocks: [
      {p: 'Many plans let you raise contributions by 1% each year automatically. Raises are a good moment: increasing savings when pay rises keeps take-home pay from falling. Review once a year: check the contribution rate, the match, the mix, fees and beneficiaries.'},
      {calc: {title: 'Worked example: raising the rate (fictional)', given: ['Pay $55,000. Contribution rises from 6% to 7%.'], steps: ['At 6%: 0.06 × 55,000 = $3,300 a year.', 'At 7%: 0.07 × 55,000 = $3,850 a year.'], result: 'A 1-point increase adds $550 a year, about $46 a month.'}},
      chk('Which step usually comes first in the common order?', 'A starter emergency fund', ['Picking individual stocks', 'Maxing an IRA', 'Paying extra on a mortgage'], ['Individual stocks are not a first step and add risk.', 'Maxing an IRA comes after the match and costly debt.', 'Low-rate mortgage debt is usually a later priority.'], 'A cash cushion prevents surprises from turning into early withdrawals or new debt.')
    ]}
  ],
  terms: [['Auto-escalation', 'A plan feature that raises contributions automatically each year.'], ['Beneficiary', 'The person named to receive an account when the owner dies.'], ['Annual review', 'A yearly check of contributions, investments and fees.']],
  recap: ['Start with a cushion, then capture the match.', 'Raise contributions over time, ideally with each raise.', 'Review the plan yearly and after big life changes.'],
  sources: [SRC.k401, SRC.irs2026],
  quiz: [
    q('F', 'concept', 'What does auto-escalation do in a 401(k)?', 'Raises your rate', ['Lowers fees automatically', 'Sells stocks every year', 'Increases the match by law'], 'It increases your contribution rate on a schedule, often by 1% a year.'),
    q('F', 'concept', 'What is a beneficiary on a retirement account?', 'Who inherits it', ['Who manages the fund', 'Who sets the limits', 'Who pays the match'], 'The named beneficiary receives the account if the owner dies, so it should be kept up to date.'),
    c('A', 'Pay is $48,000 and the rate rises from 5% to 8%. How much more is saved a year?', 'share', [48000, 3], 'usd', [3840, 2400, 300], ok => `The rate rises 3 points: 3% × 48,000 = ${ok} more saved each year.`),
    q('A', 'scenario', 'Cole has a $9,000 card balance at 24% and no match. What often comes before extra IRA saving?', 'Paying down the card', ['Buying a boat', 'Skipping all savings', 'Opening more cards'], 'High-interest debt costs more than investments can reliably earn, so it is often tackled first.'),
    q('A', 'scenario', 'Bea gets a 4% raise. Which move keeps take-home pay from falling while saving more?', 'Save part of the raise', ['Cut contributions to zero', 'Withdraw from the 401(k)', 'Stop the match'], 'Directing part of a raise to savings lifts the rate while pay still goes up.'),
    q('A', 'scenario', 'Ivy married last year. What should her annual review include?', 'Updating her beneficiary', ['Closing all accounts', 'Moving everything to cash', 'Ignoring the plan'], 'Life changes like marriage are a key reason to check beneficiaries and goals.'),
    q('N', 'reasoning', 'Why is getting the full match often an early step?', 'It is an immediate return', ['It removes all risk', 'It is required by law', 'It lowers taxes to zero'], 'Matched dollars add money right away, a return few other options can match.'),
    q('N', 'reasoning', 'Why review a retirement plan every year?', 'Pay, goals and rules change', ['Plans expire each year', 'The IRS requires a visit', 'Funds reset to zero'], 'New pay, new limits and life events can all mean the plan needs adjusting.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is a common source of retirement income?', 'A workplace plan', ['A credit card', 'A car loan', 'An overdraft'], 'Workplace plans such as a 401(k) are a main savings engine for many retirees.'),
  x(1, 'N', 'reasoning', 'Why do early retirement savers have an edge?', 'More years of compounding', ['Higher guaranteed rates', 'Fewer taxes by age', 'Special bonuses'], 'Money saved early grows for longer, and growth builds on earlier growth.'),
  xc(2, 'A', 'Income is $90,000 and the planned replacement rate is 75%. What is yearly spending?', 'share', [90000, 75], 'usd', [22500, 75000, 90000], ok => `Multiply income by the rate: 75% × 90,000 = ${ok} of planned yearly spending.`),
  x(2, 'N', 'reasoning', 'How should a “25 times spending” target be treated?', 'As a rough checkpoint', ['As a legal minimum', 'As a guaranteed amount', 'As a tax rule'], 'It is a rule of thumb built on assumptions, so it should be revisited over time.'),
  x(3, 'F', 'concept', 'In a traditional account, when is income tax usually paid?', 'On withdrawal', ['On deposit', 'Each year on growth', 'Never'], 'Traditional accounts defer tax until money is withdrawn in retirement.'),
  x(3, 'A', 'scenario', 'Which money best suits a tax-advantaged retirement account?', 'Savings for decades ahead', ['Next month’s rent', 'An emergency fund', 'A vacation fund for this year'], 'Early withdrawal rules make these accounts best for long-term money.'),
  x(4, 'F', 'concept', 'What is the 2026 401(k) employee limit for someone under 50?', '$24,500', ['$7,500', '$8,000', '$35,750'], 'The IRS set the 2026 elective deferral limit at $24,500.'),
  x(4, 'A', 'scenario', 'Kay, 52, wants to contribute the most to her 401(k) in 2026. What is her limit?', '$32,500', ['$24,500', '$35,750', '$8,600'], 'At 50 or older she adds the $8,000 catch-up: 24,500 + 8,000 = $32,500.'),
  xc(5, 'A', 'Salary $80,000; the plan matches 50% up to 6% of pay. Contributing 6%, what is the match?', 'product', [80000, 0.06, 0.5], 'usd', [4800, 1200, 40000], ok => `6% × 80,000 = $4,800 contributed, and half of that is ${ok} from the employer.`),
  x(5, 'F', 'concept', 'What does vesting determine?', 'When employer money is yours', ['Your tax bracket', 'Your fund’s return', 'Your retirement age'], 'Vesting sets when employer contributions become fully owned by the worker.'),
  x(6, 'A', 'scenario', 'Dan expects a much lower tax rate in retirement. Which option often fits?', 'Traditional', ['Roth', 'A CD', 'A checking account'], 'Deducting now at a higher rate and paying a lower rate later favors traditional.'),
  x(6, 'N', 'reasoning', 'If tax rates are equal now and later, how do traditional and Roth compare?', 'They come out about even', ['Roth always wins', 'Traditional always wins', 'Neither grows'], 'With equal rates and returns, paying tax now or later leads to about the same result.'),
  x(7, 'F', 'concept', 'What is the 2026 limit across all IRAs for someone under 50?', '$7,500', ['$24,500', '$1,100', '$15,000 per account'], 'The $7,500 IRA limit is shared across traditional and Roth IRAs.'),
  x(7, 'A', 'scenario', 'Lia earned $2,500 in 2026. What is the most she can put in an IRA?', '$2,500', ['$7,500', '$0', '$8,600'], 'IRA contributions cannot exceed taxable compensation for the year.'),
  xc(8, 'A', 'Max, 38, withdraws $15,000 early from a traditional IRA. What is the 10% additional tax?', 'share', [15000, 10], 'usd', [150, 15000, 13500], ok => `The additional tax is 10% × 15,000 = ${ok}, plus regular income tax.`),
  x(8, 'F', 'concept', 'Which option keeps a 401(k) tax-advantaged when you change jobs?', 'A direct rollover', ['Cashing out', 'Spending the balance', 'Closing it for a check'], 'A direct rollover moves money between retirement accounts without a taxable withdrawal.'),
  xc(1, 'A', 'Saving $4,000 a year for 30 years at 7% gives about what?', 'fvSeries', [4000, 7, 30], 'usd', [120000, 204000, 400000], ok => `Deposits of 4,000 × 30 = $120,000 compound to about ${ok} at a steady 7%.`),
  x(1, 'N', 'reasoning', 'Why is a 7% projection not a promise?', 'Real returns vary', ['7% is set by law', 'Projections include fees twice', 'Retirement accounts pay fixed rates'], 'Actual returns change year to year and can be negative, so projections only illustrate.'),
  x(9, 'F', 'concept', 'What does a target-date fund do over time?', 'Becomes more conservative', ['Adds more stocks each year', 'Guarantees its value', 'Pays a fixed rate'], 'It shifts from stocks toward bonds as the target year nears.'),
  x(10, 'N', 'reasoning', 'Why build a small emergency fund before investing heavily for retirement?', 'Surprises won’t force withdrawals', ['Emergency funds earn the most', 'Retirement accounts need it by law', 'It doubles the match'], 'A cash cushion covers surprises so retirement money can stay invested and avoid penalties.')
];

module.exports = {unit: 8, tier: 'compact', status: 'complete', title: 'Retirement Accounts and Long-Term Planning', lessons, exam, sources: SRC};
