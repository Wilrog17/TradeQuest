/* Unit 19: Cryptocurrency and Digital Assets (compact tier).
   Facts checked 2026-12-10:
   - Crypto asset investments are highly volatile and speculative; many platforms may not comply with securities laws;
     fraud is common (Investor.gov crypto asset alert, crypto scams alert).
   - Self-custody means holding your own private keys: lose the keys and the assets are generally lost; with third-party
     custody, if the platform fails, customers may be treated as unsecured creditors (Investor.gov custody bulletin).
   - Crypto assets that are not securities are not protected under SIPA; crypto is not FDIC insured (FINRA crypto risks).
   - The IRS treats digital assets as property; selling, exchanging or spending them can create taxable gains or losses
     (IRS digital assets page).
   Prices and returns in examples are fictional. No specific crypto asset is recommended. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cryptoAlert', 'cryptoCustody', 'cryptoScams', 'finraCrypto', 'irsDigital', 'risk', 'alloc', 'notInsured');

const lessons = [
{
  title: 'What Digital Assets Are', level: 'Foundational', minutes: 8,
  objectives: ['Define crypto and digital assets.', 'Explain how they differ from money in a bank.', 'Describe why they are considered speculative.'],
  intro: 'Crypto assets have gone from a niche experiment to something many people hear about daily. Before deciding whether they belong in any plan, it helps to understand what they are, what they are not and why regulators urge caution.',
  sections: [
    {h: 'A new kind of asset', blocks: [
      {p: 'A **crypto asset** is a digital asset recorded on a **blockchain**, a shared digital ledger. Examples include bitcoin, ether and thousands of other **tokens**. Some are meant to be used as a form of payment, some give access to a network or application, and some are mainly traded for speculation. Ownership is controlled by **private keys**, secret codes that authorize transfers. Unlike a bank deposit, a crypto asset is not a claim on a bank and is not backed by deposit insurance.'},
      {table: {head: ['Feature', 'Bank deposit', 'Crypto asset'], rows: [['Issued or held by', 'A bank', 'A blockchain network'], ['Government deposit insurance', 'Yes, up to limits', 'No'], ['Price stability', 'Fixed in dollars', 'Can swing widely'], ['If you lose access', 'Bank can verify you', 'Lost keys usually mean lost assets']]}}
    ]},
    {h: 'Why regulators call them speculative', blocks: [
      {p: 'Most crypto assets do not produce cash flows like profits, interest or rent. Their prices depend largely on what other people will pay for them, which can change quickly with news, sentiment and speculation. Prices have risen and fallen by very large amounts in short periods. Many platforms that offer crypto may not comply with securities laws, and fraud in this area is common. Regulators advise investing only money you can afford to lose and researching carefully first.'},
      chk('Is a crypto asset held on an app covered by FDIC deposit insurance?', 'No', ['Yes, fully', 'Yes, up to $1 million', 'Only on weekdays'], ['FDIC insurance covers bank deposits, not crypto.', 'No such crypto coverage limit exists.', 'Insurance does not depend on the day of the week.'], 'Crypto assets are not bank deposits and are not FDIC insured.')
    ]}
  ],
  terms: [['Crypto asset', 'A digital asset recorded on a blockchain.'], ['Token', 'A unit of a crypto asset on a blockchain.'], ['Private key', 'A secret code that authorizes transfers of crypto.']],
  recap: ['Crypto assets live on blockchains and are controlled by keys.', 'They are not bank deposits or insured.', 'Prices are speculative and highly volatile.'],
  sources: [SRC.cryptoAlert, SRC.finraCrypto],
  quiz: [
    q('F', 'concept', 'Where are crypto assets recorded?', 'On a blockchain', ['In a bank vault', 'In a stock certificate', 'On a paper ledger at the SEC'], 'Crypto ownership and transfers are recorded on a blockchain.'),
    q('F', 'concept', 'What authorizes transfers of a crypto asset?', 'A private key', ['A bank teller', 'A Social Security number', 'A stock exchange'], 'The private key is the secret that controls the asset.'),
    q('F', 'concept', 'Do most crypto assets pay profits, interest or rent?', 'No', ['Yes, monthly', 'Yes, by law', 'Only on exchanges'], 'Most produce no cash flows; prices depend on demand.'),
    c('A', 'A token rises from $40 to $65. What is the percent change?', 'pctChange', [40, 65], 'pct1', [25, 38.5, 162.5], ok => `Divide the $25 rise by $40: 25 ÷ 40 = ${ok}.`),
    c('A', 'A token falls from $1,200 to $420. What is the percent change?', 'pctChange', [1200, 420], 'pct1', [-780, 65, -35], ok => `Divide the change by the start: (420 − 1,200) ÷ 1,200 = ${ok}.`),
    q('A', 'scenario', 'An app shows Kai’s crypto beside his savings. Are both insured?', 'Only the bank savings', ['Both are insured by the FDIC', 'Only the crypto', 'Neither is'], 'Bank deposits can be FDIC insured; crypto assets are not.'),
    q('N', 'reasoning', 'Why do crypto prices swing so widely?', 'They depend on sentiment', ['They pay fixed interest', 'They are set by banks', 'They track inflation exactly'], 'Without cash flows, prices move with what buyers will pay.'),
    q('N', 'reasoning', 'Why do regulators say to risk only money you can afford to lose?', 'Losses can be large', ['Gains are guaranteed', 'Crypto is insured', 'Prices never fall'], 'Highly volatile, speculative assets can lose much of their value.')
  ]
},
{
  title: 'How Blockchains Work', level: 'Foundational', minutes: 8,
  objectives: ['Explain a blockchain as a shared ledger.', 'Describe how transactions are confirmed.', 'Explain why transfers are hard to reverse.'],
  intro: 'A blockchain is the record-keeping system behind crypto assets. Understanding its basic design explains both its appeal, no single company controls the ledger, and its risks, such as mistakes that cannot be undone.',
  sections: [
    {h: 'A shared ledger', blocks: [
      {p: 'A **blockchain** is a digital ledger copied across many computers in a network. New transactions are grouped into **blocks**, and each block is linked to the one before it, forming a chain. Network participants follow shared rules, called a **consensus** mechanism, to agree on which transactions are valid and in what order. Because many copies exist and each block links to earlier ones, changing past records is extremely difficult.'},
      {p: 'People hold crypto at **addresses**, long strings of characters linked to keys. Sending crypto means signing a transaction with your private key and broadcasting it to the network. Network participants may charge a **network fee** to process it, and fees can rise when the network is busy.'}
    ]},
    {h: 'Transfers are final', blocks: [
      {p: 'Once a transaction is confirmed, there is usually no bank or company that can reverse it. If you send crypto to the wrong address, or to a scammer, it is generally gone. This is very different from card payments, which can often be disputed. That finality is why checking addresses carefully, testing with small amounts and refusing pressure to send money quickly matter so much.'},
      {calc: {title: 'Worked example: network fees (fictional)', given: ['You send $200 of crypto. The network fee is $3.50.'], steps: ['Fee as a share of the transfer: 3.50 ÷ 200 = 1.75%.'], result: 'On small transfers, fees can be a meaningful share of the amount.'}},
      chk('You send crypto to the wrong address by mistake. What usually happens?', 'It is usually lost', ['The bank reverses it', 'The SEC refunds it', 'It returns in a day'], ['No bank sits in the middle to reverse it.', 'The SEC does not refund transfers.', 'Confirmed transfers do not bounce back on their own.'], 'Confirmed blockchain transfers are generally irreversible.')
    ]}
  ],
  terms: [['Blockchain', 'A shared digital ledger of linked blocks of transactions.'], ['Consensus', 'The rules a network uses to agree on valid transactions.'], ['Network fee', 'A charge paid to process a blockchain transaction.']],
  recap: ['A blockchain is a shared ledger across many computers.', 'Consensus rules decide valid transactions.', 'Confirmed transfers are generally irreversible.'],
  sources: [SRC.cryptoAlert, SRC.cryptoCustody],
  quiz: [
    q('F', 'concept', 'What links each block on a blockchain?', 'The block before it', ['A bank’s approval of every block', 'A stock exchange', 'A paper contract'], 'Each block links to the previous one, forming a chain.'),
    q('F', 'concept', 'What does consensus decide?', 'Which transactions are valid', ['Who owns the bank that runs it', 'Stock prices', 'Tax rates'], 'Consensus rules let the network agree on valid transactions.'),
    c('A', 'A $50 transfer costs a $2 network fee. What percent is the fee?', 'pctOf', [2, 50], 'pct1', [25, 0.04, 2], ok => `Divide the fee by the amount: 2 ÷ 50 = ${ok}.`),
    c('A', 'A $5,000 transfer costs a $2 network fee. What percent is the fee?', 'pctOf', [2, 5000], 'pct2', [4, 0.4, 2.5], ok => `Divide the fee by the amount: 2 ÷ 5,000 = ${ok}.`),
    q('A', 'scenario', 'Before sending a large amount to a new address, what should Ana do?', 'Test with a small amount', ['Send it all at once to save fees', 'Skip checking', 'Ask a stranger online'], 'A small test catches address mistakes before a large loss.'),
    q('A', 'scenario', 'A caller demands crypto now to avoid arrest. Why is paying risky?', 'The transfer is irreversible', ['Crypto is insured against such calls', 'Police take crypto', 'Fees are refunded'], 'Scammers favor crypto because payments cannot be reversed.'),
    q('N', 'reasoning', 'Why is changing old blockchain records hard?', 'Many linked copies exist', ['One bank guards all the records', 'Records are on paper', 'Laws forbid reading it'], 'Altering history would require changing many linked copies.'),
    q('N', 'reasoning', 'How do card payments differ from crypto transfers?', 'Cards can often be disputed', ['Cards are irreversible', 'Crypto has chargebacks', 'Both are identical'], 'Card networks have dispute processes; blockchains usually do not.')
  ]
},
{
  title: 'Bitcoin, Ether and Other Tokens', level: 'Foundational', minutes: 8,
  objectives: ['Distinguish major kinds of crypto assets.', 'Explain supply rules and their limits.', 'Recognize risks of small, new tokens.'],
  intro: 'Thousands of crypto assets exist, and they are not all alike. Some aim to be digital money, some power networks for applications, and many are small tokens with little history. Knowing the differences helps you see through marketing.',
  sections: [
    {h: 'Different purposes', blocks: [
      {p: '**Bitcoin** was the first widely used crypto asset and was designed as digital money with a limited maximum supply. **Ether** is used on the Ethereum network, which runs programs called **smart contracts** that power many crypto applications. Other tokens include **stablecoins**, covered next, and countless smaller tokens tied to projects, games or online communities. Some are created with little more than a website and promotion.'},
      {p: 'A limited supply does not guarantee value. Value depends on demand, and demand can disappear. Many tokens launched with great excitement have lost most or all of their value.'}
    ]},
    {h: 'Risks of small tokens', blocks: [
      {table: {head: ['Feature of a new token', 'Why it is risky'], rows: [['Tiny trading volume', 'Hard to sell without moving the price'], ['Large holdings by insiders', 'Insiders can sell on later buyers'], ['Promises of huge returns', 'Common in scams and pump-and-dumps'], ['No clear use or disclosures', 'Value rests on hype alone']]}},
      {p: 'Thinly traded tokens can be pushed up by promoters and then sold, leaving late buyers with large losses. Before buying any token, ask who created it, who holds most of it, what it is used for and whether you could sell it easily.'},
      chk('A token has a fixed maximum supply. Does that guarantee its price will rise?', 'No', ['Yes, always', 'Yes, by law', 'Only on weekends'], ['Supply limits do not create demand.', 'No law sets crypto prices.', 'Timing does not create value.'], 'Price depends on demand as well as supply, and demand can fall.')
    ]}
  ],
  terms: [['Smart contract', 'A program that runs on a blockchain.'], ['Maximum supply', 'A limit on how many units of a token can exist.'], ['Pump and dump', 'Promoting an asset to raise its price, then selling.']],
  recap: ['Crypto assets serve different purposes.', 'Limited supply does not guarantee value.', 'Small new tokens carry extreme risks.'],
  sources: [SRC.cryptoAlert, SRC.cryptoScams],
  quiz: [
    q('F', 'concept', 'What are smart contracts?', 'Programs on a blockchain', ['Paper legal documents signed online', 'Bank loan agreements', 'Stock exchange rules'], 'Smart contracts are programs that run on networks such as Ethereum.'),
    q('F', 'concept', 'What happens in a pump and dump?', 'Promoters sell after hyping', ['Prices are fixed by the promoters', 'Investors get refunds', 'A bank buys all tokens'], 'Promoters raise the price, sell, and leave others with losses.'),
    c('A', 'A token bought at $0.80 falls to $0.04. What is the percent change?', 'pctChange', [0.8, 0.04], 'pct1', [-76, -5, 95], ok => `Divide the change by the start: (0.04 − 0.80) ÷ 0.80 = ${ok}.`),
    c('A', 'Insiders hold 600 million of 1 billion tokens. What share do they hold?', 'pctOf', [600000000, 1000000000], 'pct1', [40, 6, 166.7], ok => `Divide insider tokens by the total: 600 ÷ 1,000 = ${ok}.`),
    q('A', 'scenario', 'A new token trades very little and Leo wants to sell a lot. What may happen?', 'His sale drops the price', ['He gets a bonus for selling', 'Price rises', 'Sale is insured'], 'Thin trading means large sales push prices down.'),
    q('A', 'scenario', 'A token’s website promises 10 times your money in a month. What should Mia conclude?', 'A warning sign', ['A safe bet', 'A guaranteed gain', 'An insured deal'], 'Promises of huge, quick returns are classic warning signs.'),
    q('N', 'reasoning', 'Why can insider concentration hurt later buyers?', 'Insiders can sell heavily', ['Insiders must hold forever', 'Insiders pay dividends', 'Insiders insure tokens'], 'Large holders can sell into buying demand and push prices down.'),
    q('N', 'reasoning', 'Why does demand matter as much as supply?', 'Price needs willing buyers', ['Supply alone sets every price', 'Demand never changes', 'Prices are fixed by law'], 'Without buyers, even a scarce token can fall in value.')
  ]
},
{
  title: 'Stablecoins', level: 'Analytical', minutes: 8,
  objectives: ['Explain what stablecoins aim to do.', 'Describe how they try to keep a stable value.', 'Identify the risks of stablecoins.'],
  intro: 'Stablecoins try to combine crypto’s digital transfers with a steady price, usually one U.S. dollar. They are widely used for trading and payments, but a stable target is not a guarantee, and their risks deserve attention.',
  sections: [
    {h: 'Aiming for a steady value', blocks: [
      {p: 'A **stablecoin** is a crypto asset designed to keep a stable value relative to a reference asset, most often the U.S. dollar. Some issuers say they hold **reserves**, such as cash and short-term government securities, to back each coin. Others have tried to keep the value stable through algorithms or other crypto assets as collateral. How well a stablecoin holds its target depends on the quality of its reserves or design, the issuer’s honesty and whether holders can actually redeem coins for dollars.'},
      {p: 'Stablecoins are not bank deposits and are not FDIC insured. If an issuer’s reserves fall short or its design fails, a coin can lose its target value, which has happened to some stablecoins.'}
    ]},
    {h: 'Questions to ask', blocks: [
      {list: ['What backs the coin, and how is that verified?', 'Can holders redeem for dollars, and on what terms?', 'Who issues it, and where is it regulated?', 'Where is it held, and what happens if that platform fails?']},
      {calc: {title: 'Worked example: losing the target (fictional)', given: ['You hold 5,000 stablecoins targeting $1.00. During a crisis they trade at $0.88.'], steps: ['Value: 5,000 × 0.88 = $4,400.', 'Loss: 5,000 − 4,400 = $600, or 12%.'], result: 'A “stable” holding lost 12% when confidence fell.'}},
      chk('A stablecoin targets $1. Is that value guaranteed?', 'No', ['Yes, by the FDIC', 'Yes, by the SEC', 'Yes, forever'], ['The FDIC does not insure stablecoins.', 'The SEC does not guarantee prices.', 'Some stablecoins have lost their targets.'], 'The target depends on reserves, design and redemption, not a guarantee.')
    ]}
  ],
  terms: [['Stablecoin', 'A crypto asset designed to keep a stable value against a reference asset.'], ['Reserves', 'Assets an issuer holds to back its coins.'], ['Redemption', 'Exchanging a coin with the issuer for its reference asset.']],
  recap: ['Stablecoins aim for a steady value, often $1.', 'Reserves, design and redemption determine stability.', 'They are not insured and can lose their target.'],
  sources: [SRC.cryptoAlert, SRC.finraCrypto],
  quiz: [
    q('F', 'concept', 'What do most stablecoins aim to track?', 'The U.S. dollar', ['The price of bitcoin', 'The S&P 500', 'Gold futures'], 'Most stablecoins target a value of one U.S. dollar.'),
    q('F', 'concept', 'What are a stablecoin issuer’s reserves?', 'Assets backing the coins', ['Fees charged to users', 'Network fees', 'Stock dividends'], 'Reserves are held to support the coin’s value.'),
    c('A', '2,000 stablecoins targeting $1 trade at $0.95. What are they worth?', 'product', [2000, 0.95], 'usd', [1950, 2100, 100], ok => `Multiply coins by price: 2,000 × 0.95 = ${ok}.`),
    c('A', 'A stablecoin falls from $1.00 to $0.82. What is the percent change?', 'pctChange', [1, 0.82], 'pct1', [-82, -1.8, 18], ok => `Divide the change by the start: (0.82 − 1.00) ÷ 1.00 = ${ok}.`),
    q('A', 'scenario', 'An issuer will not say what backs its coin. What should Rob conclude?', 'Higher risk', ['No risk', 'It is insured', 'It is a bond'], 'Unclear reserves make it hard to trust the target value.'),
    q('A', 'scenario', 'Sara keeps savings in a stablecoin on an app. What protection is missing?', 'Deposit insurance', ['Network fees', 'A blockchain', 'A private key'], 'Stablecoins are not FDIC-insured deposits.'),
    q('N', 'reasoning', 'Why does redemption matter for stability?', 'It ties coins to dollars', ['It raises fees', 'It ends trading', 'It creates tokens'], 'If holders can redeem for $1, prices tend to stay near $1.'),
    q('N', 'reasoning', 'Why can a stablecoin fall during a crisis?', 'Confidence in backing drops', ['Dollars become worthless', 'Blockchains stop', 'Laws fix prices'], 'Doubts about reserves can trigger heavy selling.')
  ]
},
{
  title: 'Volatility and Drawdowns', level: 'Analytical', minutes: 9,
  objectives: ['Measure drawdowns.', 'Calculate the gain needed to recover from a loss.', 'Explain why volatility tests investors’ behavior.'],
  intro: 'Crypto prices can rise or fall by large amounts in short periods. Understanding the math of large losses, and how it feels to live through them, is essential before putting any money at risk.',
  sections: [
    {h: 'The math of big losses', blocks: [
      {p: 'A **drawdown** is a fall from a peak to a low. Losses and recoveries are not symmetric: after a 50% fall, an asset must rise 100% to get back to where it started; after an 80% fall, it must rise 400%. Crypto assets have experienced drawdowns of this size, sometimes more than once. Many smaller tokens never recover at all.'},
      {calc: {title: 'Worked example: recovering from a drawdown (fictional)', given: ['$10,000 falls 75% to $2,500.'], steps: ['Gain needed: (10,000 − 2,500) ÷ 2,500 = 300%.'], result: 'A 75% loss needs a 300% gain just to break even.'}}
    ]},
    {h: 'Behavior under pressure', blocks: [
      {p: 'Large swings test people. Investors often buy after big rises, when excitement is high, and sell after big falls, locking in losses. Borrowing to buy crypto, or using leveraged products, can turn a drawdown into a total loss. Practical protections include sizing any position so a large fall would not damage your plans, avoiding leverage, and deciding in advance what you will do in a crash rather than reacting in the moment.'},
      {table: {head: ['Loss', 'Gain needed to recover'], rows: [['20%', '25%'], ['50%', '100%'], ['75%', '300%'], ['90%', '900%']]}},
      chk('An asset falls 50%. What gain is needed to recover?', '100%', ['50%', '25%', '200%'], ['A 50% gain on half the value only gets back to 75%.', '25% falls far short of recovery.', '200% would triple the low, overshooting the start.'], 'Half the value must double to return to the starting point.')
    ]}
  ],
  terms: [['Drawdown', 'A fall from a peak value to a low.'], ['Volatility', 'How widely and quickly prices move.'], ['Position size', 'How much of a portfolio one holding takes up.']],
  recap: ['Large losses need much larger gains to recover.', 'Volatility tempts people to buy high and sell low.', 'Small positions and no leverage limit damage.'],
  sources: [SRC.cryptoAlert, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a drawdown?', 'A peak-to-low fall', ['A loan payment', 'A tax form', 'A network fee'], 'A drawdown measures how far a price fell from its high.'),
    q('F', 'concept', 'Which makes crypto drawdowns more dangerous?', 'Leverage', ['Diversification', 'Small positions', 'Cash reserves'], 'Borrowing magnifies losses and can wipe out an account.'),
    c('A', 'A token falls 60%. What percent gain is needed to recover?', 'pctChange', [40, 100], 'pct1', [60, 66.7, 40], ok => `Recovering from 40 to 100: (100 − 40) ÷ 40 = ${ok}.`),
    c('A', 'A holding peaks at $8,000 and drops to $2,000. What is the drawdown?', 'pctChange', [8000, 2000], 'pct1', [-25, -60, 300], ok => `Divide the change by the peak: (2,000 − 8,000) ÷ 8,000 = ${ok}.`),
    c('A', 'A $40,000 portfolio has 5% in crypto, which falls 70%. What is the dollar loss?', 'product', [40000, 0.05, 0.7], 'usd', [2000, 28000, 600], ok => `Crypto is $2,000; a 70% fall loses 2,000 × 0.70 = ${ok}.`),
    q('A', 'scenario', 'Tom bought after a huge rally and sold after a crash. What pattern is this?', 'Buying high, selling low', ['Rebalancing wisely', 'Dollar-cost averaging', 'Diversifying'], 'Emotion-driven timing often locks in losses.'),
    q('N', 'reasoning', 'Why are losses and recoveries not symmetric?', 'Gains apply to a smaller base', ['Losses are refunded by the platform', 'Gains are always taxed first', 'Crypto prices are fixed after a fall'], 'After a fall, the same percent gain is applied to less money.'),
    q('N', 'reasoning', 'Why decide crash plans in advance?', 'Panic leads to poor choices', ['Crashes never happen', 'Plans raise prices', 'It removes risk'], 'Decisions made calmly beat reactions made in fear.')
  ]
},
{
  title: 'Custody: Wallets and Keys', level: 'Analytical', minutes: 9,
  objectives: ['Compare self-custody and third-party custody.', 'Describe hot and cold wallets.', 'Explain the risks of each approach.'],
  intro: 'With crypto, who holds the keys holds the assets. Choosing how your crypto is held, by you or by a platform, is one of the most important decisions, and each choice has serious risks.',
  sections: [
    {h: 'Self-custody', blocks: [
      {p: 'In **self-custody**, you hold your own private keys in a **wallet**. A **hot wallet** is connected to the internet, such as a phone app, which is convenient but more exposed to hacking. A **cold wallet** keeps keys offline, such as on a hardware device, which is harder to hack but can be lost or damaged. Wallets often use a **recovery phrase**, a set of words that can restore access. Anyone who gets your keys or recovery phrase can take your assets, and if you lose them, there is generally no one who can restore access.'},
      {table: {head: ['Method', 'Strength', 'Weakness'], rows: [['Hot wallet', 'Convenient', 'More exposed to hacks'], ['Cold wallet', 'Harder to hack', 'Can be lost or damaged'], ['Third-party custody', 'Simple to use', 'Platform failure or misuse']]}}
    ]},
    {h: 'Third-party custody', blocks: [
      {p: 'With **third-party custody**, a platform holds the keys for you. This is easier, but you rely on the platform’s security and honesty. If it is hacked, fails or misuses customer assets, you may lose access. If a platform goes bankrupt, customers may be treated as **unsecured creditors**, waiting in line with others and possibly recovering little. Ask how a platform holds customer assets, whether they are kept separate from its own and what happens if it fails.'},
      chk('Someone asks for your wallet’s recovery phrase to “verify” your account. What should you do?', 'Never share it', ['Share it quickly', 'Post it online', 'Email it to them'], ['Sharing it gives them full control of your assets.', 'Posting it lets anyone take your crypto.', 'Email is not safe and the request itself is a scam sign.'], 'Your recovery phrase controls your assets; legitimate services do not ask for it.')
    ]}
  ],
  terms: [['Self-custody', 'Holding your own private keys.'], ['Cold wallet', 'A wallet that keeps keys offline.'], ['Recovery phrase', 'Words that can restore access to a wallet.']],
  recap: ['Whoever holds the keys controls the crypto.', 'Hot wallets are convenient; cold wallets are safer from hacks.', 'Platforms can fail, leaving customers as creditors.'],
  sources: [SRC.cryptoCustody],
  quiz: [
    q('F', 'concept', 'What does a cold wallet do?', 'Keeps keys offline', ['Stores coins at a bank', 'Pays interest', 'Insures assets'], 'Cold wallets keep private keys off the internet.'),
    q('F', 'concept', 'What happens if you lose your keys and recovery phrase?', 'Access is generally lost', ['The bank restores it', 'The SEC resets it', 'Nothing changes'], 'Without keys or the phrase, there is usually no recovery.'),
    q('F', 'concept', 'With third-party custody, who holds the keys?', 'The platform', ['You alone', 'The IRS', 'The FDIC'], 'A platform holds keys on the customer’s behalf.'),
    c('A', 'A platform holding $50 million of customer crypto recovers 30% in bankruptcy. What do customers get back?', 'share', [50000000, 30], 'usd', [35000000, 50000000, 1500000], ok => `Multiply holdings by the recovery rate: 30% × 50 million = ${ok}.`),
    q('A', 'scenario', 'Dan wants maximum protection from online hacks for long-term holdings. What fits?', 'A cold wallet', ['A hot wallet', 'Sharing keys', 'Email storage'], 'Offline storage reduces exposure to online attacks.'),
    q('A', 'scenario', 'Ella keeps her recovery phrase in a photo on her phone. What is the risk?', 'Hackers could find it', ['None at all', 'It earns interest', 'It is insured'], 'A phrase stored online can be stolen along with the assets.'),
    q('N', 'reasoning', 'Why might platform customers recover little in a failure?', 'They may be unsecured creditors', ['Crypto is FDIC insured up to limits', 'Platforms must refund every customer', 'Crypto prices are guaranteed in bankruptcy'], 'Unsecured creditors are paid only after others and may get little.'),
    q('N', 'reasoning', 'Why does self-custody shift responsibility to you?', 'No one can restore lost keys', ['Banks guarantee keys', 'Keys reset monthly', 'The SEC holds copies'], 'With self-custody, mistakes and losses are generally permanent.')
  ]
},
{
  title: 'Crypto Platforms and Protections', level: 'Analytical', minutes: 8,
  objectives: ['Identify protections that may not apply to crypto.', 'Evaluate a crypto platform.', 'Explain risks of crypto lending and yield products.'],
  intro: 'Buying crypto through an app can feel like using a bank or brokerage. The protections may be very different. Knowing what is and is not covered helps you judge where to hold assets and which offers to avoid.',
  sections: [
    {h: 'What may not protect you', blocks: [
      {p: 'Crypto assets are not FDIC-insured deposits. Crypto assets that are not securities are not protected by the Securities Investor Protection Act, so SIPC coverage generally does not apply even if a firm is a SIPC member. Many crypto platforms may not be registered with securities regulators or may not comply with securities laws. That means fewer rules on how they hold customer assets, disclose conflicts or handle failures.'},
      {p: 'Some platforms offer **yield** or **lending** products, paying interest for lending your crypto to others. These carry the risk that borrowers or the platform cannot repay. Higher promised yields generally mean higher risk, and some such programs have failed, leaving customers unable to withdraw.'}
    ]},
    {h: 'Evaluating a platform', blocks: [
      {table: {head: ['Question', 'Why it matters'], rows: [['Is it registered, and with whom?', 'Registration brings rules and oversight'], ['How are customer assets held?', 'Separate holdings protect in failure'], ['What fees apply?', 'Spreads and fees reduce returns'], ['Can I withdraw at any time?', 'Locks and limits trap money'], ['What yields are promised?', 'High yields signal high risk']]}},
      {p: 'Check registrations with regulators, read the terms of service, start small and be wary of platforms that make withdrawals slow or offer returns that seem too good to be true.'},
      chk('A platform offers a steady 18% yield on crypto deposits. What should you assume?', 'High risk', ['It is insured', 'It is guaranteed', 'It is a bank CD'], ['Crypto yield products are not FDIC insured.', 'No yield on crypto lending is guaranteed.', 'A CD is a bank deposit, which this is not.'], 'Unusually high yields come with high risk, including loss of principal.')
    ]}
  ],
  terms: [['SIPC coverage', 'Protection for certain customer securities when a brokerage fails.'], ['Crypto lending', 'Lending crypto to others in exchange for interest.'], ['Terms of service', 'The legal rules of a platform’s relationship with customers.']],
  recap: ['Crypto is not FDIC insured; non-security crypto lacks SIPA protection.', 'Yield products can fail and freeze withdrawals.', 'Check registration, custody, fees and withdrawal terms.'],
  sources: [SRC.finraCrypto, SRC.cryptoAlert, SRC.notInsured],
  quiz: [
    q('F', 'concept', 'Is non-security crypto protected under SIPA?', 'No', ['Yes, fully', 'Yes, to $500,000', 'Only on apps'], 'SIPA protection does not cover crypto assets that are not securities.'),
    q('F', 'concept', 'What do crypto lending products pay for?', 'Lending your crypto out', ['Mining gold', 'Owning stocks', 'Insurance claims'], 'Interest is paid for lending crypto to borrowers.'),
    c('A', '$5,000 earns a promised 18% yearly yield. What income is promised?', 'share', [5000, 18], 'usd', [9000, 180, 590], ok => `Multiply by the yield: 18% × 5,000 = ${ok}, if the platform pays.`),
    c('A', 'A platform’s spread is 1.5% on a $2,000 purchase. What does it cost?', 'feeCost', [2000, 1.5], 'usd', [300, 3, 1500], ok => `Multiply the purchase by the spread: 1.5% × 2,000 = ${ok}.`),
    q('A', 'scenario', 'A platform suddenly pauses withdrawals. What risk is Ben facing?', 'Losing access to funds', ['Higher yields', 'Insurance payouts', 'Lower fees'], 'Paused withdrawals can trap money, sometimes permanently.'),
    q('A', 'scenario', 'An app is not registered with any regulator. What does that mean?', 'Fewer protections', ['More insurance', 'Guaranteed safety', 'Higher returns'], 'Without registration, rules on custody and disclosure may not apply.'),
    q('N', 'reasoning', 'Why does a high yield signal high risk?', 'Someone must pay it', ['High yields are insured', 'Yields are fixed by law', 'Risk lowers yields'], 'Paying high returns requires risky lending or may not be sustainable.'),
    q('N', 'reasoning', 'Why read a platform’s terms of service?', 'They set your rights', ['They raise prices', 'They insure assets', 'They set taxes'], 'Terms explain custody, fees and what happens in a failure.')
  ]
},
{
  title: 'Crypto Scams and Fraud', level: 'Foundational', minutes: 8,
  objectives: ['Recognize common crypto scams.', 'Identify warning signs.', 'Know where to report fraud.'],
  intro: 'Crypto’s irreversible transfers and hype make it a favorite tool for scammers. Regulators report large losses from fake platforms, romance scams and impersonators. The best defense is knowing the patterns.',
  sections: [
    {h: 'Common schemes', blocks: [
      {list: ['**Relationship scams**: someone builds trust online, then steers you to a fake trading platform.', '**Fake platforms**: websites showing big gains that you cannot withdraw.', '**Impersonation**: callers posing as government agents, companies or celebrities.', '**Pump-and-dumps**: promoters hype a token, then sell it.', '**Ponzi schemes**: early investors paid with later investors’ money.']},
      {p: 'A common pattern on fake platforms is showing large paper profits, then demanding “taxes” or “fees” before any withdrawal. Paying more never releases the money; it only increases the loss. Scammers may also offer to help victims recover lost funds for a fee, which is another scam.'}
    ]},
    {h: 'Warning signs and reporting', blocks: [
      {p: 'Watch for guaranteed or very high returns, pressure to act quickly, requests to pay in crypto, unsolicited contact from people you have never met in person, celebrity endorsements and anyone asking for your keys or recovery phrase. Check registrations, talk to someone you trust before sending money, and report suspected fraud to the SEC, the FBI’s Internet Crime Complaint Center or the FTC.'},
      {calc: {title: 'Worked example: the withdrawal-fee trap (fictional)', given: ['A victim deposits $8,000. The fake platform shows $20,000 and demands a 15% “tax” to withdraw.'], steps: ['Demanded fee: 0.15 × 20,000 = $3,000.', 'Total lost if paid: 8,000 + 3,000 = $11,000.'], result: 'Paying the fee adds $3,000 to the loss; the “profits” never existed.'}},
      chk('A platform shows big profits but requires a fee before you can withdraw. What is most likely?', 'It is a scam', ['A normal tax', 'A bank rule', 'An SEC fee'], ['Real taxes are paid to tax authorities, not to a platform.', 'Banks do not hold crypto withdrawals for fees like this.', 'The SEC does not charge withdrawal fees.'], 'Demanding fees to release fake profits is a common scam pattern.')
    ]}
  ],
  terms: [['Relationship scam', 'Fraud that builds trust, then steers victims to fake investments.'], ['Ponzi scheme', 'Fraud paying earlier investors with later investors’ money.'], ['Impersonation', 'Pretending to be a trusted person or organization.']],
  recap: ['Fake platforms, impersonators and romance scams are common.', 'Fees to withdraw “profits” signal fraud.', 'Report fraud to the SEC, FBI IC3 or FTC.'],
  sources: [SRC.cryptoScams, SRC.cryptoAlert],
  quiz: [
    q('F', 'concept', 'What is a Ponzi scheme?', 'Paying old investors with new money', ['A legal savings plan with fixed returns', 'A bank loan program for new investors', 'A government bond sold through apps'], 'Ponzi schemes use new investors’ money to pay earlier ones.'),
    q('F', 'concept', 'Which request is a red flag?', 'Pay a fee to withdraw profits', ['Read the platform’s terms carefully', 'Check the firm’s registration first', 'Start with a small test amount'], 'Fees to release profits are a hallmark of fake platforms.'),
    c('A', 'A fake platform shows $30,000 and demands a 20% fee to withdraw. What is the fee?', 'share', [30000, 20], 'usd', [600, 24000, 3000], ok => `Multiply the balance shown by 20%: 20% × 30,000 = ${ok}.`),
    c('A', 'A victim deposited $12,000 and then paid a $4,500 “release fee.” What is the total loss?', 'sum', [12000, 4500], 'usd', [7500, 4500, 12000], ok => `Add the deposit and the fee: 12,000 + 4,500 = ${ok}.`),
    q('A', 'scenario', 'A new online friend urges Joy to use their trading site. What should she suspect?', 'A relationship scam', ['A safe tip', 'An SEC program', 'A bank offer'], 'Strangers steering you to platforms is a common scam pattern.'),
    q('A', 'scenario', 'After losing money, Raj gets an offer to recover it for a fee. What is it likely?', 'Another scam', ['A refund program', 'An SEC payment', 'A bank service'], 'Recovery-for-a-fee offers often target past victims.'),
    q('N', 'reasoning', 'Why do scammers prefer crypto payments?', 'They are hard to reverse', ['They are insured', 'They are traceable to banks', 'They require ID checks'], 'Irreversible transfers make it hard for victims to get money back.'),
    q('N', 'reasoning', 'Why talk to a trusted person before sending money?', 'Outsiders spot pressure tactics', ['It raises the investment’s returns', 'It insures the funds against loss', 'It is a legal rule for all transfers'], 'Someone not under the scammer’s influence can see the warning signs.')
  ]
},
{
  title: 'Taxes and Crypto Investment Products', level: 'Analytical', minutes: 8,
  objectives: ['Explain how the IRS treats digital assets.', 'Calculate a taxable gain.', 'Compare holding crypto directly with crypto exchange-traded products.'],
  intro: 'Crypto has tax consequences that surprise many people, including tax on trades between tokens. There are also now regulated investment products that hold crypto. Both topics matter for anyone considering exposure.',
  sections: [
    {h: 'Taxes on digital assets', blocks: [
      {p: 'The IRS treats digital assets as **property**, not currency. Selling crypto, exchanging one crypto for another or spending it on goods can create a taxable **capital gain** or loss, measured as the amount received minus your **cost basis**, what you paid including fees. Receiving crypto as payment for work is generally taxed as income. Keeping records of every purchase and sale is essential, and federal tax returns ask whether you received or disposed of digital assets.'},
      {calc: {title: 'Worked example: a taxable trade (fictional)', given: ['You buy a token for $1,500 including fees, then exchange it for another token worth $2,100.'], steps: ['Gain: 2,100 − 1,500 = $600.'], result: 'The exchange creates a $600 capital gain even though you never received dollars.'}}
    ]},
    {h: 'Crypto exchange-traded products', blocks: [
      {p: 'Some **exchange-traded products (ETPs)** hold crypto assets such as bitcoin and trade on stock exchanges through ordinary brokerage accounts. They avoid managing keys yourself and use regulated custodians, but they charge fees and still carry the full price volatility of the crypto they hold. They do not make crypto safe; they change how it is held. As with any fund, read the prospectus for costs, holdings and risks.'},
      chk('Does exchanging one crypto for another create a taxable event?', 'It can', ['Never', 'Only over $1 million', 'Only for businesses'], ['Exchanges between crypto assets can be taxable dispositions.', 'There is no $1 million threshold for this rule.', 'Individuals are covered by the same property rules.'], 'The IRS treats crypto as property, so exchanges can trigger gains or losses.')
    ]}
  ],
  terms: [['Cost basis', 'What you paid for an asset, including fees.'], ['Capital gain', 'Profit from selling or exchanging property above its basis.'], ['Crypto ETP', 'An exchange-traded product that holds crypto assets.']],
  recap: ['The IRS treats crypto as property.', 'Sales, exchanges and spending can be taxable.', 'Crypto ETPs simplify custody but keep the volatility.'],
  sources: [SRC.irsDigital, SRC.cryptoCustody],
  quiz: [
    q('F', 'concept', 'How does the IRS classify digital assets?', 'As property', ['As currency', 'As bank deposits', 'As gifts'], 'For federal tax purposes, digital assets are treated as property.'),
    q('F', 'concept', 'What does cost basis include?', 'Price paid plus fees', ['Only today’s price', 'Only the gain', 'Future value'], 'Basis is what you paid, including transaction fees.'),
    c('A', 'Crypto bought for $3,200 is sold for $4,050. What is the gain?', 'diff', [4050, 3200], 'usd', [7250, 4050, 3200], ok => `Subtract basis from proceeds: 4,050 − 3,200 = ${ok}.`),
    c('A', 'Crypto bought for $2,600 is spent on a $1,900 purchase. What is the gain or loss?', 'diff', [1900, 2600], 'usd', [700, 4500, -1900], ok => `Subtract basis from value received: 1,900 − 2,600 = ${ok}.`),
    c('A', 'A crypto ETP charges 0.25% on $8,000. What is the yearly cost?', 'feeCost', [8000, 0.25], 'usd', [200, 2000, 2], ok => `Multiply the balance by the fee: 0.25% × 8,000 = ${ok}.`),
    q('A', 'scenario', 'Ivy uses crypto to buy a laptop. What should she record?', 'Basis and value spent', ['Nothing at all', 'Only the laptop color', 'The store’s address'], 'Spending crypto can be a taxable disposition needing records.'),
    q('N', 'reasoning', 'Why can trading between tokens create tax without dollars?', 'Each exchange is a disposition', ['Tokens are treated as U.S. currency', 'Trades between tokens are tax-free', 'Only sales for dollars ever count'], 'Disposing of property for other property can realize a gain.'),
    q('N', 'reasoning', 'Does a crypto ETP remove price risk?', 'No, only custody burdens', ['Yes, fully', 'Yes, it is insured', 'Yes, prices are fixed'], 'The fund still rises and falls with the crypto it holds.')
  ]
},
{
  title: 'Deciding Whether Crypto Fits', level: 'Analytical', minutes: 8,
  objectives: ['Apply a checklist before any crypto purchase.', 'Size a speculative position.', 'Recognize when crypto does not fit.'],
  intro: 'Some investors choose to hold a small amount of crypto; many choose none. Either can be reasonable. What matters is deciding deliberately, with your foundations in place and a size you can live with.',
  sections: [
    {h: 'Foundations first', blocks: [
      {p: 'Before any speculative investment, the basics should be in place: an emergency fund, high-interest debt paid down, and retirement saving on track. Crypto should never be bought with money needed for bills, rent or near-term goals, and never with borrowed money. If those foundations are not yet in place, the simplest decision is to wait.'},
      {list: ['Do I understand what this asset is and how it could lose value?', 'Could I lose all of it without changing my plans?', 'How will I hold it, and what happens if the platform fails?', 'What will I do if it falls 70%?', 'Is anyone pressuring me or promising returns?']}
    ]},
    {h: 'Sizing and holding', blocks: [
      {p: 'Investors who do hold crypto often keep it to a small share of their portfolio, so even a total loss would be survivable. They avoid leverage, keep records for taxes and use reputable custody. Without rebalancing, a big rally can turn a small slice into a large one, raising risk beyond what was planned.'},
      {calc: {title: 'Worked example: drift after a rally (fictional)', given: ['Portfolio: $47,500 in funds and $2,500 in crypto (5%). Crypto triples; funds are flat.'], steps: ['Crypto: 2,500 × 3 = $7,500.', 'Total: 47,500 + 7,500 = $55,000.', 'Crypto share: 7,500 ÷ 55,000 ≈ 13.6%.'], result: 'The speculative slice nearly tripled as a share of the portfolio.'}},
      chk('Sam has no emergency fund and a credit card balance. Should he buy crypto now?', 'Build foundations first', ['Yes, with all savings', 'Yes, on the credit card', 'Yes, with a loan'], ['Using all savings leaves no cushion for emergencies.', 'Borrowing on a card at high interest adds risk.', 'Borrowing to speculate can turn losses into debt.'], 'Emergency savings and debt payoff come before speculative investments.')
    ]}
  ],
  terms: [['Speculative position', 'A holding bought mainly for possible price gains with high risk.'], ['Rebalancing', 'Bringing holdings back to target weights.'], ['Foundations', 'Emergency fund, manageable debt and retirement saving.']],
  recap: ['Foundations come before speculation.', 'Keep any crypto small enough to lose entirely.', 'Rebalance so rallies do not raise risk unnoticed.'],
  sources: [SRC.alloc, SRC.cryptoAlert, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which should come before buying crypto?', 'An emergency fund', ['A crypto loan', 'A leveraged ETP', 'A celebrity tip'], 'Basic financial foundations come before speculative holdings.'),
    q('F', 'concept', 'What money should never be used for crypto?', 'Money needed for bills', ['Money you can lose', 'Planned fun money', 'Extra savings'], 'Speculating with essential money risks your basic needs.'),
    c('A', 'A $60,000 portfolio caps crypto at 3%. What is the maximum crypto amount?', 'share', [60000, 3], 'usd', [180, 20000, 6000], ok => `Multiply the portfolio by 3%: 3% × 60,000 = ${ok}.`),
    c('A', 'Crypto grows to $9,000 in a $60,000 portfolio. What share is crypto?', 'pctOf', [9000, 60000], 'pct1', [6.7, 1.5, 51], ok => `Divide crypto by the total: 9,000 ÷ 60,000 = ${ok}.`),
    q('A', 'scenario', 'Kim’s crypto slice grew from 4% to 15% after a rally. What could she do?', 'Rebalance toward 4%', ['Borrow to buy more', 'Ignore it forever', 'Sell all funds'], 'Rebalancing restores the planned level of risk.'),
    q('A', 'scenario', 'Lou would be devastated by losing his $3,000 crypto stake. What does that suggest?', 'The position is too big', ['It is too small', 'Add leverage', 'Nothing at all'], 'A speculative stake should be small enough to lose without harm.'),
    q('N', 'reasoning', 'Why can choosing no crypto be reasonable?', 'It is optional speculation', ['It is illegal', 'It always falls', 'It is insured'], 'Crypto is not needed to build a sound long-term plan.'),
    q('N', 'reasoning', 'Why does an unrebalanced rally raise risk?', 'The volatile share grows', ['Risk falls with gains', 'Rallies lock gains', 'Prices stop moving'], 'A larger volatile slice means larger swings for the whole portfolio.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Are crypto assets bank deposits?', 'No', ['Yes, always', 'Only stablecoins', 'Only on apps'], 'Crypto assets are not bank deposits and are not FDIC insured.'),
  xc(1, 'A', 'A token rises from $15 to $24. What is the percent change?', 'pctChange', [15, 24], 'pct1', [9, 37.5, 160], ok => `Divide the $9 rise by $15: 9 ÷ 15 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why are blockchain transfers hard to undo?', 'No central party can reverse them', ['Banks must approve each transfer', 'Every transfer is insured by the FDIC', 'Transfers are recorded only on paper'], 'Confirmed transactions are generally final on the network.'),
  x(2, 'F', 'concept', 'What is a blockchain?', 'A shared digital ledger', ['A bank account', 'A stock index', 'A tax form'], 'A blockchain records transactions across many computers.'),
  x(3, 'A', 'scenario', 'A small token’s creators hold most of its supply. What is the risk?', 'Insiders can sell heavily', ['Guaranteed growth', 'Insured value', 'Fixed price'], 'Concentrated insider holdings can be sold on later buyers.'),
  xc(3, 'A', 'A token falls from $2.50 to $0.10. What is the percent change?', 'pctChange', [2.5, 0.1], 'pct1', [-2.4, -25, 96], ok => `Divide the change by the start: (0.10 − 2.50) ÷ 2.50 = ${ok}.`),
  x(4, 'F', 'concept', 'What do stablecoin reserves do?', 'Back the coin’s value', ['Pay network fees', 'Insure deposits', 'Set tax rates'], 'Reserves are assets held to support the coin.'),
  x(4, 'N', 'reasoning', 'Why can a stablecoin lose its target?', 'Backing or design fails', ['Dollars vanish', 'It is FDIC insured', 'Prices are fixed'], 'Weak reserves or failed designs can break the target value.'),
  xc(5, 'A', 'An asset falls 80%. What percent gain is needed to recover?', 'pctChange', [20, 100], 'pct1', [80, 125, 20], ok => `Recovering from 20 to 100: (100 − 20) ÷ 20 = ${ok}.`),
  x(5, 'A', 'scenario', 'Ned borrows to buy crypto and it falls 50%. What happens?', 'Losses are magnified', ['Losses vanish', 'The loan is forgiven', 'Gains are locked'], 'Borrowed money must be repaid even after a fall.'),
  x(6, 'F', 'concept', 'What can restore access to many wallets?', 'A recovery phrase', ['A bank teller', 'An SEC form', 'A stock ticker'], 'Recovery phrases can rebuild wallet access, so they must be protected.'),
  x(6, 'N', 'reasoning', 'Why can platform custody lead to losses?', 'The platform may fail', ['Keys are insured', 'Platforms never fail', 'Assets are deposits'], 'If a custodian fails, customers may wait as unsecured creditors.'),
  x(7, 'F', 'concept', 'Does SIPC coverage generally apply to non-security crypto?', 'No', ['Yes, fully', 'Yes, to $250,000', 'Only for stablecoins'], 'Crypto that is not a security is not protected under SIPA.'),
  x(7, 'A', 'scenario', 'A platform promises 20% yearly on crypto deposits. What does that signal?', 'High risk', ['Insurance', 'A guarantee', 'A bank CD'], 'High promised yields carry high risk of loss.'),
  xc(8, 'A', 'A victim deposits $6,000 and pays a $2,000 release fee. What is the total loss?', 'sum', [6000, 2000], 'usd', [4000, 2000, 12000], ok => `Add the deposit and the fee: 6,000 + 2,000 = ${ok}.`),
  x(8, 'F', 'concept', 'Which is a common crypto scam sign?', 'Guaranteed returns', ['Clear disclosures', 'Registered firms', 'Written terms'], 'No legitimate investment guarantees high returns.'),
  xc(9, 'A', 'Crypto bought for $5,400 is exchanged for a token worth $6,300. What is the gain?', 'diff', [6300, 5400], 'usd', [11700, 6300, 5400], ok => `Subtract basis from value received: 6,300 − 5,400 = ${ok}.`),
  x(9, 'A', 'scenario', 'Zed buys a bitcoin ETP. What risk remains?', 'Price volatility', ['None at all', 'Lost private keys', 'FDIC limits'], 'The ETP handles custody but keeps the price swings.'),
  x(10, 'N', 'reasoning', 'Why keep a crypto slice small?', 'A total loss stays survivable', ['A small slice guarantees gains', 'Small holdings avoid all taxes', 'Small positions remove all volatility'], 'Small positions limit the damage of extreme losses.'),
  x(10, 'F', 'concept', 'Which should come first in a financial plan?', 'An emergency fund', ['Speculative tokens', 'Leveraged crypto', 'Crypto loans'], 'Foundations come before speculative investments.')
];

module.exports = {unit: 18, tier: 'compact', status: 'complete', title: 'Cryptocurrency and Digital Assets', lessons, exam, sources: SRC};
