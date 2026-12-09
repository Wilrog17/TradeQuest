/* TradeQuest content and rules. Used by the server and by the clickable model. */
(function (root) {
const COURSES = {
'Money Basics':'What money does|Earning income|Budgeting|Saving goals|Banks and accounts|Interest|Credit|Debt|Taxes|Avoiding scams',
'Investing Foundations':'Why invest|Risk and return|Compound growth|Inflation|Stocks|Bonds|Funds|Diversification|Time horizon|Fees',
'How Markets Work':'Exchanges|Buyers and sellers|Bid and ask|Order types|Market indexes|Liquidity|Volatility|Market cycles|IPOs|Regulation',
'Reading Companies':'Business models|Income statement|Balance sheet|Cash flow|Profit margins|Return on equity|Debt ratios|Annual reports|Competitive advantage|Management quality',
'Valuation':'Price versus value|Earnings per share|Price to earnings|Price to sales|Price to book|Dividends|Discounting|Cash flow models|Comparing peers|Margin of safety',
'Portfolio Building':'Setting objectives|Asset allocation|Rebalancing|Correlation|Index strategies|Dollar-cost averaging|Benchmarks|Measuring return|Drawdowns|Review habits',
'Behavior and Risk':'Emotions and money|Loss aversion|Herd behavior|Overconfidence|Anchoring|Hype and bubbles|Position sizing|Leverage dangers|Keeping a journal|Having a plan',
'Economy':'Supply and demand|Growth and GDP|Employment|Central banks|Interest rate policy|Government budgets|Currencies|Global trade|Recessions|Reading economic news'};
const NAMES = Object.keys(COURSES);
const UNITS = Object.values(COURSES).flatMap(s => s.split('|'));
const KINDS = ['Big idea','Key terms','How it works','Worked example','Real-life scenario','Common mistakes','Practice','Compare choices','Apply it','Recap'];

/* One question per unit: question|right answer|wrong|wrong */
const Q = `Which is a job of money?|Comparing prices|Guaranteeing profit|Removing all risk
What is gross pay?|Pay before deductions|Pay after deductions|Money saved
What does a budget do?|Plans income and spending|Raises your salary|Removes taxes
Which savings goal is most specific?|$600 for a laptop by June|Save more someday|Be rich
What is a savings account mainly for?|Keeping money safe, often with interest|Buying stocks|Borrowing
Interest on a loan is…|The cost of borrowing|A free bonus|A type of tax refund
Paying bills on time usually…|Helps your credit history|Hurts your credit history|Erases debt
Paying only the minimum on a card usually…|Costs more interest over time|Stops interest|Clears it fastest
What do taxes commonly fund?|Public services|Private shopping|Stock prices
A stranger promises guaranteed doubled money. You should…|Treat it as a likely scam|Send a small amount|Share your password
Why do people invest?|To seek growth over time|To get guaranteed gains|To pay today's rent
Higher possible return usually comes with…|Higher risk|No risk|Guaranteed income
$100 growing 10% a year is worth what after two years?|$121|$120|$110
Inflation means…|Prices rise over time|Savings always grow|Taxes disappear
A share of stock is…|Part ownership of a company|A loan you must repay|A bank account
Buying a bond is mostly like…|Lending money|Owning the company|Buying insurance
A fund usually…|Pools money to hold many investments|Holds one stock only|Cannot lose value
Diversification helps by…|Spreading risk|Removing all risk|Guaranteeing profit
Who can usually ride out more ups and downs?|Someone investing for decades|Someone needing cash next week|Neither can ever invest
Higher fees, all else equal…|Reduce your net return|Increase your return|Have no effect
A stock exchange is…|A marketplace for securities|A government tax office|A type of bond
A trade happens when…|A buyer and seller agree on a price|A price is advertised|A company reports news
The bid is…|The price a buyer offers|The price a seller asks|The trading fee
A limit order…|Sets the worst price you will accept|Always fills at once|Guarantees a profit
A market index tracks…|A group of securities|One person's savings|Bank fees
A liquid asset is one that…|Can be sold easily|Never changes price|Cannot be sold
Volatility describes…|How much prices swing|The number of employees|A company's debt
A bear market is…|A long, large fall in prices|A rise in prices|A market holiday
An IPO is…|A company's first public share sale|A loan payment|A tax form
Market regulators aim to…|Protect investors and fair markets|Guarantee stock gains|Pick winning stocks
A business model explains…|How a company makes money|Its logo design|Its office size
An income statement shows…|Revenue, expenses and profit|Only cash in the bank|Share price history
A balance sheet shows…|Assets, liabilities and equity|Daily sales only|Marketing plans
Cash flow tracks…|Money moving in and out|Customer opinions|Share votes
Profit of $20 on $100 of sales is a margin of…|20%|80%|5%
Return on equity compares profit with…|Shareholders' equity|Share price|Number of staff
A high debt level can…|Make a company riskier|Remove all risk|Guarantee growth
An annual report contains…|Financial results and risks|Only advertisements|Private passwords
A competitive advantage is…|Something rivals find hard to copy|A short sale price|A high stock ticker
A good sign in management is…|Clear and honest reporting|Hiding problems|Promising certain returns
Price and value…|Can differ|Are always equal|Never relate
$10 million earnings over 5 million shares is EPS of…|$2|$50|$0.50
A $30 stock earning $2 per share has a P/E of…|15|60|28
Price to sales compares market value with…|Revenue|Debt|Dividends
Book value is roughly…|Assets minus liabilities|Annual sales|Share price times two
A dividend is…|A payment to shareholders|A trading fee|A loan to a company
A dollar received later is usually worth…|Less than a dollar today|More than a dollar today|Exactly the same
A cash flow model depends heavily on…|Its assumptions|The company logo|The ticker letters
Peer comparison works best with…|Similar businesses|Random companies|One company alone
A margin of safety means…|Paying below estimated value|Borrowing to buy|Selling at any loss
An investing objective should reflect…|Your goal and time frame|A rumor|Yesterday's top stock
Asset allocation is…|The mix of asset types you hold|The broker you use|A single trade
Rebalancing means…|Returning to your target mix|Selling everything|Doubling the winner
Two highly correlated assets tend to…|Move together|Move in opposite ways|Never move
An index strategy aims to…|Match an index|Beat it every day|Hold one stock
Dollar-cost averaging means…|Investing set amounts regularly|Waiting for the exact bottom|Investing only once
A benchmark is used to…|Compare performance|Set tax rates|Guarantee returns
$200 growing to $230 is a return of…|15%|30%|13%
A drawdown is…|A fall from a peak|A deposit|A dividend
A useful review habit is…|Checking results against your plan|Trading every hour|Ignoring mistakes
A calm response to a sudden drop is to…|Review your plan first|Panic sell at once|Borrow and double up
Loss aversion means losses…|Feel stronger than equal gains|Do not matter|Are always avoidable
Herd behavior is…|Copying the crowd|Independent research|A fee type
Overconfidence can lead to…|Too much risk and trading|Guaranteed success|Better diversification
Anchoring is…|Fixating on an early number|Comparing many facts|Saving monthly
A warning sign of a bubble is…|Buying only because prices keep rising|Careful valuation|Steady saving
Position sizing decides…|How much to put in one investment|Which app to use|When markets open
Leverage…|Can magnify losses|Only magnifies gains|Removes risk
A trading journal records…|Your reasons and outcomes|Only winning trades|Other people's passwords
A plan is most useful when…|Written before emotions run high|Made after a loss only|Changed every hour
If demand rises and supply stays the same, price tends to…|Rise|Fall|Vanish
GDP measures…|The value of goods and services produced|Stock prices only|Household passwords
The unemployment rate counts…|Labor force members seeking work without a job|Everyone not working|Retired people only
A central bank commonly manages…|Monetary policy|Company hiring|Product design
Raising interest rates tends to make borrowing…|More expensive|Cheaper|Free
A budget deficit means a government…|Spends more than it collects|Collects more than it spends|Has no taxes
If your currency strengthens, imports tend to get…|Cheaper|More expensive|Banned
A tariff is…|A tax on imports|A bank deposit|A share class
A recession is…|A broad fall in economic activity|A stock split|A pay raise
Reading economic news well means…|Checking sources and context|Reacting to headlines only|Trusting rumors`.split('\n').map(l => l.split('|'));

const SAMPLE = {
0:'Money does three jobs. It is a way to pay, a way to compare prices, and a way to store value for later.',
100:'Investing means buying something you expect to earn a return over time. The value can also fall, so money you need soon usually stays in savings.',
120:'Compound growth is earning returns on earlier returns. $100 growing 10% a year is $110 after one year and $121 after two.'};

const COMPANIES = [['SOLR','Sunfield Solar','Energy',42.5],['BYTE','Bytewave Labs','Technology',128.4],['FARM','Greenacre Foods','Consumer',23.1],['MEDI','Cedar Health','Health',76.8],['RAIL','Northline Freight','Industrial',54.2],['PLAY','Tinker Games','Technology',31.7]]
.map(([k,n,sec,p], i) => { const h=[p]; for (let d=1; d<30; d++) h.unshift(+(h[0]/(1+Math.sin(d*(i+2)*1.7)*.021+Math.cos(d*.4+i)*.006)).toFixed(2)); return {k,n,sec,p,h}; });

const DAY = 864e5, PASS = 8;
const fresh = () => ({xp:0, done:[], skipped:[], exams:[], failed:{}, cash:10000, hold:{}, watch:[], trades:0, sub:null});

/* Lessons are numbered 0-799 in order. */
const cleared = (s,i) => s.done.includes(i) || s.skipped.includes(Math.floor(i/100));
const frontier = s => { let i=0; while (i<800 && cleared(s,i)) i++; return i; };
const unlocked = (s,i) => Number.isInteger(i) && i>=0 && i<800 && (cleared(s,i) || i===frontier(s));

function entitlement(sub, now) {
  if (!sub) return {plus:false, state:'free'};
  if (now >= sub.end + (sub.pastDue ? 7*DAY : 0)) return {plus:false, state:'expired'};
  if (sub.pastDue) return {plus:true, state:'past_due'};
  return {plus:true, state: sub.cancel ? 'cancelled' : 'active'};
}
function age(birth, now) {
  const b = new Date(birth+'T00:00:00Z'), n = new Date(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || isNaN(b) || b.toISOString().slice(0,10)!==birth || b>n || b.getUTCFullYear()<1900) return null;
  const had = n.getUTCMonth()>b.getUTCMonth() || (n.getUTCMonth()===b.getUTCMonth() && n.getUTCDate()>=b.getUTCDate());
  return n.getUTCFullYear()-b.getUTCFullYear()-(had?0:1);
}
const shuffle = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const ask = u => ({q:Q[u][0], options:shuffle(Q[u].slice(1))});
const err = m => ({error:m});

function view(s, now) {
  return {...s, frontier:frontier(s), ent:entitlement(s.sub, now),
    courses:NAMES, units:UNITS, kinds:KINDS, companies:COMPANIES, passMark:PASS};
}

/* Every change to a learner's record goes through here. Mutates s. */
function act(s, name, a={}) {
  const i = a.i;
  if (name==='lesson') {
    if (!unlocked(s,i)) return err('Finish the lessons before this one first.');
    const u = Math.floor(i/10);
    return SAMPLE[i] ? {text:SAMPLE[i], ...ask(u)} : {placeholder:true};
  }
  if (name==='complete') {
    if (!unlocked(s,i)) return err('Finish the lessons before this one first.');
    if (SAMPLE[i] && a.answer!==Q[Math.floor(i/10)][1]) return {correct:false};
    if (!cleared(s,i)) { s.done.push(i); s.xp+=20; }
    return {correct:true};
  }
  if (name==='skipStart' || name==='skipSubmit') {
    const f = frontier(s), c = Math.floor(f/100);
    if (f>=800) return err('You have finished every lesson.');
    if (s.failed[c]!==undefined && s.done.length<=s.failed[c]) return err('Complete one more lesson, then you can try the skip test again.');
    if (name==='skipStart') return {course:c, questions:Array.from({length:10},(_,j)=>ask(c*10+j))};
    if (a.course!==c || !Array.isArray(a.answers)) return err('That test is out of date. Start it again.');
    const score = Q.slice(c*10, c*10+10).filter((q,j)=>a.answers[j]===q[1]).length;
    if (score>=PASS) s.skipped.push(c); else s.failed[c]=s.done.length;
    return {score, passed:score>=PASS};
  }
  if (name==='examStart' || name==='examSubmit') {
    const u = a.u;
    if (!(Number.isInteger(u) && u>=0 && u<80) || !Array.from({length:10},(_,l)=>u*10+l).every(x=>cleared(s,x))) return err('Finish all 10 lessons in this unit first.');
    if (name==='examStart') return ask(u);
    const passed = a.answer===Q[u][1];
    if (passed && !s.exams.includes(u)) { s.exams.push(u); s.xp+=50; }
    return {passed};
  }
  const c = COMPANIES.find(x=>x.k===a.k);
  if (!c) return err('Unknown action.');
  if (name==='watch') { s.watch = s.watch.includes(c.k) ? s.watch.filter(k=>k!==c.k) : [...s.watch,c.k]; return {}; }
  if (name==='buy') {
    if (s.cash<c.p) return err('Not enough virtual cash.');
    s.hold[c.k]=(s.hold[c.k]||0)+1; s.cash=+(s.cash-c.p).toFixed(2); s.trades++; return {};
  }
  if (name==='sell') {
    if (!s.hold[c.k]) return err('You do not own that stock.');
    if (!--s.hold[c.k]) delete s.hold[c.k];
    s.cash=+(s.cash+c.p).toFixed(2); s.trades++; return {};
  }
  return err('Unknown action.');
}
const TQ = {fresh, view, act, age, entitlement, frontier, Q, DAY};
if (typeof module!=='undefined') module.exports = TQ; else root.TQ = TQ;
})(this);
