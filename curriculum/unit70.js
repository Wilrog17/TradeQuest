/* Unit 70: Taxes and Investing (compact tier, plain-language standard). Investing block.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - 2026 IRA contribution limit $7,500 across all traditional and Roth IRAs; 2026 401(k) employee limit $24,500
     (IRS, IR-2025-111; IRS, IRA contribution limits; IRS, Traditional and Roth IRAs; Investor.gov, 401(k) Plans).
   - Traditional accounts: contributions may be deductible, withdrawals taxed; Roth: after-tax contributions,
     qualified withdrawals tax-free (IRS, Traditional and Roth IRAs).
   - US income tax is charged at marginal rates by bracket (IRS, Federal income tax rates and brackets).
   - Keep records that support income and deductions (IRS, Topic no. 305; IRS, How long should I keep records?).
   Checked 2026-12-12 directly on IRS.gov (pages and their "Page Last Reviewed" dates are in curriculum/sources.js):
   - Topic 409 (tax year 2025): holding more than one year = long-term, counted from the day after acquisition;
     long-term rates 0%/15%/20%; 0% up to $48,350 single ($96,700 MFJ); 20% above $533,400 single ($600,050 MFJ);
     net short-term gains taxed as ordinary income; excess capital loss up to $3,000 ($1,500 MFS) against other
     income, the rest carried forward; report on Form 8949 and Schedule D.
   - IR release on tax year 2026 inflation adjustments: rates 10% to 37%; single thresholds $12,400 / $50,400 /
     $105,700 / $201,775 / $256,225 / $640,600 (MFJ $24,800 / $100,800 / $211,400 / $403,550 / $512,450 / $768,700);
     standard deduction $16,100 single, $32,200 MFJ, $24,150 head of household. It gives no 2026 capital-gain
     thresholds, so the unit labels the Topic 409 figures as tax year 2025.
   - Publication 550 (2025): wash sale = loss sale with substantially identical stock or securities bought within
     30 days before or after, including for an IRA or Roth IRA; disallowed loss is added to the new basis (not for
     the IRA case); worked example $1,000 / $750 / $800 -> basis $1,050.
   - Topic 404: qualified dividends are taxed at capital-gain rates; Form 1099-DIV for $10 or more.
     Topic 403: interest generally taxable; Form 1099-INT for $10 or more; report it even without a form.
   - Topic 703: basis of stocks or bonds is the purchase price plus costs such as commissions.
   - Topic 559: 3.8% net investment income tax above MAGI of $200,000 single, $250,000 MFJ, $125,000 MFS.
   The IRS publishes these as web pages; there is no live IRS API behind this unit. Calculations still use example
   rates, because a learner's real rate depends on their whole income.
   Nothing here is tax advice. All figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('infl2027', 'iras', 'iraLimits', 'irs2026', 'irs2027', 'k401', 'brackets', 'recordkeeping', 'keepRecords', 'tc409', 'tc404', 'tc403', 'p550', 'tc703', 'p551', 'tc559', 'infl2026', 'f1099b', 'f8949', 'schD');

const lessons = [
{
  title: 'Why Taxes Matter for Investors', level: 'Foundational', minutes: 5,
  objectives: ['Explain how taxes reduce investment returns.', 'Name the main ways investments are taxed.', 'Know where to find reliable tax information.'],
  intro: 'Two investors can earn the same return before tax and end up with very different amounts after it. This unit explains, in general terms, how US investments are taxed and how investors keep more of what they earn. It is education, not tax advice.',
  sections: [
    {h: 'Return after tax', blocks: [
      {p: 'What you keep is your **after-tax return**. In a regular taxable brokerage account, investments can create tax in three main ways: **interest**, such as from bonds or savings, which is generally taxed as ordinary income; **dividends**, which may be taxed at ordinary or lower rates depending on the type; and **capital gains**, the profit when you sell an investment for more than you paid. Tax is usually charged when income is paid or when a gain is **realised** by selling, not while a holding simply rises in value. That timing gives investors some control over when tax is due, which later lessons use.'},
      {table: {head: ['Source', 'When taxed', 'General treatment'], rows: [['Interest', 'When paid', 'Ordinary income'], ['Dividends', 'When paid', 'Ordinary or lower rates'], ['Gains on sale', 'When you sell', 'Depends on holding time'], ['Unsold rise', 'Not yet', 'No tax until sold']]}}
    ]},
    {h: 'Getting it right', blocks: [
      {p: 'Tax rules are detailed, change over time and depend on your income, filing status and where you live. This unit gives general ideas, quotes figures from IRS.gov with their tax year, and uses example rates in calculations, not your actual ones. The Internal Revenue Service (IRS) publishes the official rules, including current brackets and limits. For decisions with real money, many people use tax software or a qualified tax professional. A useful habit is to think about tax *before* acting, such as before selling a big winner or choosing which account to hold an investment in, rather than only at filing time, when the choices have already been made.'},
      {p: '**Which tax year?** Figures in this unit were checked on IRS.gov on 12 December 2026. Brackets, the standard deduction and account limits are for **tax year 2026**, meaning income earned in 2026 and reported in 2027. For 2026, the IRS sets the standard deduction at $16,100 for single filers, $32,200 for married couples filing jointly and $24,150 for heads of household. Capital-gain thresholds are for **tax year 2025**, the latest year on the IRS capital-gains page. Most figures change every year, so use the linked IRS page for the year you are filing. The IRS has already announced tax year 2027 figures, for returns filed in 2028: for example, a $16,600 standard deduction for single filers.'},
      {table: {head: ['2026 rate', 'Single: taxable income over', 'Married filing jointly: over'], rows: [['10%', '$0', '$0'], ['12%', '$12,400', '$24,800'], ['22%', '$50,400', '$100,800'], ['24%', '$105,700', '$211,400'], ['32%', '$201,775', '$403,550'], ['35%', '$256,225', '$512,450'], ['37%', '$640,600', '$768,700']]}},
      chk('An investment earned $1,000 of interest, taxed at an example rate of 22%. What do you keep after tax?', '$780', ['$220', '$1,000', '$978'], ['That is the tax, not what you keep.', 'That ignores the tax altogether.', 'That subtracts $22, not 22%.'], 'Tax is 22% of $1,000 = $220, so you keep 1,000 − 220 = $780.')
    ]}
  ],
  terms: [['After-tax return', 'What you keep once tax is paid.'], ['Realised gain', 'A profit locked in by selling.'], ['Taxable account', 'A regular brokerage account with no special tax treatment.']],
  recap: ['Interest, dividends and gains can all be taxed.', 'Gains are usually taxed when you sell.', 'Check official IRS guidance; this is not advice.'],
  sources: [SRC.infl2026, SRC.infl2027, SRC.brackets, SRC.tc409, SRC.tc404, SRC.tc403],
  quiz: [
    q('F', 'concept', 'In a taxable account, when is a gain on a share usually taxed?', 'When you sell it', ['Every day it rises in value', 'When you first buy the share', 'Only when the company is closed'], 'An unsold rise is not usually taxed; selling realises the gain.'),
    q('F', 'concept', 'What is an after-tax return?', 'What you keep once tax is paid', ['The return before any tax is taken', 'The tax a broker charges per trade', 'The interest the IRS pays to savers'], 'After-tax return is what matters for reaching your goals.'),
    c('A', 'A $2,000 gain is taxed at an example rate of 15%. What is the tax?', 'share', [2000, 15], 'usd', [1700, 30, 2150], ok => `Take 15% of $2,000: 2,000 × 0.15 = ${ok} in tax.`),
    c('A', 'You earn $800 of interest and pay $176 in tax. What do you keep?', 'diff', [800, 176], 'usd', [976, 176, 22], ok => `Subtract the tax from the interest: 800 − 176 = ${ok} kept.`),
    q('A', 'scenario', 'Your share rose $3,000 this year but you haven’t sold it. In a taxable account, what tax is due on that rise?', 'Usually none until you sell', ['The full $3,000 is owed as tax now', 'Tax on half the rise is due each year', 'A fixed fee of $100 per share held'], 'Unrealised gains are generally not taxed until sold.'),
    q('A', 'scenario', 'You plan to sell a large winner next week. When is the best time to think about tax?', 'Before you sell', ['Only when you file next year', 'Never, since tax is automatic', 'Only if the broker reminds you'], 'Once you sell, the tax choices have already been made.'),
    q('N', 'reasoning', 'Why does tax timing give investors some control?', 'Gains are usually taxed only when realised', ['Investors can freely choose their own tax rate each year', 'Brokers decide when tax is charged', 'Tax is the same whatever you do'], 'Choosing when to sell affects when, and sometimes how, gains are taxed.'),
    q('N', 'reasoning', 'Why use official IRS guidance rather than general lessons for real decisions?', 'Rules are detailed and depend on your situation', ['General lessons are always wrong about the rules in detail', 'The IRS sells investment products', 'Tax rules never change over time'], 'Your income, filing status and state all shape the actual rules.')
  ]
},
{
  title: 'Cost Basis and Gains', level: 'Foundational', minutes: 5,
  objectives: ['Define cost basis.', 'Calculate a gain or loss on a sale.', 'Explain why basis records matter.'],
  intro: 'To work out a gain or loss, you need to know what you paid. That figure, called the cost basis, is the starting point for nearly every investment tax calculation, so keeping good records of it matters.',
  sections: [
    {h: 'Basis and gain', blocks: [
      {p: 'Your **cost basis** is generally what you paid for an investment. For stocks and bonds, the IRS describes it as the purchase price plus any additional costs, such as commissions. When you sell, your **gain or loss** is the sale amount, minus selling costs, minus the basis. If you bought 50 shares at $40 with a $5 fee, your basis is $2,005. If you later sell them for $55 each with a $5 fee, you receive $2,745, and the gain is 2,745 − 2,005 = $740. When you buy the same investment at several prices over time, each purchase, called a **lot**, has its own basis and date. Reinvested dividends also buy new lots, adding to your basis.'},
      {table: {head: ['Item', 'Amount'], rows: [['Bought 50 × $40', '$2,000'], ['Buy fee', '$5'], ['Cost basis', '$2,005'], ['Sold 50 × $55, less $5 fee', '$2,745'], ['Gain', '$740']]}}
    ]},
    {h: 'Which lots you sell', blocks: [
      {p: 'If you hold several lots and sell only part, which lots count as sold affects the gain. Many brokers use **first in, first out** by default, treating the oldest shares as sold first. Some let you choose **specific lots**, such as those with the highest basis, which gives a smaller gain now. Brokers generally track basis for investments bought in recent years and report it to you, but it is still wise to keep your own records of purchases, reinvested dividends and transfers. The IRS advises keeping records that support figures on your return, and basis records may be needed for many years, until the investment is sold and beyond.'},
      chk('You bought 100 shares at $30 with a $5 fee. What is your cost basis?', '$3,005', ['$3,000', '$2,995', '$35'], ['That leaves out the fee.', 'That subtracts the fee.', 'That adds the fee to one share price.'], 'Basis is 100 × $30 = $3,000, plus the $5 fee: $3,005.')
    ]}
  ],
  terms: [['Cost basis', 'What you paid for an investment, generally including costs.'], ['Lot', 'Shares bought together at one price and date.'], ['First in, first out', 'Treating the oldest shares as sold first.']],
  recap: ['Gain = sale proceeds − basis.', 'Each purchase is a lot with its own basis.', 'Keep your own records of basis.'],
  sources: [SRC.tc703, SRC.p551, SRC.recordkeeping, SRC.keepRecords],
  quiz: [
    q('F', 'concept', 'What is cost basis?', 'What you paid, generally including costs', ['The current market price of a share on the exchange', 'The yearly dividend a share pays', 'The tax rate on each investment'], 'Basis is the starting point for working out gains and losses.'),
    q('F', 'concept', 'What is a lot in investing records?', 'Shares bought together at one price and date', ['A very large order of a thousand or more shares at once', 'A group of shares from different firms', 'The yearly tax form from a broker'], 'Each lot keeps its own basis and purchase date.'),
    c('A', 'Your basis is $4,200 and you sell for $5,100 after costs. What is the gain?', 'diff', [5100, 4200], 'usd', [9300, 4200, 1.2], ok => `Subtract basis from proceeds: 5,100 − 4,200 = ${ok}.`),
    c('A', 'You bought 80 shares at $25 and paid a $4 fee. What is the basis?', 'sum', [2000, 4], 'usd', [2000, 1996, 29], ok => `80 × $25 = $2,000; add the $4 fee: ${ok}.`),
    c('A', 'Basis $3,600; you sell for $3,150 after costs. What is the result?', 'diff', [3150, 3600], 'usd', [450, 6750, 3150], ok => `Subtract basis from proceeds: 3,150 − 3,600 = ${ok}, a loss.`),
    q('A', 'scenario', 'You hold lots bought at $20 and $35 and sell some at $40. Which lot gives the smaller gain?', 'The lot bought at $35', ['The lot bought at $20', 'Both give exactly the same gain', 'Neither, since lots don’t affect gains'], 'A higher basis means a smaller gain on the same sale price.'),
    q('N', 'reasoning', 'Why keep your own basis records even if a broker tracks them?', 'Transfers and old purchases may be missing', ['Brokers are banned from tracking any client’s basis', 'The IRS rejects broker records', 'Basis changes every single day'], 'Your own records cover gaps such as transfers and older lots.'),
    q('N', 'reasoning', 'Why do reinvested dividends add to your cost basis?', 'They buy new shares you have paid for', ['They are a gift that needs no record', 'They lower the price of the older shares you own', 'They cancel the tax on the dividend'], 'Each reinvestment is a purchase, creating a new lot with its own basis.')
  ]
},
{
  title: 'Short-Term and Long-Term Gains', level: 'Applied', minutes: 5,
  objectives: ['Distinguish short-term and long-term gains.', 'Explain why holding time affects tax.', 'Compare after-tax results with example rates.'],
  intro: 'How long you hold an investment before selling can change how its gain is taxed. In the US, gains on assets held more than a year are generally taxed at lower rates than gains on assets held a year or less.',
  sections: [
    {h: 'The holding period', blocks: [
      {p: 'A **short-term** gain comes from selling an asset held a year or less; it is generally taxed as **ordinary income**, at your regular marginal rate. A **long-term** gain comes from an asset held more than a year; it is generally taxed at **lower rates**, which depend on your income and filing status. The IRS counts the holding period from the day after you buy up to and including the day you sell. Long-term gains are taxed at **0%, 15% or 20%**, depending on taxable income. For tax year 2025, the 0% rate applies up to $48,350 of taxable income for single filers ($96,700 for married couples filing jointly), and the 20% rate starts above $533,400 for single filers ($600,050 jointly). Short-term gains are taxed at ordinary rates, from 10% to 37%. The calculations below use example rates, because your rate depends on your whole income. Because the difference can be large, active trading in a taxable account, where most gains are short-term, often keeps less after tax than holding for longer, even with the same return before tax.'},
      {table: {head: ['', 'Short-term', 'Long-term'], rows: [['Held', 'A year or less', 'More than a year'], ['General treatment', 'Ordinary income', 'Lower rates'], ['Example rate', '24%', '15%'], ['Tax on $5,000 gain', '$1,200', '$750']]}}
    ]},
    {h: 'Using it sensibly', blocks: [
      {p: 'If a holding is close to the one-year mark, waiting a short time before selling can lower the tax on its gain. But tax should not be the only reason to hold: if your reason for owning an investment has changed, holding on just for tax can cost more than the tax saved if the price falls. Losses also have holding periods, which matter when they are used against gains, as Lesson 5 explains. Remember that tax-advantaged accounts such as IRAs and 401(k)s work differently: trades inside them generally don’t create yearly capital-gains tax, which is one reason they suit active rebalancing.'},
      chk('A $6,000 gain is taxed at an example 22% if short-term or 15% if long-term. How much tax does long-term save?', '$420', ['$900', '$1,320', '$7'], ['That is the long-term tax, not the saving.', 'That is the short-term tax, not the saving.', 'That is the gap in rates, not dollars.'], 'Short-term tax $1,320; long-term $900; saving 1,320 − 900 = $420.')
    ]}
  ],
  terms: [['Short-term gain', 'A gain on an asset held a year or less.'], ['Long-term gain', 'A gain on an asset held more than a year.'], ['Ordinary income', 'Income taxed at regular marginal rates.']],
  recap: ['Held a year or less: generally ordinary income.', 'Held more than a year: 0%, 15% or 20% (tax year 2025).', 'Don’t let tax override a changed investment view.'],
  sources: [SRC.tc409, SRC.infl2026, SRC.brackets],
  quiz: [
    q('F', 'concept', 'For tax year 2025, which rates does the IRS list for long-term capital gains?', '0%, 15% and 20%', ['10%, 12% and 22%', '5%, 10% and 15%', '24%, 32% and 37%'], 'IRS Topic 409 lists 0%, 15% and 20%, depending on taxable income.'),
    q('F', 'concept', 'Gains on assets held a year or less are generally taxed how?', 'As ordinary income', ['At a rate of zero for everyone', 'As a gift from the buyer', 'Only when the money is spent'], 'Short-term gains are generally taxed at your regular marginal rate.'),
    c('A', 'A $4,000 short-term gain is taxed at an example 24%. What is the tax?', 'share', [4000, 24], 'usd', [3040, 96, 1000], ok => `Take 24% of $4,000: 4,000 × 0.24 = ${ok}.`),
    c('A', 'A $4,000 long-term gain is taxed at an example 15%. What do you keep?', 'share', [4000, 85], 'usd', [600, 4600, 3985], ok => `You keep 85% of $4,000: 4,000 × 0.85 = ${ok}.`),
    q('A', 'scenario', 'You bought a fund 11 months and 3 weeks ago and want to sell for a planned purchase next month. What fits?', 'Consider waiting until past one year', ['Sell today, since timing never matters', 'Sell today and buy it back tomorrow', 'Hold it for ten more years regardless'], 'A short wait can move the gain to long-term treatment.'),
    q('A', 'scenario', 'A company you hold has a serious problem, but selling now means a short-term gain. What fits?', 'Weigh the risk of holding against the tax', ['Always hold to avoid short-term tax', 'Sell twice to split the gain', 'Ignore the problem until next year'], 'Holding only for tax can cost more than the tax if the price falls.'),
    q('N', 'reasoning', 'Why can active trading in a taxable account keep less after tax?', 'Most of its gains are short-term', ['Active traders pay no tax at all on short-term trades', 'Long-term gains are taxed higher', 'Brokers tax each trade directly'], 'Short-term gains are generally taxed at higher ordinary-income rates.'),
    q('N', 'reasoning', 'Why do trades inside an IRA generally not create yearly capital-gains tax?', 'The account itself has special tax treatment', ['IRAs can only hold cash', 'Trades in IRAs are not allowed under any of the rules', 'IRA gains are taxed every day'], 'Tax applies to contributions and withdrawals, not to each trade inside.')
  ]
},
{
  title: 'Dividends and Interest', level: 'Applied', minutes: 5,
  objectives: ['Explain how interest is generally taxed.', 'Distinguish qualified and ordinary dividends.', 'Calculate after-tax income with example rates.'],
  intro: 'Income paid by investments is usually taxed in the year it is paid, even if you reinvest it. How it is taxed depends on whether it is interest or dividends, and on the type of dividend.',
  sections: [
    {h: 'Interest and dividends', blocks: [
      {p: '**Interest** from bonds, savings accounts and certificates of deposit is generally taxed as ordinary income. Interest on US Treasury securities is generally exempt from state and local income tax, and interest on many municipal bonds is generally exempt from federal income tax, though rules vary. **Dividends** come in two main types. **Qualified dividends**, generally from US companies and some foreign ones where you met a minimum holding period, are generally taxed at the lower long-term rates. **Ordinary dividends** that don’t qualify, including many from REITs and bond funds, are generally taxed as ordinary income. The IRS says qualified dividends are ordinary dividends that qualify for the lower capital-gain rates, and the payer marks which are qualified on **Form 1099-DIV**. Payers generally send a 1099-DIV for dividends of $10 or more and a **Form 1099-INT** for interest of $10 or more, but taxable income must be reported even if no form arrives.'},
      {table: {head: ['Income', 'General federal treatment'], rows: [['Bank and bond interest', 'Ordinary income'], ['US Treasury interest', 'Federal tax; generally no state tax'], ['Many municipal bonds', 'Generally no federal tax'], ['Qualified dividends', 'Lower rates'], ['Ordinary dividends', 'Ordinary income']]}}
    ]},
    {h: 'Reinvested income', blocks: [
      {p: 'A common surprise is that **reinvested** dividends and interest are taxed in the same way as cash payments, in the year they are paid. You may owe tax without having received any cash. The reinvested amount adds to your cost basis, as Lesson 2 explained, so you won’t be taxed on it again when you sell. Funds also pay out **capital-gain distributions** when they sell holdings at a profit, and these are generally taxable to you even if you just bought the fund. This is one reason some investors check a fund’s expected distributions before buying near the end of the year in a taxable account.'},
      chk('A fund paid you $600 of qualified dividends, all reinvested, taxed at an example 15%. What tax is due?', '$90', ['$0', '$600', '$510'], ['Reinvested dividends are still taxed.', 'That is the full dividend, not the tax.', 'That is what remains after tax.'], 'Reinvesting doesn’t avoid tax: 600 × 0.15 = $90.')
    ]}
  ],
  terms: [['Qualified dividend', 'A dividend generally taxed at lower long-term rates.'], ['Ordinary dividend', 'A dividend taxed as ordinary income.'], ['Capital-gain distribution', 'A fund’s payout of gains from selling holdings.']],
  recap: ['Interest is generally ordinary income.', 'Qualified dividends generally get lower rates.', 'Reinvested income is still taxed.'],
  sources: [SRC.tc404, SRC.tc403, SRC.tc409],
  quiz: [
    q('F', 'concept', 'How is interest from a bank savings account generally taxed?', 'As ordinary income', ['At the lower long-term rates', 'It is never taxed at all', 'Only when the account closes'], 'Bank and bond interest is generally taxed at regular rates.'),
    q('F', 'concept', 'Which dividends are generally taxed at lower rates?', 'Qualified dividends', ['All REIT dividends', 'Dividends paid in cash only', 'Dividends under $100 a year'], 'Qualified dividends generally receive long-term rates.'),
    c('A', 'You earn $1,500 of bond interest, taxed at an example 22%. What is the tax?', 'share', [1500, 22], 'usd', [1170, 68, 330.5], ok => `Take 22% of $1,500: 1,500 × 0.22 = ${ok}.`),
    c('A', 'You receive $900 of qualified dividends taxed at an example 15%. What do you keep?', 'share', [900, 85], 'usd', [135, 1035, 885], ok => `You keep 85% of $900: 900 × 0.85 = ${ok}.`),
    q('A', 'scenario', 'You reinvested all dividends and received no cash. A friend says no tax is due. What fits?', 'Tax is generally still due on them', ['Your friend is right; no cash, no tax', 'Tax is due only if you sell the fund', 'Tax is due only on half the amount'], 'Reinvested dividends are taxed in the year they are paid.'),
    q('A', 'scenario', 'In December, you plan to buy a fund in a taxable account just before a large distribution. What fits?', 'Check the expected distribution first', ['Buy now, since distributions are tax-free', 'Buy double to get more distribution', 'Ignore it, since funds don’t distribute'], 'A distribution soon after buying can create tax on gains you didn’t share in.'),
    q('N', 'reasoning', 'Why aren’t reinvested dividends taxed again when you sell?', 'They are added to your cost basis', ['They are always tax-free', 'Brokers pay the tax for you', 'Sales are never taxed at all'], 'Adding them to basis reduces the gain on sale by the same amount.'),
    q('N', 'reasoning', 'Why might REIT dividends keep less after tax than some share dividends?', 'Many are taxed as ordinary income', ['REITs pay no dividends at all', 'REIT dividends are taxed twice yearly', 'Share dividends are never taxed'], 'Ordinary rates are generally higher than qualified-dividend rates.')
  ]
},
{
  title: 'Losses and Offsetting Gains', level: 'Applied', minutes: 5,
  objectives: ['Explain how capital losses offset gains.', 'Describe tax-loss harvesting.', 'Recognise that wash-sale rules limit it.'],
  intro: 'Losses are painful, but in a taxable account a realised loss can reduce the tax on your gains. Investors sometimes sell losers on purpose to do this, though rules limit how it can be done.',
  sections: [
    {h: 'Netting gains and losses', blocks: [
      {p: 'When you sell investments at a loss in a taxable account, the **capital loss** can generally offset capital gains realised in the same year. Losses are matched against gains following IRS rules that take holding periods into account, and the result is your **net** capital gain or loss. If losses exceed gains, you can generally use up to **$3,000** of the excess against other income each year ($1,500 if married filing separately) and **carry forward** the rest to later years. Losses inside IRAs and 401(k)s generally cannot be used this way, since those accounts aren’t taxed trade by trade.'},
      {table: {head: ['Item', 'Example'], rows: [['Gains realised this year', '$8,000'], ['Losses realised this year', '$3,500'], ['Net gain', '$4,500'], ['Example tax at 15%', '$675 instead of $1,200']]}}
    ]},
    {h: 'Tax-loss harvesting and wash sales', blocks: [
      {p: '**Tax-loss harvesting** means selling an investment at a loss to use that loss against gains, often replacing it with a similar, but not identical, investment to stay invested. **Wash-sale rules** limit this: if, within **30 days before or after** the sale, you buy substantially identical stock or securities, including buying them in your IRA or Roth IRA, you cannot deduct the loss for now. In most cases it is added to the basis of the new shares. IRS Publication 550 gives this example: buy 100 shares for $1,000, sell them for $750, then buy 100 again within 30 days for $800; the $250 loss is disallowed and the new basis is $1,050. Whether two different funds are “substantially identical” depends on the facts, so check IRS guidance or a tax professional before harvesting. Harvesting delays tax rather than removing it, because the replacement has a lower basis.'},
      chk('You realised $7,000 of gains and $2,600 of losses this year. What is your net gain?', '$4,400', ['$9,600', '$2,600', '$7,000'], ['That adds losses to gains.', 'That is only the losses.', 'That ignores the losses.'], 'Subtract losses from gains: 7,000 − 2,600 = $4,400 net gain.')
    ]}
  ],
  terms: [['Capital loss', 'A loss realised by selling below basis.'], ['Tax-loss harvesting', 'Selling at a loss to offset gains.'], ['Wash sale', 'A loss sale paired with a quick repurchase, which limits the loss.']],
  recap: ['Realised losses generally offset gains.', 'Up to $3,000 of extra loss a year can offset other income; the rest carries forward.', 'Buying back within 30 days can make it a wash sale.'],
  sources: [SRC.tc409, SRC.p550],
  quiz: [
    q('F', 'concept', 'In a taxable account, what can a realised capital loss generally do?', 'Offset capital gains', ['Raise your yearly IRA limit', 'Cancel tax on your wages', 'Turn short-term gains long-term'], 'Losses reduce the net gain on which tax is figured.'),
    q('F', 'concept', 'Under IRS wash-sale rules, how long a window before or after a loss sale counts?', '30 days', ['3 days', '90 days', '365 days'], 'Publication 550 uses 30 days before or after the sale.'),
    c('A', 'You realised $9,500 of gains and $4,000 of losses. What is the net gain?', 'diff', [9500, 4000], 'usd', [13500, 4000, 2.4], ok => `Subtract losses from gains: 9,500 − 4,000 = ${ok}.`),
    c('A', 'Harvesting cut your net gain by $3,000, taxed at an example 15%. How much tax is deferred?', 'share', [3000, 15], 'usd', [2550, 20, 3015], ok => `Take 15% of $3,000: 3,000 × 0.15 = ${ok} deferred.`),
    q('A', 'scenario', 'You sell a fund at a loss and buy the same fund back two days later. What is the likely issue?', 'Wash-sale rules may disallow the loss', ['Nothing; the loss counts in full', 'The gain becomes long-term instead', 'The broker will cancel both trades'], 'A quick repurchase of the same investment triggers wash-sale rules.'),
    q('A', 'scenario', 'An IRA fund is down $2,000. Can you harvest that loss against taxable gains?', 'Generally no; IRA trades aren’t taxed that way', ['Yes, any loss anywhere counts', 'Yes, but only in December', 'Yes, if you buy it back in the IRA'], 'Losses inside tax-advantaged accounts generally can’t offset taxable gains.'),
    q('N', 'reasoning', 'Why does harvesting usually delay tax rather than remove it?', 'The replacement has a lower basis', ['Harvested losses must be repaid', 'The IRS reverses it the next year', 'Losses can only be used once a decade'], 'A lower basis means a bigger gain, and more tax, when you later sell.'),
    q('N', 'reasoning', 'Why do investors replace a harvested fund with a similar, not identical, one?', 'To stay invested without a wash sale', ['Identical funds are illegal to buy', 'Similar funds always perform better', 'Brokers require a different fund'], 'Staying invested avoids missing a rebound while respecting the rules.')
  ]
},
{
  title: 'Tax-Advantaged Accounts', level: 'Applied', minutes: 5,
  objectives: ['Compare taxable, traditional and Roth accounts.', 'Recall the 2026 IRA and 401(k) limits.', 'Explain why these accounts suit long-term investing.'],
  intro: 'Retirement accounts such as IRAs and 401(k)s offer tax advantages in exchange for rules about contributions and withdrawals. Unit 9 introduced them; this lesson looks at how they change the tax picture for investors.',
  sections: [
    {h: 'Three kinds of account', blocks: [
      {p: 'In a **taxable** account, you invest money already taxed, and interest, dividends and realised gains are taxed along the way. In a **traditional** IRA or 401(k), contributions may be deductible or made before tax, investments grow without yearly tax, and withdrawals are generally taxed as ordinary income. In a **Roth** IRA or Roth 401(k), contributions are made after tax, growth is not taxed yearly, and qualified withdrawals are tax-free. For 2026, the IRS limit for employee contributions to a 401(k) is $24,500, and the IRA limit is $7,500 across all your traditional and Roth IRAs, with extra catch-up amounts for older savers. For 2027, the IRS has raised the 401(k) limit to $25,500, and the IRA limit stays $7,500. Limits change most years, so check IRS.gov for the current year.'},
      {table: {head: ['', 'Taxable', 'Traditional', 'Roth'], rows: [['Money in', 'After tax', 'Often before tax', 'After tax'], ['Yearly tax on growth', 'Yes', 'No', 'No'], ['Withdrawals', 'Gains taxed when sold', 'Taxed as income', 'Qualified: tax-free'], ['2026 limit', 'None', 'IRA $7,500; 401(k) $24,500', 'Same shared limits']]}}
    ]},
    {h: 'Why they help', blocks: [
      {p: 'Because these accounts don’t tax each dividend or sale, money that would have gone to yearly tax stays invested and can compound. Rebalancing and changing funds inside them doesn’t trigger capital-gains tax. The trade-offs are rules: limits on how much you can put in each year, and, in general, taxes and possible penalties on withdrawals before a set age, with some exceptions. Choosing between traditional and Roth often depends on whether you expect your tax rate to be higher now or in retirement. Many investors use a mix. The IRS pages on IRAs list current rules.'},
      chk('In 2026 you put $4,800 into a Roth IRA. How much more fits under the shared $7,500 IRA limit?', '$2,700', ['$7,500', '$12,300', '$19,700'], ['That ignores what you already put in.', 'That adds the two amounts.', 'That uses the 401(k) limit.'], 'The IRA limit is shared: 7,500 − 4,800 = $2,700 left for 2026.')
    ]}
  ],
  terms: [['Traditional account', 'Often pre-tax money in; withdrawals taxed as income.'], ['Roth account', 'After-tax money in; qualified withdrawals tax-free.'], ['Contribution limit', 'The most you can put in each year.']],
  recap: ['No yearly tax on growth in IRAs and 401(k)s.', '2026 limits: IRA $7,500; 401(k) $24,500. For 2027: $7,500 and $25,500.', 'Withdrawal rules are the trade-off.'],
  sources: [SRC.irs2026, SRC.irs2027, SRC.iraLimits, SRC.iras, SRC.k401],
  quiz: [
    q('F', 'concept', 'What is the 2026 IRA contribution limit across all your IRAs, before catch-up amounts?', '$7,500', ['$24,500', '$6,500', '$15,000'], 'The IRS set the 2026 IRA limit at $7,500, shared across IRAs.'),
    q('F', 'concept', 'In a Roth IRA, how are qualified withdrawals generally taxed?', 'They are tax-free', ['As ordinary income', 'At long-term gain rates', 'At a flat 10% rate'], 'Roth contributions are taxed first, so qualified withdrawals are tax-free.'),
    c('A', 'You put $15,000 into your 401(k) in 2026. How much more fits under the $24,500 limit?', 'diff', [24500, 15000], 'usd', [39500, 15000, 7500], ok => `Subtract what you put in from the limit: 24,500 − 15,000 = ${ok}.`),
    c('A', 'You split the full 2026 IRA limit evenly between a Roth and a traditional IRA. How much in each?', 'ratio', [7500, 2], 'usd', [7500, 15000, 2500], ok => `Divide the shared $7,500 limit by 2: ${ok} each.`),
    q('A', 'scenario', 'You rebalance inside your 401(k), selling a fund with a big gain. What tax is due now?', 'Generally none for that trade', ['Short-term gain tax on the full sale', 'Long-term gain tax on the gain', 'A 10% fee on the amount moved'], 'Trades inside the account generally don’t create yearly capital-gains tax.'),
    q('A', 'scenario', 'You expect a much higher tax rate in retirement than today. Which account type may suit you?', 'A Roth account', ['A traditional account only', 'A taxable account only', 'None; all are identical'], 'Paying tax now at a lower rate can beat paying later at a higher one.'),
    q('N', 'reasoning', 'Why can tax-advantaged accounts grow faster than taxable ones over time?', 'Money not paid in yearly tax keeps compounding', ['They earn a guaranteed higher return than other accounts', 'They can only hold growth shares', 'Brokers add bonuses to them'], 'Avoiding yearly tax drag leaves more invested to grow.'),
    q('N', 'reasoning', 'What is the main trade-off of retirement accounts?', 'Limits and rules on contributions and withdrawals', ['They can’t hold index funds', 'They always charge much higher fees than taxable accounts', 'They pay no interest on cash'], 'Tax benefits come with yearly limits and rules on early withdrawals.')
  ]
},
{
  title: 'Asset Location', level: 'Applied', minutes: 5,
  objectives: ['Define asset location.', 'Match investment types to account types.', 'Keep the overall allocation in view.'],
  intro: 'Asset allocation decides what you own. Asset location decides where you hold it: which investments go in taxable accounts and which in tax-advantaged ones, to lower the total tax you pay.',
  sections: [
    {h: 'Matching investments to accounts', blocks: [
      {p: '**Asset location** places investments in the account type where they are taxed least, without changing your overall mix. A common general approach: hold **tax-inefficient** investments, those producing lots of ordinary income such as taxable bonds, REITs or high-turnover funds, in tax-advantaged accounts, where yearly income isn’t taxed. Hold **tax-efficient** investments, such as broad index share funds with low turnover and mainly qualified dividends, in taxable accounts, where their gains can be deferred until sale and taxed at long-term rates. Municipal bonds, already generally free of federal tax, usually belong in taxable accounts if anywhere.'},
      {table: {head: ['Investment', 'Tax profile', 'Common location'], rows: [['Taxable bond fund', 'Ordinary interest', 'IRA or 401(k)'], ['REIT fund', 'Mostly ordinary dividends', 'IRA or 401(k)'], ['Broad share index fund', 'Low turnover, qualified dividends', 'Taxable'], ['Municipal bond fund', 'Generally federally tax-free', 'Taxable']]}}
    ]},
    {h: 'Keeping it simple', blocks: [
      {p: 'Asset location is a refinement, not a requirement. It matters most when you have significant money in both taxable and tax-advantaged accounts. Your **overall allocation**, across all accounts, should still match your plan; location only decides where each piece sits. It can make rebalancing a little harder, since you may need to adjust within several accounts. Rules of thumb have exceptions too: a Roth account’s growth is never taxed, so some investors prefer to keep their highest-growth holdings there. If location becomes complicated, a simple approach that you follow is better than a perfect one you don’t.'},
      chk('You hold $40,000 of bonds; your $30,000 IRA holds only bonds. How much bond money sits in taxable?', '$10,000', ['$40,000', '$30,000', '$70,000'], ['That is all the bonds.', 'That is the IRA amount, not the bonds left over.', 'That is the taxable account size.'], 'Bonds total $40,000; $30,000 sit in the IRA, so 40,000 − 30,000 = $10,000 in taxable.')
    ]}
  ],
  terms: [['Asset location', 'Choosing which account holds each investment.'], ['Tax-inefficient', 'Producing lots of income taxed at ordinary rates.'], ['Tax-efficient', 'Producing little taxable income until sold.']],
  recap: ['Location is where; allocation is what.', 'Tax-inefficient holdings often go in IRAs.', 'Keep the overall mix on plan.'],
  sources: [SRC.iras, SRC.k401],
  quiz: [
    q('F', 'concept', 'What does asset location decide?', 'Which account holds each investment', ['What mix of shares and bonds to own', 'Which country your broker is based in', 'When to sell each investment you own'], 'Location changes where things sit, not the overall mix.'),
    q('F', 'concept', 'Which holding is generally the most tax-inefficient?', 'A taxable bond fund', ['A broad share index fund', 'A municipal bond fund', 'A low-turnover growth fund'], 'Bond interest is generally taxed at ordinary rates each year.'),
    c('A', 'Your taxable account is $50,000 and IRA $30,000. What share of the total is in the IRA?', 'pctOf', [30000, 80000], 'pct1', [30, 60, 166.7], ok => `Divide the IRA by the total: 30,000 ÷ 80,000 = ${ok}.`),
    c('A', 'Moving $20,000 of bonds paying 4% into an IRA shelters how much interest a year?', 'share', [20000, 4], 'usd', [80, 20800, 5000], ok => `Take 4% of $20,000: 20,000 × 0.04 = ${ok} a year.`),
    q('A', 'scenario', 'You hold a REIT fund in a taxable account and have room in your IRA. What fits under common guidance?', 'Consider holding the REIT fund in the IRA', ['Keep it taxable, since REITs are tax-free', 'Sell it and hold only cash instead', 'Hold it in both accounts at once'], 'Many REIT dividends are taxed as ordinary income, which an IRA shelters.'),
    q('A', 'scenario', 'After relocating assets, your overall mix shifted from 60/40 to 70/30. What fits?', 'Adjust holdings to restore the 60/40 plan', ['Keep it; location matters more than the overall mix', 'Move all money into one account', 'Ignore the mix from now on'], 'Location should never change the overall allocation you planned.'),
    q('N', 'reasoning', 'Why do broad share index funds often suit taxable accounts?', 'Low turnover defers most gains until sale', ['They are never taxed at all', 'IRAs can’t hold index funds', 'Their dividends are taxed higher'], 'Few distributions and long holding periods keep yearly tax low.'),
    q('N', 'reasoning', 'Why might some investors keep high-growth holdings in a Roth?', 'Roth growth is never taxed on qualified withdrawal', ['Roth accounts guarantee strong growth on whatever they hold', 'Growth shares are banned elsewhere', 'Roth accounts have no limits'], 'Putting the biggest expected gains where they are tax-free maximises the benefit.')
  ]
},
{
  title: 'Turnover and Tax Drag', level: 'Applied', minutes: 5,
  objectives: ['Define tax drag.', 'Link turnover to taxes.', 'Compare after-tax growth over time.'],
  intro: 'Tax drag is the reduction in growth caused by paying tax along the way. Frequent trading and high-turnover funds increase it, and over many years the difference can be large.',
  sections: [
    {h: 'What tax drag does', blocks: [
      {p: '**Tax drag** is the gap between a portfolio’s return before tax and its return after tax. Each time you pay tax from an investment, that money stops compounding. **Turnover**, the share of a portfolio sold and replaced in a year, drives much of it: high turnover realises gains often, many of them short-term, while low turnover lets gains build untaxed until you sell. A fund with 80% yearly turnover realises far more gains than an index fund with 3%. Fund documents report turnover, and some report after-tax returns, which help compare funds for a taxable account. Higher earners can also owe the 3.8% **net investment income tax**, which the IRS applies above modified adjusted gross income of $200,000 for single filers and $250,000 for married couples filing jointly.'},
      {table: {head: ['', 'Low turnover', 'High turnover'], rows: [['Turnover', '3% a year', '80% a year'], ['Gains realised', 'Few', 'Many'], ['Mostly', 'Long-term, deferred', 'Short-term, yearly'], ['Tax drag', 'Small', 'Larger']]}}
    ]},
    {h: 'The long-run effect', blocks: [
      {p: 'Suppose two portfolios each earn 7% a year before tax. One loses 1 percentage point a year to tax drag, so it grows at about 6%. Over 30 years, $10,000 at 7% grows to roughly $76,000, while at 6% it grows to roughly $57,000. The gap comes entirely from tax paid along the way and the growth that money would have earned. Deferral is powerful because untaxed money keeps compounding. Of course, tax is still due when a taxable holding is finally sold, but generally at long-term rates and later. This is why tax-aware investors favour low turnover in taxable accounts.'},
      chk('A portfolio earns 8% a year before tax and loses 1.2 points to tax drag. What is its after-tax growth rate?', '6.8%', ['9.2%', '1.2%', '8%'], ['That adds the drag instead of subtracting.', 'That is the drag itself.', 'That ignores the drag.'], 'Subtract the drag from the return: 8 − 1.2 = 6.8% a year.')
    ]}
  ],
  terms: [['Tax drag', 'Growth lost to tax paid along the way.'], ['Turnover', 'The share of a portfolio sold and replaced each year.'], ['Deferral', 'Putting off tax until a later sale.']],
  recap: ['Tax paid along the way stops compounding.', 'High turnover usually means more tax drag.', 'Small yearly drag adds up over decades.'],
  sources: [SRC.tc559, SRC.tc409, SRC.brackets],
  quiz: [
    q('F', 'concept', 'What is tax drag?', 'Growth lost to tax paid along the way', ['The fee a broker charges you each time you trade', 'The delay in filing a tax return', 'A penalty for selling too early'], 'Money paid in tax each year stops compounding for you.'),
    q('F', 'concept', 'What does a fund’s turnover measure?', 'How much of it is sold and replaced yearly', ['How many new investors join the fund each year', 'How much the fund charges in fees', 'How often its price changes daily'], 'High turnover generally realises more gains, often short-term.'),
    c('A', 'A fund with $50 million sells and replaces $40 million a year. What is its turnover?', 'pctOf', [40, 50], 'pct1', [40, 125, 10], ok => `Divide the amount replaced by the fund size: 40 ÷ 50 = ${ok}.`),
    c('A', '$10,000 grows at 7% a year for 30 years. Roughly what is it worth?', 'fv', [10000, 0.07, 30], 'usd', [31000, 21000, 57435], ok => `10,000 × 1.07^30 ≈ ${ok}, with no tax taken along the way.`),
    c('A', 'A portfolio earns 6.5% before tax and 5.6% after. What is the tax drag?', 'diff', [6.5, 5.6], 'num1', [12.1, 5.6, 1.2], ok => `Subtract after-tax from pre-tax return: 6.5 − 5.6 = ${ok} points a year.`),
    q('A', 'scenario', 'Two similar funds have equal pre-tax returns; one has 5% turnover, one 90%. For a taxable account, which fits?', 'The 5% turnover fund', ['The 90% turnover fund', 'Either, as turnover never matters', 'Neither; hold only cash instead'], 'Lower turnover usually means less tax drag in a taxable account.'),
    q('N', 'reasoning', 'Why does a 1-point yearly tax drag matter so much over 30 years?', 'Lost money also loses its future growth', ['The drag itself grows by 1% every year you stay invested', 'Tax rates double after ten years', 'Small drags vanish over time'], 'Compounding magnifies every dollar removed along the way.'),
    q('N', 'reasoning', 'Why is deferral still valuable if tax is due on the final sale?', 'Untaxed money compounds in the meantime', ['Deferred tax is always cancelled once enough years pass', 'Deferred gains are never reported', 'Deferral lowers the price you pay'], 'Paying later lets the money that would have gone to tax keep earning.')
  ]
},
{
  title: 'Records and Reporting', level: 'Applied', minutes: 5,
  objectives: ['List the investment records to keep.', 'Understand yearly broker tax statements in general terms.', 'Know when to seek help.'],
  intro: 'Accurate records make tax time easier and help prove your figures if questions arise. This lesson covers what to keep, how long, and how broker statements fit in.',
  sections: [
    {h: 'What to keep', blocks: [
      {p: 'The IRS advises keeping records that support the income, deductions and credits on your return. For investors, that generally means: trade confirmations showing date, price, quantity and costs; records of reinvested dividends; statements showing cost basis, especially for investments transferred between brokers or inherited; yearly account statements; contribution records for IRAs, especially non-deductible ones; and the tax statements your brokers send. Records relating to property, such as investments, are generally kept until the period for the year you sell it has ended, which can mean many years after the purchase.'},
      {table: {head: ['Record', 'Why keep it'], rows: [['Trade confirmations', 'Prove basis and dates'], ['Reinvested dividends', 'Add to basis'], ['Transfer statements', 'Carry basis across brokers'], ['IRA contribution records', 'Track after-tax amounts'], ['Yearly tax statements', 'Report income and sales']]}}
    ]},
    {h: 'Statements and help', blocks: [
      {p: 'Each year, brokers generally send tax statements listing interest, dividends, distributions and sales, often with cost basis for recent purchases. Sales appear on **Form 1099-B**; investors then list them on **Form 8949** and total them on **Schedule D** of Form 1040. Check them against your own records; errors and missing basis do happen, particularly after transfers. Statements can be corrected and reissued, so wait for final versions if your broker says corrections are likely. When things become complex, such as many trades, foreign investments, inherited assets or harvesting across accounts, tax software or a qualified professional can help. In TradeQuest, all trades are simulated, so there is nothing to report, but the habits of good records are worth practising.'},
      chk('You bought shares in 2019 and sell them in 2026. How many years after purchase is the sale?', '7 years', ['3 years', '2,026 years', '26 years'], ['That is a common record period, not this gap.', 'That uses the year number itself.', 'That uses only the last two digits.'], 'Subtract the purchase year from the sale year: 2026 − 2019 = 7 years.')
    ]}
  ],
  terms: [['Trade confirmation', 'A broker’s record of a single trade.'], ['Tax statement', 'A yearly broker summary of income and sales.'], ['Corrected statement', 'A reissued tax statement fixing errors.']],
  recap: ['Keep trade, dividend and basis records.', 'Keep property records until after the sale year.', 'Check broker statements; seek help if complex.'],
  sources: [SRC.recordkeeping, SRC.keepRecords, SRC.f1099b, SRC.f8949, SRC.schD],
  quiz: [
    q('F', 'concept', 'Which record helps prove the cost basis of a share?', 'The trade confirmation', ['A news article about the company', 'A chart of last year’s prices', 'An email from a friend about it'], 'Confirmations show the date, price, quantity and costs of each trade.'),
    q('F', 'concept', 'How long should records about an investment generally be kept?', 'Until after the period for the sale year', ['Only for the month after buying, then they can be discarded', 'Until the first dividend arrives', 'One week after each statement'], 'Basis records matter until the sale is reported and its period ends.'),
    c('A', 'You received 12 monthly statements from each of 2 brokers. How many statements is that?', 'product', [12, 2], 'int', [14, 6, 122], ok => `Multiply statements by brokers: 12 × 2 = ${ok} statements.`),
    c('A', 'You made 36 trades in a year and have confirmations for 33. How many are missing?', 'diff', [36, 33], 'int', [69, 33, 11], ok => `Subtract what you have from the total: 36 − 33 = ${ok} missing.`),
    q('A', 'scenario', 'Your broker’s tax statement shows no basis for shares you transferred in. What fits?', 'Supply basis from your own records', ['Report a basis of zero for all of the transferred shares', 'Ignore those sales entirely', 'Use today’s price as the basis'], 'Missing basis can overstate gains; your records fill the gap.'),
    q('A', 'scenario', 'You inherited shares, hold funds abroad and harvested losses. What is sensible?', 'Consider a qualified tax professional', ['Guess the figures and file early', 'Skip reporting the complex parts', 'Ask an online forum for exact figures'], 'Complex situations are where professional help adds most value.'),
    q('N', 'reasoning', 'Why check broker tax statements against your own records?', 'Errors and missing basis can occur', ['Statements are always blank', 'The IRS ignores broker statements when checking returns', 'Records are needed only for fun'], 'Mistakes, especially after transfers, can change the tax you owe.'),
    q('N', 'reasoning', 'Why are record habits useful even with simulated trades?', 'They build skills for real investing later', ['Simulated trades must be reported on your yearly tax return', 'Records change simulated prices', 'The app taxes practice trades'], 'Practising record-keeping now makes it routine when money is real.')
  ]
},
{
  title: 'Practice: A Tax-Aware Review', level: 'Applied', minutes: 5,
  objectives: ['Estimate tax effects on practice results.', 'Compare short- and long-term outcomes with example rates.', 'Plan account choices for a sample investor.'],
  intro: 'In this practice, you will estimate how taxes would affect your TradeQuest practice results if they were real, using example rates, and then plan account choices for a sample investor.',
  sections: [
    {h: 'Estimate the tax effect', blocks: [
      {p: 'Open your TradeQuest trade history. Treat it as if it were a real taxable account, remembering that all trades are simulated and no tax applies. Because practice trades are held for minutes or days, any gains would be short-term. Total your realised gains and losses, net them, and apply an example ordinary-income rate such as 22% to any net gain. Then imagine the same net gain as long-term, at an example rate such as 15%. Compare the two. Note how much of your practice return would have gone to tax and how holding time changes the answer.'},
      {table: {head: ['Step', 'Example'], rows: [['Realised gains', '$2,400'], ['Realised losses', '$900'], ['Net gain', '$1,500'], ['Tax at example 22%', '$330'], ['Tax at example 15%', '$225']]}}
    ]},
    {h: 'Plan account choices', blocks: [
      {p: 'Now consider a sample investor with $20,000 to invest this year, a workplace 401(k) and no IRA yet. Using general ideas from this unit, sketch a plan: how much might go into the 401(k) or an IRA within the 2026 limits; whether traditional or Roth might suit if they expect a higher rate later; which holdings might sit in a taxable account; and what records they should keep. There is no single right answer, and real decisions depend on details this exercise leaves out. The aim is to practise asking the tax questions before acting, and knowing where to check the official rules.'},
      chk('A $1,500 net gain: example 22% short-term or 15% long-term. How much would long-term save?', '$105', ['$330', '$225', '$7'], ['That is the short-term tax.', 'That is the long-term tax.', 'That is the gap in rates, not dollars.'], 'Short-term $330; long-term $225; saving 330 − 225 = $105.')
    ]}
  ],
  terms: [['Example rate', 'A rate used for practice, not your actual rate.'], ['Net gain', 'Gains minus losses.'], ['Tax-aware plan', 'A plan that considers tax before acting.']],
  recap: ['Practice trades would be short-term if real.', 'Compare short- and long-term with example rates.', 'Ask tax questions before acting.'],
  sources: [SRC.irs2026, SRC.iras, SRC.recordkeeping],
  quiz: [
    q('F', 'concept', 'If TradeQuest practice trades were real, what kind of gains would they mostly be?', 'Short-term gains', ['Long-term gains', 'Qualified dividends', 'Tax-free Roth gains'], 'Holdings of minutes or days would be held a year or less.'),
    q('F', 'concept', 'Is tax due on TradeQuest practice trades?', 'No; they are simulated', ['Yes, at short-term rates', 'Yes, but only on gains', 'Only if you trade often'], 'Practice trades use simulated money, so nothing is reported.'),
    c('A', 'Practice gains are $3,200 and losses $1,100. What is the net gain?', 'diff', [3200, 1100], 'usd', [4300, 1100, 2.9], ok => `Subtract losses from gains: 3,200 − 1,100 = ${ok}.`),
    c('A', 'A $2,100 net gain is taxed at an example 22%. What is the tax?', 'share', [2100, 22], 'usd', [1638, 95, 2122], ok => `Take 22% of $2,100: 2,100 × 0.22 = ${ok}.`),
    c('A', 'A sample investor puts the full $7,500 IRA limit in from $20,000. How much is left?', 'diff', [20000, 7500], 'usd', [27500, 7500, 2.7], ok => `Subtract the IRA amount: 20,000 − 7,500 = ${ok} left to place.`),
    q('A', 'scenario', 'The sample investor expects a higher tax rate later. Which IRA type might suit?', 'A Roth IRA', ['A traditional IRA only', 'No IRA at all', 'Two traditional IRAs'], 'Paying tax at today’s lower rate can beat a higher rate later.'),
    q('N', 'reasoning', 'Why use example rates in this practice instead of real ones?', 'Real rates depend on personal details', ['Real rates are secret', 'Example rates are always correct', 'The IRS forbids real rates'], 'Actual rates vary with income, filing status and the law each year.'),
    q('N', 'reasoning', 'What is the main skill this tax-aware practice builds?', 'Asking tax questions before acting', ['Filing returns without help', 'Avoiding all investment tax', 'Predicting future tax laws'], 'Thinking about tax first keeps choices open that vanish after acting.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which investment income is generally taxed as ordinary income?', 'Bond interest', ['Qualified dividends', 'Unsold share gains', 'Roth withdrawals'], 'Interest from bonds and savings is generally taxed at regular rates.'),
  xc(1, 'A', 'A $1,200 interest payment is taxed at an example 24%. What do you keep?', 'share', [1200, 76], 'usd', [288, 1488, 1176], ok => `You keep 76% of $1,200: 1,200 × 0.76 = ${ok}.`),
  xc(2, 'A', 'You bought 60 shares at $45 with a $6 fee. What is your cost basis?', 'sum', [2700, 6], 'usd', [2700, 2694, 51], ok => `60 × $45 = $2,700; add the $6 fee: ${ok}.`),
  x(2, 'N', 'reasoning', 'Why does selling a higher-basis lot give a smaller gain?', 'Less of the sale price is profit', ['High-basis lots are completely tax-free when sold', 'Brokers discount older lots', 'Basis has no effect on gains'], 'Gain is proceeds minus basis, so a higher basis leaves a smaller gain.'),
  x(3, 'F', 'concept', 'For gains to be generally long-term, how long must an asset be held?', 'More than a year', ['At least one month', 'Exactly six months', 'At least ten years'], 'Gains on assets held more than a year generally get lower rates.'),
  xc(3, 'A', 'A $5,000 gain: example 24% short-term or 15% long-term. What does long-term save?', 'share', [5000, 9], 'usd', [750, 1200, 9], ok => `The rate gap is 9 points: 5,000 × 0.09 = ${ok} saved.`),
  x(4, 'A', 'scenario', 'You reinvest a fund’s $400 dividend. A friend says no tax applies since you got no cash. What fits?', 'It is generally still taxable', ['Your friend is right', 'It is taxed only when sold', 'Only half is taxable'], 'Reinvested dividends are taxed in the year they are paid.'),
  x(4, 'N', 'reasoning', 'Why might US Treasury interest suit a high-tax state resident?', 'It is generally free of state income tax', ['It is free of all federal and state tax everywhere', 'It pays double interest there', 'States pay part of the interest'], 'Treasury interest is generally exempt from state and local income tax.'),
  xc(5, 'A', 'You realised $12,000 of gains and $5,500 of losses. What is the net gain?', 'diff', [12000, 5500], 'usd', [17500, 5500, 2.2], ok => `Subtract losses from gains: 12,000 − 5,500 = ${ok}.`),
  x(5, 'F', 'concept', 'What do wash-sale rules limit?', 'Claiming a loss when you quickly rebuy', ['How many shares you may buy in a single tax year', 'The size of IRA contributions', 'Dividends paid by large firms'], 'A quick repurchase of the same investment generally disallows the loss for now.'),
  xc(6, 'A', 'You put $3,500 in a traditional IRA in 2026. How much more fits under the $7,500 limit?', 'diff', [7500, 3500], 'usd', [11000, 3500, 21000], ok => `Subtract from the shared limit: 7,500 − 3,500 = ${ok}.`),
  x(6, 'F', 'concept', 'What is the 2026 401(k) employee contribution limit, before catch-up amounts?', '$24,500', ['$7,500', '$19,500', '$30,000'], 'The IRS set the 2026 401(k) employee limit at $24,500.'),
  x(7, 'A', 'scenario', 'You hold a high-income bond fund in taxable and have IRA room. What does common guidance suggest?', 'Consider moving bonds into the IRA', ['Move the bonds into cash', 'Keep bonds taxable always', 'Hold no bonds anywhere'], 'Sheltering ordinary interest in an IRA can reduce yearly tax.'),
  x(7, 'N', 'reasoning', 'Why must asset location keep the overall mix unchanged?', 'Location is about tax, not about risk', ['Mixes are fixed by the IRS', 'Location sets the return each investment will earn', 'Each account needs a 60/40 mix'], 'The allocation sets your risk; location only decides where pieces sit.'),
  xc(8, 'A', 'A $40 million fund replaces $2 million of holdings a year. What is its turnover?', 'pctOf', [2, 40], 'pct1', [20, 2, 38], ok => `Divide the amount replaced by the fund size: 2 ÷ 40 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why do high-turnover funds usually cause more tax drag?', 'They realise more gains, often short-term', ['They pay no dividends at all, only gains taxed later', 'Turnover lowers the tax rate', 'They can only be held in IRAs'], 'Frequent selling turns deferred gains into taxable ones each year.'),
  x(9, 'F', 'concept', 'Which record carries cost basis when shares move between brokers?', 'Transfer statements', ['Company press releases', 'Daily price charts', 'Market news alerts'], 'Transfer records preserve basis that a new broker may not have.'),
  x(9, 'A', 'scenario', 'Your broker warns that tax statements may be corrected. What fits?', 'Wait for final versions if you can', ['File at once with the first one', 'Ignore any corrected statements', 'Make up the missing figures'], 'Corrected statements can change the figures you report.'),
  xc(10, 'A', 'A practice net gain of $1,800 at an example 22%. What would the tax be if real?', 'share', [1800, 22], 'usd', [1404, 82, 1822], ok => `Take 22% of $1,800: 1,800 × 0.22 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why is this unit not tax advice?', 'Rules depend on details it can’t know', ['Tax advice is never useful', 'The IRS bans tax lessons', 'Taxes don’t affect investors'], 'Income, filing status, state and current law all shape the real answer.')
];

module.exports = {unit: 69, tier: 'compact', status: 'complete', title: 'Taxes and Investing', lessons, exam, sources: SRC};
