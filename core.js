/* TradeQuest content and rules. Used by the server and by the clickable model. */
(function (root) {
/* Unit titles and course (phase) names come from the curriculum map, the single source of truth. */
const MAP = typeof require==='function' ? require('./curriculum/map') : root.TQ_MAP;
const NAMES = MAP.PHASES;
const UNITS = MAP.units.map(u => u.title);
const KINDS = ['Big idea','Key terms','How it works','Worked example','Real-life scenario','Common mistakes','Practice','Compare choices','Apply it','Recap'];

/* One question per unit: question|right answer|wrong|wrong */
const Q = `Which best describes investing?|Committing money now to an asset expecting a return later, with a risk of loss|Placing money where the return is guaranteed|Trading frequently to profit from small price moves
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

/* Written units live in ./curriculum. Lesson numbers run 0-799; unit u owns lessons u*10 to u*10+9. */
const CUR = typeof require==='function' ? require('./curriculum') : root.TQ_CURRICULUM;
const LESSONS = {}, EXAMS = {};
for (const u of Object.values(CUR.units)) {
  u.lessons.forEach((l,j) => { LESSONS[u.unit*10+j] = l; l.quiz.forEach((x,k) => x.id = (u.unit*10+j)+'.'+k); });
  u.exam.forEach((x,k) => x.id = 'x'+u.unit+'.'+k);
  EXAMS[u.unit] = u.exam;
}

/* Fictional yearly figures for each practice company, fixed so learners can practice ratios as the price moves.
   shares outstanding (millions), revenue and net income ($ millions), dividend per share ($), debt-to-equity, employees, founded. */
const FACTS = {
  'SOLR.TQ': {shares:210, revenue:4800, netIncome:380, dividend:0.40, debtToEquity:0.9, employees:9800, founded:2009},
  'BYTE.TQ': {shares:150, revenue:3600, netIncome:640, dividend:0, debtToEquity:0.2, employees:5400, founded:2014},
  'FARM.TQ': {shares:400, revenue:8900, netIncome:610, dividend:0.84, debtToEquity:0.7, employees:21000, founded:1962},
  'MEDI.TQ': {shares:180, revenue:7400, netIncome:820, dividend:1.20, debtToEquity:0.6, employees:32000, founded:1988},
  'RAIL.TQ': {shares:260, revenue:6100, netIncome:900, dividend:1.60, debtToEquity:1.3, employees:14500, founded:1931},
  'PLAY.TQ': {shares:300, revenue:2200, netIncome:290, dividend:0, debtToEquity:0.1, employees:3100, founded:2011}};
/* Fictional practice companies. Their tickers end in .TQ so they can never be mistaken for, or looked up as,
   a real listed symbol (plain four-letter codes such as PLAY and RAIL are used by real companies).
   p and h are the fixed DEMO sample prices that lesson tools use; live simulated prices come from sim.js. */
const COMPANIES = [
  ['SOLR.TQ','Sunfield Solar','Energy',42.5,'Designs and installs rooftop and community solar systems, and sells the panels it makes.'],
  ['BYTE.TQ','Bytewave Labs','Technology',128.4,'Sells cloud software that helps small businesses manage orders, stock and payments.'],
  ['FARM.TQ','Greenacre Foods','Consumer',23.1,'Makes packaged breakfast foods and snacks sold in supermarkets.'],
  ['MEDI.TQ','Cedar Health','Health',76.8,'Runs a network of outpatient clinics and develops at-home testing kits.'],
  ['RAIL.TQ','Northline Freight','Industrial',54.2,'Operates freight trains and warehouses that move goods between ports and cities.'],
  ['PLAY.TQ','Tinker Games','Technology',31.7,'Develops video games for phones and consoles, earning from sales and in-game purchases.']]
.map(([k,n,sec,p,about], i) => { const h=[p]; for (let d=1; d<30; d++) h.unshift(+(h[0]/(1+Math.sin(d*(i+2)*1.7)*.021+Math.cos(d*.4+i)*.006)).toFixed(2)); return {k,n,sec,p,h,about,fictional:true,facts:FACTS[k]}; });
/* What the browser needs about each company; the simulator's settings and sample history stay on the server. */
const companyView = () => COMPANIES.map(({h, sim, p, ...c}) => c);
/* Tickers used before the .TQ suffix. Old records and old browser tabs still work. Only the practice companies. */
const OLD_TICKERS = Object.fromEntries(COMPANIES.map(c=>[c.k.replace('.TQ',''), c.k]));
/* Real Nasdaq-listed companies (catalog.js): real names and tickers, SIMULATED prices. A synthetic starting level from
   the ticker, between $12 and $240, keeps every price clearly the simulator's own (never a remembered real price) and
   keeps shares affordable with the starting capital. The browser gets the list from the server; the offline model bundles catalog.js. */
const anchorLevel = k => { let h = 2166136261; for (let i=0;i<k.length;i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); } return 12 + ((h>>>0) % 22800)/100; };
const CAT = typeof require==='function' ? require('./catalog') : root.TQ_CATALOG;
if (CAT) {
  CAT.REAL.forEach(([k,n,legal,sec,themes,about], j) => { const level = +anchorLevel(k).toFixed(2), p = CAT.START[k] || level, i = COMPANIES.length, h=[level];
    for (let d=1; d<30; d++) h.unshift(+(h[0]/(1+Math.sin(d*(i+2)*1.7)*.021+Math.cos(d*.4+i)*.006)).toFixed(2));
    COMPANIES.push({k, n, sec, p, h, about, fictional:false, real:true, legal, themes, listing:'Nasdaq', listedAsOf:CAT.LISTED, sim:CAT.SIM_SECTOR[sec]}); }); }
const canon = k => typeof k==='string' && Object.hasOwn(OLD_TICKERS,k) ? OLD_TICKERS[k] : k;

const DAY = 864e5, PASS = 8, GOAL = 3, DRILL_XP_DAILY = 10;
const QUIZ_N = 5, QUIZ_PASS = 4, EXAM_N = 20, EXAM_PASS = 15;
/* A check drawn before the switch to 5 questions keeps its own size; its pass mark is the old 3 in 4 (8 → 6). */
const quizRule = p => ({size:p.ids.length, pass:p.ids.length===QUIZ_N ? QUIZ_PASS : Math.ceil(p.ids.length*3/4)});
const START_CASH = 1000, MAX_QTY = 100000;
/* Simulated capital. Every account starts with START_CASH of simulated money and unlocks more at level milestones:
   [level, amount added]. Each milestone is credited once, automatically, and recorded in s.capital.grants with the
   round it arrived in. Capital is a reward for learning, never trading earnings: gains are always measured against
   the capital put in. Accounts saved before this existed started with LEGACY_CASH; they keep it (nothing is taken
   away) and are credited only where a milestone's running total goes above it. */
const LEGACY_CASH = 10000;
const CAPITAL = [[3,1000],[5,2000],[10,3000],[15,3000],[25,5000],[40,10000],[60,25000]];
const capitalTiers = () => { let total = START_CASH; return CAPITAL.map(([lv,amount]) => ({level:lv, amount, total:(total+=amount)})); };
const capitalTotal = s => (s.capital.legacy||START_CASH) + s.capital.grants.reduce((a,g)=>a+g.amount,0);
/* Credits every milestone reached and not yet recorded. Returns the new grants (amount 0 when an earlier start covered it). */
function grantCapital(s, now) {
  const lv = level(s.xp), out = [];
  for (const t of capitalTiers()) {
    if (t.level>lv || s.capital.grants.some(g=>g.level===t.level)) continue;
    const amount = Math.max(0, t.total - capitalTotal(s)), g = {level:t.level, amount, t:now, round:s.round};
    if (!amount) g.covered = true;
    s.capital.grants.push(g); s.cash = cents(s.cash + amount); out.push(g);
  }
  return out;
}
/* Capital put into the current round: what it started with plus the milestones credited during it. */
const roundCapital = s => cents(s.start.cash + s.capital.grants.filter(g=>g.round===s.round && g.amount).reduce((a,g)=>a+g.amount,0));
/* Portfolio fields: hold = shares per symbol, basis = total cost of the shares held (average-cost method),
   realized = gains and losses locked in by selling in this round, round = how many times the learner has reset,
   start = the position the current round began with (performance history replays trades from it). */
/* Content version: bumped each time a unit's full lessons are published. PUBLISHED_IN says in which version each
   unit got its full lessons (Unit 1 was written before versions were tracked). A record saved under an older version
   may hold completions of a unit's placeholder lessons; migrate() turns those into "passed" (place kept, no credit). */
const PUBLISHED_IN = {0:1, 1:2, 2:3, 3:4, 4:5, 5:6, 6:7, 7:8, 8:9, 9:10, 10:11, 11:12, 12:13, 13:14, 14:15, 15:16, 16:17, 17:18, 18:19, 19:20, 20:21, 21:22, 22:23, 23:24, 24:25, 25:26, 26:27, 27:28, 28:29, 29:30, 30:31, 31:32, 32:33, 33:34, 34:35, 35:36, 36:37, 37:38, 38:39, 39:40, 40:41, 41:42, 42:43, 43:44, 44:45, 45:46, 46:47, 47:48, 48:49, 49:50, 50:51, 51:52, 52:53, 53:54, 54:55, 55:56, 56:57, 57:58, 58:59, 59:60, 60:61, 61:62, 62:63, 63:64, 64:65, 65:66, 66:67, 67:68, 68:69, 69:70, 70:71, 71:72, 72:73, 73:74, 74:75, 75:76, 76:77, 77:78, 78:79, 79:80}, CV = Math.max(...Object.values(PUBLISHED_IN));
/* Short tips shown in Markets and Portfolio. A learner can dismiss each one; only these ids are accepted. */
const TIPS = ['market-sim','chart-candles','order-review','portfolio-diversify','portfolio-costs','news-fictional','profile-ratios','risk-volatility'];
const fresh = (now=null) => ({cv:CV, tips:[], orders:[], xp:0, done:[], passed:[], skipped:[], lskip:[], exams:[], failed:{}, quiz:{}, cash:START_CASH, hold:{}, watch:[], prefs:{}, trades:0, sub:null, days:{}, activeDays:0, drills:0, drill:null, pending:null, earned:{}, lsteps:{}, lacts:{}, qhold:{},
  basis:{}, realized:0, round:0, start:{t:now, cash:START_CASH, hold:{}}, capital:{legacy:0, grants:[]}});
const cents = x => Math.round(x*100)/100;
const renameKeys = o => Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[canon(k),v]));

/* Brings a saved record up to date. Progress and XP are kept. Lessons marked complete that have
   no written content are moved to "passed" so they do not count as learning. */
function migrate(old) {
  const legacy = !old || !('start' in old);
  const s = Object.assign(fresh(), old), cv = (old && old.cv) || 1;
  /* Saved before simulated capital rewards: that account started with LEGACY_CASH, and keeps it. */
  if (old && !old.capital) s.capital = {legacy:LEGACY_CASH, grants:[]};
  /* Units published after this record was last saved: completions and exam passes from their placeholder days
     become "passed" and legacy exams, like any other unwritten completion. */
  const newer = Object.keys(PUBLISHED_IN).map(Number).filter(u => PUBLISHED_IN[u] > cv);
  if (newer.length) {
    const before = s.done.filter(i => newer.includes(Math.floor(i/10)));
    s.passed = [...new Set([...s.passed, ...before])]; s.done = s.done.filter(i => !before.includes(i));
    const ex = s.exams.filter(u => newer.includes(u));
    if (ex.length) { s.legacyExams = [...new Set([...(s.legacyExams||[]), ...ex])]; s.exams = s.exams.filter(u => !ex.includes(u)); }
  }
  s.cv = CV;
  if (!s.prefs || typeof s.prefs!=='object') s.prefs = {};
  if (!Array.isArray(s.lskip)) s.lskip = [];
  const unwritten = s.done.filter(i => !LESSONS[i]);
  if (unwritten.length) { s.passed = [...new Set([...s.passed, ...unwritten])]; s.done = s.done.filter(i => LESSONS[i]); }
  /* Old tickers become .TQ tickers. Running this again changes nothing. */
  s.hold = renameKeys(s.hold); s.basis = renameKeys(s.basis); s.watch = [...new Set(s.watch.map(canon))];
  /* Holdings bought before cost basis was tracked: every earlier trade used the fixed DEMO sample price, so that is their cost. */
  for (const [k,n] of Object.entries(s.hold)) if (!Object.hasOwn(s.basis,k)) { const c = COMPANIES.find(x=>x.k===k); if (c) s.basis[k] = cents(n*c.p); }
  /* Exams passed for units that had no written exam (the old one-question check) no longer count toward rank,
     achievements or goals. They are kept in legacyExams, and the XP they gave is kept. */
  const legacyExams = s.exams.filter(u => !EXAMS[u]);
  if (legacyExams.length) { s.legacyExams = [...new Set([...(s.legacyExams||[]), ...legacyExams])]; s.exams = s.exams.filter(u => EXAMS[u]); }
  /* Streak from the learning days already on record (the last 14 days are kept). */
  if (!s.streak) s.streak = Object.keys(s.days).sort().reduce((st,day)=>extendStreak(st,day), {count:0,best:0,last:null});
  /* A record from before trade history: the current round starts from the position it already holds. */
  if (legacy) s.start = {t:null, cash:s.cash, hold:{...s.hold}};
  return s;
}

/* Lessons are numbered 0-799 in order. */
/* A skip test only ever skips lessons that are not written yet. Written lessons are cleared by passing their quiz. */
const cleared = (s,i) => s.done.includes(i) || s.passed.includes(i) || (s.skipped.includes(Math.floor(i/100)) && !LESSONS[i]);
/* Only exams with a real exam bank count toward rank, achievements and goals. */
const realExams = s => s.exams.filter(u => EXAMS[u]);
/* A skipped lesson (s.lskip) lets the learner move on, but it is not cleared: it earns no XP, counts as no lesson
   passed, and its unit exam stays closed until it is passed. It stays open so the learner can come back to it. */
const skippedLesson = (s,i) => (s.lskip||[]).includes(i) && !cleared(s,i);
const reached = (s,i) => cleared(s,i) || skippedLesson(s,i);
/* Skipping stays within one unit at a time: while lessons skipped in an earlier unit are not yet passed, lessons in a
   later unit must be passed, not skipped. Returns that earlier unit's index, or null when skipping i is allowed. */
const skipBlock = (s,i) => { const u = Math.floor(i/10), owed = (s.lskip||[]).filter(j => skippedLesson(s,j) && Math.floor(j/10) < u); return owed.length ? Math.floor(Math.min(...owed)/10) : null; };
const frontier = s => { let i=0; while (i<800 && reached(s,i)) i++; return i; };
const unlocked = (s,i) => Number.isInteger(i) && i>=0 && i<800 && (reached(s,i) || i===frontier(s));

/* Plans. Free keeps everything essential: every lesson, quiz and exam, simulated trading, portfolio tracking,
   XP, streaks and achievements. Premium adds analysis tools on top. No payment provider exists: a paid
   subscription (s.sub) can only ever be written by a verified provider webhook, which is not built. A one-time,
   7-day Premium preview needs no payment details and is the only way to see Premium today. */
const PREVIEW_DAYS = 7;
/* The planned Premium price. Shown only: there is no checkout, and nothing is ever charged. */
const PREMIUM_PRICE = {amount:4.99, currency:'USD', per:'month', label:'$4.99/month'};
const FEATURES = [
  // [id, name, free, premium, built]
  ['lessons','Every lesson, knowledge check and unit exam','Included','Included',true],
  ['trading','Paper trading with $1,000 of simulated cash, plus more unlocked as you level up','Included','Included',true],
  ['tracking','Portfolio tracking: holdings, performance, trade history','Included','Included',true],
  ['rewards','XP, streaks, milestones and achievements','Included','Included',true],
  ['drills','Calculation drills and market tips','Included','Included',true],
  ['exercises','Extra practice drills: dividend yield, position sizing, portfolio weight','—','Included',true],
  ['insights','Portfolio insights: risk, concentration and diversification','—','Included',true],
  ['scenarios','Scenario simulations: how a market fall would hit your portfolio','—','Included',true],
  ['charting','Advanced charting: moving-average overlays','—','Included',true],
  ['stats','Detailed performance statistics: drawdown, best and worst days','—','Included',true],
  ['challenges','Investment challenges','—','Planned',false],
  ['marketScenarios','Advanced simulated market scenarios','—','Planned',false]];
function entitlement(sub, now, preview=null) {
  const paid = !sub ? {plus:false, state:'free'}
    : now >= sub.end + (sub.pastDue ? 7*DAY : 0) ? {plus:false, state:'expired'}
    : sub.pastDue ? {plus:true, state:'past_due'} : {plus:true, state: sub.cancel ? 'cancelled' : 'active'};
  if (!paid.plus && preview && now < preview.until) return {plus:true, premium:true, state:'preview', until:preview.until};
  return {...paid, premium:paid.plus};
}
function age(birth, now) {
  const b = new Date(birth+'T00:00:00Z'), n = new Date(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || isNaN(b) || b.toISOString().slice(0,10)!==birth || b>n || b.getUTCFullYear()<1900) return null;
  const had = n.getUTCMonth()>b.getUTCMonth() || (n.getUTCMonth()===b.getUTCMonth() && n.getUTCDate()>=b.getUTCDate());
  return n.getUTCFullYear()-b.getUTCFullYear()-(had?0:1);
}
const shuffle = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
/* A knowledge check covers the lesson rather than one corner of it: levels are dealt in turn (Applied, Foundational,
   Analytical, ...), and within a level a question type not yet used comes first, so five questions are not five
   versions of one idea. A worked calculation is included when the lesson has one. */
function drawQuiz(bank, n = QUIZ_N) {
  const pools = {F:shuffle(bank.filter(x=>x.level==='F')), A:shuffle(bank.filter(x=>x.level==='A')), N:shuffle(bank.filter(x=>x.level==='N'))};
  const out = [], types = new Set();
  const take = lv => { const pool = pools[lv]; if (!pool.length) return;
    const k = Math.max(0, pool.findIndex(x=>!types.has(x.type))); const [x] = pool.splice(k,1); out.push(x); types.add(x.type); };
  const calc = bank.filter(x=>x.type==='calc');
  if (calc.length) { const x = shuffle(calc)[0]; pools[x.level].splice(pools[x.level].indexOf(x),1); out.push(x); types.add('calc'); }
  for (let turn = 0; out.length < Math.min(n, bank.length); turn++) take(['A','F','N'][turn%3]);
  return shuffle(out);
}
const ask = u => ({q:Q[u][0], options:shuffle(Q[u].slice(1))});
const err = m => ({error:m});

/* Quiz delivery and grading. The server remembers which questions it sent (s.pending),
   so a learner cannot choose their own questions or grade answers they were shown earlier. */
const deliver = x => ({id:x.id, q:x.q, level:x.level, type:x.type, options:shuffle(x.o)});
function grade(bank, ids, answers) {
  const byId = new Map(bank.map(x=>[x.id,x]));
  const given = new Map(answers.map(a=>[a && a.id, a && a.answer]));
  const review = ids.map(id => { const x = byId.get(id), chosen = given.has(id) ? given.get(id) : null;
    return {id, q:x.q, level:x.level, type:x.type, options:x.o, chosen, correct:x.o[0], ok:chosen===x.o[0], why:x.why}; });
  return {score:review.filter(r=>r.ok).length, total:ids.length, review};
}
/* Screens in a lesson: overview, one per section, practice, recap, knowledge check. LessonView builds the same list. */
const lessonSteps = l => l.sections.length + 4;
/* Moves a quiz with answers in it aside before another quiz or exam takes its place. */
function park(s) { const p = s.pending; if (p && p.kind==='quiz' && p.given && Object.keys(p.given).length) s.qhold[p.i] = {ids:p.ids, given:p.given}; }
const answersOk = (a, ids) => Array.isArray(a) && a.length<=ids.length && a.every(x=>x && typeof x.id==='string' && ids.includes(x.id) && (x.answer===null || typeof x.answer==='string'));
function finishQuiz(s, i, l, p, answers, day) {
  s.pending = null;
  const rule = quizRule(p), r = grade(l.quiz, p.ids, answers), passed = r.score>=rule.pass, old = s.quiz[i]||{};
  /* Best score is kept with the size of the check it came from (older records were out of 8). */
  const better = !old.best || r.score/r.total > old.best/(old.of||8);
  const q = s.quiz[i] = {best:better ? r.score : old.best, of:better ? r.total : (old.of||8), attempts:(old.attempts||0)+1};
  if (passed) {
    if (!s.done.includes(i)) { s.done.push(i); s.xp+=20; }
    s.passed = s.passed.filter(x=>x!==i); s.lskip = (s.lskip||[]).filter(x=>x!==i);
    log(s,day,d=>d.lessons++,'lessons');
  }
  return {...r, passed, pass:rule.pass, attempts:q.attempts};
}
/* Exam: one question from each lesson, then the rest at random from the remaining bank. */
function examPick(bank) {
  const first = [1,2,3,4,5,6,7,8,9,10].flatMap(l => shuffle(bank.filter(x=>x.l===l)).slice(0,1));
  const rest = shuffle(bank.filter(x=>!first.includes(x))).slice(0, EXAM_N-first.length);
  return shuffle([...first, ...rest]);
}

/* "Today" in the learner's own time zone. tz is Date.getTimezoneOffset() in minutes. */
const dayKey = (now, tz) => new Date(now - (Number.isInteger(tz) && Math.abs(tz)<=840 ? tz : 0)*60000).toISOString().slice(0,10);
const today = (s,day) => ({lessons:0, exams:0, drills:{}, ...s.days[day]});
/* Streaks count learning days. Up to REST days in a row can be skipped without losing the streak, so a day off is
   never a failure. Nothing is taken away when a streak ends; the best streak is kept. */
const REST = 2;
const dayNum = day => Math.round(Date.parse(day+'T00:00:00Z')/DAY);
function extendStreak(st, day) {
  if (st.last===day) return st;
  const gap = st.last ? dayNum(day)-dayNum(st.last) : Infinity;
  if (gap<1) return st;
  const count = gap<=REST+1 ? st.count+1 : 1;
  return {count, best:Math.max(st.best||0, count), last:day};
}
function streakView(st, day) {
  const gap = st.last ? dayNum(day)-dayNum(st.last) : Infinity, alive = gap<=REST+1;
  return {count: alive ? st.count : 0, best: st.best||0, learnedToday: gap===0, restLeft: alive && gap>0 ? REST+1-gap : REST, rest: REST};
}
function log(s, day, fn, wkey) {
  if (!s.days[day]) { s.activeDays++; s.streak = extendStreak(s.streak||{count:0,best:0,last:null}, day); bumpWeek(s, day, 'days'); }
  if (wkey) bumpWeek(s, day, wkey);
  const d = today(s,day); fn(d); s.days[day] = d;
  for (const k of Object.keys(s.days).sort().slice(0,-14)) delete s.days[k];
}

/* Calculation drills use made-up numbers, generated fresh each time. */
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const DRILLS = {
  pe: {title:'Price to earnings', make() { const e=rnd(2,9), p=e*rnd(8,30); return {q:`A share costs $${p}. Earnings per share are $${e}. What is the P/E ratio?`, answer:p/e, how:`P/E = price ÷ earnings per share = ${p} ÷ ${e} = ${p/e}`}; }},
  margin: {title:'Gross margin', make() { const rev=rnd(2,20)*100, m=rnd(4,16)*5, cost=rev*(100-m)/100; return {q:`Revenue is $${rev} million and cost of revenue is $${cost} million. What is the gross margin, in percent?`, answer:m, how:`Gross margin = (revenue − cost of revenue) ÷ revenue = (${rev} − ${cost}) ÷ ${rev} = ${m}%`}; }},
  eps: {title:'Earnings per share', make() { const sh=rnd(2,20)*5, e=rnd(1,8), ni=sh*e; return {q:`Net income is $${ni} million and there are ${sh} million shares (no preferred stock). What is EPS, in dollars?`, answer:e, how:`EPS = net income ÷ shares = ${ni} ÷ ${sh} = $${e}`}; }},
  ret: {title:'Simple return', make() { const a=rnd(2,20)*10, r=rnd(1,8)*5, b=a*(100+r)/100; return {q:`An investment goes from $${a} to $${b} with no income paid. What is the return, in percent?`, answer:r, how:`Return = (end − start) ÷ start = (${b} − ${a}) ÷ ${a} = ${r}%`}; }},
  dy: {prem:true, title:'Dividend yield', make() { const p=rnd(4,20)*10, y=rnd(1,12)*0.5, d=+(p*y/100).toFixed(2); return {q:`A share costs $${p} and pays $${d.toFixed(2)} in dividends a year. What is the dividend yield, in percent?`, answer:y, how:`Dividend yield = yearly dividend ÷ price × 100 = ${d.toFixed(2)} ÷ ${p} × 100 = ${y}%`}; }},
  size: {prem:true, title:'Position sizing', make() { const stop=rnd(1,8), n=rnd(2,12)*5, risk=n*stop; return {q:`You will risk $${risk} on a trade. Your stop is $${stop} below the entry price. How many shares can you buy?`, answer:n, how:`Shares = amount at risk ÷ loss per share = ${risk} ÷ ${stop} = ${n} shares.`}; }},
  weight: {prem:true, title:'Portfolio weight', make() { const t=rnd(4,20)*500, w=rnd(1,16)*5, v=t*w/100; return {q:`A holding is worth $${v} in a $${t} portfolio. What is its weight, in percent?`, answer:w, how:`Weight = holding ÷ total × 100 = ${v} ÷ ${t} × 100 = ${w}%`}; }},
};
const FREE_DRILLS = Object.keys(DRILLS).filter(k => !DRILLS[k].prem);
/* ---------- Daily missions and weekly challenges ----------
   Progress comes from today's learning log (s.days) and today's extras (s.dayx: trades, Market of the Day answers,
   simulated challenges), which do not start a streak day. Rewards are claimed by the learner, once each, through act(),
   so XP only moves inside the same saved change. Unclaimed missions simply expire: nothing is ever taken away. */
const MISSION_XP = 10, WEEKLY_XP = 50, WEEKS_KEPT = 26;
const extras = (s,day) => (s.dayx && s.dayx.day===day) ? s.dayx : {day, trades:0, motd:0, challenges:0};
function bumpExtra(s, day, key) { const x = extras(s,day); s.dayx = {...x, [key]:(x[key]||0)+1}; bumpWeek(s, day, key); }
const drillTotal = d => Object.values(d.drills||{}).reduce((a,b)=>a+b,0);
const missionKinds = day => { const k=FREE_DRILLS, n=Math.floor(Date.parse(day)/DAY); return [k[n%k.length], k[(n+1)%k.length]]; };
/* Rotating missions: each is [id, text, need, have(today, extras)]. All are free and stay possible after the last lesson. */
/* Only features that exist are offered: simulated investing challenges are planned, not built, so they are not missions. */
const MISSION_POOL = day => { const [k, k2] = missionKinds(day); return [
  ['drill:'+k, `Solve ${/^[aeiou]/i.test(DRILLS[k].title)?"an":"a"} ${DRILLS[k].title.toLowerCase()} drill`, 1, d=>(d.drills||{})[k]||0, k],
  ['drills3', 'Solve 3 calculation drills', 3, d=>drillTotal(d)],
  ['trade', 'Place a practice trade in the simulated market', 1, (d,x)=>x.trades],
  ['motd', 'Answer the Market of the Day question', 1, (d,x)=>x.motd],
  ['drill:'+k2, `Solve ${/^[aeiou]/i.test(DRILLS[k2].title)?"an":"a"} ${DRILLS[k2].title.toLowerCase()} drill`, 1, d=>(d.drills||{})[k2]||0, k2]]; };
function missions(s, day) {
  const d = today(s,day), x = extras(s,day), n = dayNum(day), pool = MISSION_POOL(day);
  const picked = [['learn', 'Pass a lesson quiz or unit exam (reviews count)', 1, d=>d.lessons+d.exams], pool[n%5], pool[(n+2)%5]];
  const claimed = (s.claims && s.claims.day===day) ? s.claims.ids : [];
  return picked.map(([id, text, need, have, drill]) => { const h = Math.min(have(d,x), need);
    return {id, text, need, progress:[h, need], done:h>=need, xp:MISSION_XP, claimed:claimed.includes(id), ...(drill ? {drill} : {})}; });
}
/* Weeks start on Monday, from the same day key the streak uses. */
const weekKey = day => { const n = dayNum(day), mon = n - ((n+3)%7); return new Date(mon*DAY).toISOString().slice(0,10); };
const emptyWeek = () => ({lessons:0, exams:0, drills:0, trades:0, motd:0, challenges:0, days:0, claimed:false});
function bumpWeek(s, day, key, by=1) {
  const wk = weekKey(day); s.weeks = s.weeks || {};
  const w = s.weeks[wk] = {...emptyWeek(), ...s.weeks[wk]}; w[key] = (w[key]||0) + by;
  for (const k of Object.keys(s.weeks).sort().slice(0,-WEEKS_KEPT)) delete s.weeks[k];
}
const WEEKLY = [
  ['lessons5', 'Pass 5 lesson quizzes or unit exams (reviews count)', 5, w=>w.lessons+w.exams],
  ['days4', 'Learn on 4 different days', 4, w=>w.days],
  ['drills10', 'Solve 10 calculation drills', 10, w=>w.drills],
  ['motd3', 'Answer 3 Market of the Day questions', 3, w=>w.motd],
  ['trades3', 'Place 3 practice trades in the simulated market', 3, w=>w.trades]];
function weekly(s, day) {
  const wk = weekKey(day), w = {...emptyWeek(), ...(s.weeks||{})[wk]}, [id, text, need, have] = WEEKLY[Math.floor(dayNum(wk)/7) % WEEKLY.length];
  const h = Math.min(have(w), need), ends = new Date((dayNum(wk)+6)*DAY).toISOString().slice(0,10);
  const history = Object.entries(s.weeks||{}).filter(([k])=>k!==wk).sort(([a],[b])=>b.localeCompare(a)).slice(0,8)
    .map(([k,v])=>({week:k, claimed:!!v.claimed, active:v.days||0}));
  return {id, week:wk, ends, text, need, progress:[h, need], done:h>=need, claimed:!!w.claimed, xp:WEEKLY_XP, wins:s.weeklyWins||0, history};
}

/* ---------- Market of the Day ----------
   A short daily item built only from published, sourced lesson content (labelled Concept), so no new financial claims
   are made here. The simulated-market part is added on screen from TradeQuest's own fictional prices (labelled Simulated). */
const seeded = n => () => { n = (n*1103515245 + 12345) % 2147483648; return n/2147483648; };
/* Units whose lessons still have a source gap (docs/CURRICULUM_PROGRESS.md) are left out until the gap is closed. */
const MOTD_SKIP_UNITS = [49,50,54,55,56,58,64,69,71,73,74,75,76,77].map(n=>n-1);
const motdIds = () => Object.keys(LESSONS).map(Number).filter(i => !MOTD_SKIP_UNITS.includes(Math.floor(i/10)));
function motd(s, day) {
  const ids = motdIds(), n = dayNum(day), i = ids[(n*37) % ids.length], l = LESSONS[i];
  const rand = seeded(n), qs = l.quiz.filter(x=>x.level==='F'), x = (qs.length ? qs : l.quiz)[Math.floor(rand()*(qs.length||l.quiz.length))];
  const options = [...x.o].map(o=>[rand(),o]).sort((a,b)=>a[0]-b[0]).map(([,o])=>o);
  const src = (l.sources||[])[0], answered = s.motdLog && s.motdLog.day===day ? s.motdLog : null;
  const unit = Math.floor(i/10), term = (l.terms||[])[0];
  return {day, label:'Concept', lesson:i, unit, title:l.title, term:term ? {name:term[0], meaning:term[1]} : null,
    takeaway:(l.recap||[]).join(' '), why:l.intro, objectives:(l.objectives||[]).slice(0,3), question:x.q, options,
    source:Array.isArray(src) ? {by:src[0], title:src[1], url:src[2]} : null,
    /* Further reading: every source the lesson cites (official agencies and regulators first, as the unit standard requires). */
    sources:(l.sources||[]).filter(Array.isArray).map(([by,title,url,checked])=>({by,title,url,checked:checked||null})),
    answer: answered ? {chosen:answered.chosen, ok:answered.chosen===x.o[0], correct:x.o[0], why:x.why} : null};
}
const motdCorrect = day => { const ids = motdIds(), n = dayNum(day), l = LESSONS[ids[(n*37) % ids.length]];
  const rand = seeded(n), qs = l.quiz.filter(x=>x.level==='F'), x = (qs.length ? qs : l.quiz)[Math.floor(rand()*(qs.length||l.quiz.length))]; return x; };

function capitalView(s) {
  const lv = level(s.xp), tiers = capitalTiers().map(t => ({...t, reached:lv>=t.level, grant:s.capital.grants.find(g=>g.level===t.level)||null}));
  const next = tiers.find(t=>!t.reached) || null, prev = [...tiers].reverse().find(t=>t.reached);
  const from = prev ? (prev.level-1)*100 : 0;
  return {start:START_CASH, legacy:s.capital.legacy||0, total:capitalTotal(s), roundIn:roundCapital(s), level:lv, tiers,
    next: next && {level:next.level, amount:next.amount, total:Math.max(next.total, capitalTotal(s)), xpNeeded:(next.level-1)*100 - s.xp, progress:[s.xp-from, (next.level-1)*100-from]},
    history:[...s.capital.grants].reverse()};
}

/* Curriculum progress, counted from the curriculum itself: 80 units in 8 stages, 10 lessons per unit. "Available"
   means published (written) lessons; "not yet available" is the rest. Passed, in progress and skipped never overlap. */
function curriculum(s) {
  const U = UNITS.length, per = KINDS.length, total = U*per, stagesOf = NAMES.length, perStage = U/stagesOf;
  const started = i => !cleared(s,i) && !skippedLesson(s,i) && (((s.lsteps||{})[i]||[0,0])[1]>0 || !!(s.qhold||{})[i] || (s.pending && s.pending.kind==='quiz' && s.pending.i===i));
  const count = ids => { const pub = ids.filter(i=>LESSONS[i]);
    return {total:ids.length, published:pub.length, notAvailable:ids.length-pub.length, passed:pub.filter(i=>s.done.includes(i)).length,
      inProgress:pub.filter(started).length, skipped:pub.filter(i=>skippedLesson(s,i)).length}; };
  const range = (a,n) => Array.from({length:n},(_,k)=>a+k), done = unitsDone(s);
  const stages = NAMES.map((name,k) => { const units = range(k*perStage, perStage), c = count(units.flatMap(u=>range(u*per, per)));
    const status = !c.published ? 'upcoming' : c.passed===c.total ? 'complete' : (c.passed||c.inProgress||c.skipped) ? 'inProgress' : 'notStarted';
    return {name, first:units[0], last:units[units.length-1], units:units.length, unitsPublished:units.filter(u=>LESSONS[u*per]).length,
      unitsComplete:units.filter(u=>done.includes(u)).length, ...c, status}; });
  return {units:U, lessonsPerUnit:per, ...count(range(0,total)), unitsPublished:range(0,U).filter(u=>LESSONS[u*per]).length,
    unitsComplete:done.length, examsPassed:realExams(s).length, started:range(0,total).filter(i=>LESSONS[i]&&started(i)), stages};
}

/* Lessons passed in each written unit, and the units with all ten passed. */
const unitCounts = s => { const c = {}; for (const i of s.done) if (LESSONS[i]) c[Math.floor(i/10)] = (c[Math.floor(i/10)]||0)+1; return c; };
const unitsDone = s => Object.entries(unitCounts(s)).filter(([,n])=>n===10).map(([u])=>+u);
const level = xp => 1 + Math.floor(xp/100);
/* [id, name, earned?, progress toward it as [have, need] (optional)]. Earning never depends on portfolio results. */
const ACHIEVEMENTS = [
  ['lesson','First lesson passed', s=>s.done.length>0], ['exam','First exam passed', s=>realExams(s).length>0], ['exams5','Five exams passed', s=>realExams(s).length>=5, s=>[realExams(s).length,5]],
  ['drill','First calculation drill', s=>s.drills>0], ['drill25','25 drills solved', s=>s.drills>=25, s=>[s.drills,25]], ['testout','Tested out of a course', s=>s.skipped.length>0],
  ['days5','Learned on five different days', s=>s.activeDays>=5, s=>[s.activeDays,5]], ['trade','First practice trade', s=>s.trades>0], ['watch3','Three companies watched', s=>s.watch.length>=3, s=>[s.watch.length,3]],
  ['quiz10','Ten lesson quizzes passed', s=>s.done.length>=10, s=>[s.done.length,10]],
  ['unit','First unit completed', s=>unitsDone(s).length>0, s=>[Math.max(0,...Object.values(unitCounts(s))),10]],
  ['streak3','Three-day learning streak', s=>((s.streak||{}).best||0)>=3, s=>[(s.streak||{}).count||0,3]],
  ['streak7','Seven-day learning streak', s=>((s.streak||{}).best||0)>=7, s=>[(s.streak||{}).count||0,7]],
  ['lessons25','25 lessons passed', s=>s.done.length>=25, s=>[s.done.length,25]],
  ['level5','Reached level 5', s=>level(s.xp)>=5, s=>[s.xp,400]],
  ['lessons100','100 lessons passed', s=>s.done.length>=100, s=>[s.done.length,100]],
  ['weekly1','First weekly challenge completed', s=>(s.weeklyWins||0)>=1], ['weekly4','Four weekly challenges completed', s=>(s.weeklyWins||0)>=4, s=>[s.weeklyWins||0,4]]];

/* Rank depends only on learning and, later, research. Never on portfolio results. */
const RANKS = ['Investment Student','Junior Research Analyst','Equity Research Analyst','Portfolio Analyst','Senior Investment Analyst','Investment Strategist'];
function career(s) {
  const lessons=s.done.length, exams=realExams(s).length, level = lessons>=10 && exams>=2 ? 1 : 0;
  return {ranks:RANKS, level, next: level===0 ? `Pass 10 lesson quizzes (${Math.min(lessons,10)}/10) and 2 unit exams (${Math.min(exams,2)}/2).` : 'More ranks will open in a future update.'};
}

let COMPANY_VIEW = null;
function view(s, now, tz) {
  COMPANY_VIEW = COMPANY_VIEW || companyView();
  const day = dayKey(now,tz), d = today(s,day), {drill, pending, days, orders, lsteps, lacts, qhold, dayx, claims, motdLog, weeks, ...rest} = s;
  return {...rest, frontier:frontier(s), skipOwed:skipBlock(s, frontier(s)), ent:{...entitlement(s.sub, now, s.preview), previewUsed:!!s.preview, previewDays:PREVIEW_DAYS},
    features:FEATURES.map(([id,name,free,premium,built])=>({id,name,free,premium,built})),
    goal:{target:GOAL, count:d.lessons+d.exams+Object.values(d.drills).reduce((a,b)=>a+b,0)},
    missions:missions(s,day), weekly:weekly(s,day), motd:motd(s,day), career:career(s), streak:streakView(s.streak||{count:0}, day),
    /* The skip test cannot be taken now every lesson is written, so its badge shows only to those who earned it. */
    achievements:ACHIEVEMENTS.filter(([id,,test]) => id!=='testout' || id in s.earned || test(s)).map(([id,name,test,prog]) => { const done = id in s.earned || test(s); return {id, name, done, date:s.earned[id]||null, progress:!done && prog ? prog(s).map((x,k)=>k?x:Math.min(x, prog(s)[1])) : null}; }),
    drillXpDaily:DRILL_XP_DAILY, drillKinds:Object.entries(DRILLS).map(([k,v])=>[k,v.title,!!v.prem]), price:PREMIUM_PRICE,
    written:Object.keys(LESSONS).map(Number), examUnits:Object.keys(EXAMS).map(Number),
    lessonTitles:Object.fromEntries(Object.values(CUR.units).map(u=>[u.unit,u.lessons.map(l=>l.title)])),
    /* Knowledge checks started and not finished, with how many questions are answered: {lesson: answered}. */
    checksOpen:Object.fromEntries([...Object.entries(qhold||{}).map(([i,q])=>[i, Object.keys(q.given).length]), ...(pending && pending.kind==='quiz' ? [[pending.i, Object.keys(pending.given||{}).length]] : [])].filter(x=>x[1]>0)),
    checksOf:Object.fromEntries([...Object.entries(qhold||{}).map(([i,q])=>[i, q.ids.length]), ...(pending && pending.kind==='quiz' ? [[pending.i, pending.ids.length]] : [])]),
    quizRule:{size:QUIZ_N, pass:QUIZ_PASS, attemptsPerQuestion:1}, examRule:{size:EXAM_N, pass:EXAM_PASS, attemptsPerSitting:1},
    curriculum:curriculum(s), capital:capitalView(s), courses:NAMES, units:UNITS, kinds:KINDS, companies:COMPANY_VIEW, passMark:PASS};
}

/* Every change to a learner's record goes through here. Mutates s. */
function act(s, name, a={}, ctx={}) {
  const now = ctx.now || Date.now(), day = dayKey(now, a.tz);
  const had = ACHIEVEMENTS.filter(([,,t])=>t(s)).map(([id])=>id);
  const xp0 = s.xp, streak0 = (s.streak||{}).count||0, units0 = unitsDone(s);
  const result = change(s, name, a, ctx, day);
  const granted = result.error ? [] : grantCapital(s, now).filter(g=>g.amount);
  /* What this action earned, for the celebration on screen. XP only ever changes the first time something is done,
     so a refresh or a repeat shows no reward. */
  if (!result.error && s.xp!==xp0) {
    const st = (s.streak||{}).count||0, unit = unitsDone(s).find(u=>!units0.includes(u));
    result.reward = {xp:s.xp-xp0, total:s.xp, level:level(s.xp), levelUp:level(s.xp)>level(xp0), toNext:100-s.xp%100,
      streak:st, streakUp:st>streak0, unitDone:unit===undefined ? null : unit};
  }
  if (granted.length) (result.reward = result.reward || {}).capital = {amount:granted.reduce((a,g)=>a+g.amount,0), total:capitalTotal(s), levels:granted.map(g=>g.level)};
  if (!result.error) for (const [id,,t] of ACHIEVEMENTS) if (!(id in s.earned) && t(s)) s.earned[id] = had.includes(id) ? null : day;
  return result;
}
function change(s, name, a, ctx, day) {
  const i = a.i, locked = 'Finish the lessons before this one first.';
  if (name==='lesson') {
    if (!unlocked(s,i)) return err(locked);
    const l = LESSONS[i];
    if (!l) return {placeholder:true};
    const {quiz, ...content} = l, p = s.pending;
    return {lesson:{...content, quizBank:quiz.length}, best:s.quiz[i]||null, step:s.lsteps[i]||null, acts:(s.lacts&&s.lacts[i])||[], steps:lessonSteps(l),
      quizOpen: p && p.kind==='quiz' && p.i===i ? Object.keys(p.given||{}).length : (s.qhold[i] ? Object.keys(s.qhold[i].given).length : null),
      /* The rule of a check already under way, which may be an older 8-question one. */
      openRule: p && p.kind==='quiz' && p.i===i ? quizRule(p) : (s.qhold[i] ? quizRule(s.qhold[i]) : null)};
  }
  if (name==='lessonAct') {
    /* A finished activity on a lesson screen, kept with the account so it stays done in every tab and on every device. */
    if (!unlocked(s,i)) return err(locked);
    if (!LESSONS[i]) return err('This lesson is not written yet.');
    if (typeof a.id!=='string' || !/^\d{1,3}:\d{1,2}$/.test(a.id)) return err('That activity was not understood.');
    if (!s.lacts || typeof s.lacts!=='object') s.lacts = {};
    const list = s.lacts[i] || (s.lacts[i] = []);
    if (!list.includes(a.id) && list.length < 64) list.push(a.id);
    return {acts:list};
  }
  if (name==='lessonStep') {
    /* Where the learner is in a lesson's screens: [current, furthest reached]. The furthest never goes back. */
    if (!unlocked(s,i)) return err(locked);
    const l = LESSONS[i]; if (!l) return err('This lesson is not written yet.');
    const last = lessonSteps(l)-1, clamp = v => Number.isInteger(v) ? Math.max(0, Math.min(last, v)) : null;
    const at = clamp(a.at), prev = s.lsteps[i] || [0,0];
    if (at===null) return err('That step was not understood.');
    /* The furthest step can only move forward one screen at a time, so the knowledge check cannot be reached by skipping. */
    const max = Math.max(prev[1], Math.min(at, prev[1]+1));
    s.lsteps[i] = [Math.min(at, max), max];
    return {step:s.lsteps[i]};
  }
  if (name==='quizStart') {
    if (!unlocked(s,i)) return err(locked);
    const l = LESSONS[i];
    if (!l) return err('This lesson is not written yet, so it has no quiz.');
    if (!s.done.includes(i) && (s.lsteps[i]||[0,0])[1] < lessonSteps(l)-1) return err('Work through every section of the lesson first. The knowledge check is the last step.');
    /* A quiz already under way is resumed with the same questions and the answers already given, so leaving
       or refreshing never deals a fresh set. A quiz left for another one is kept and picked up again later. */
    let p = s.pending;
    if (!(p && p.kind==='quiz' && p.i===i)) {
      park(s);
      if (s.qhold[i]) { p = s.pending = {kind:'quiz', i, ...s.qhold[i]}; delete s.qhold[i]; }
      else p = s.pending = {kind:'quiz', i, ids:drawQuiz(l.quiz).map(x=>x.id)};
    }
    const byId = new Map(l.quiz.map(x=>[x.id,x])), given = p.given || {};
    return {questions:p.ids.map(id=>deliver(byId.get(id))), rule:quizRule(p),
      given:Object.fromEntries(Object.entries(given).map(([id,ch])=>{ const x=byId.get(id); return [id, {ok:ch===x.o[0], chosen:ch, correct:x.o[0], why:x.why}]; }))};
  }
  if (name==='quizAnswer') {
    /* Formal quiz: one attempt per question. The answer is recorded and the right answer revealed in the same reply;
       a second answer to the same question is refused, so there is no retry. */
    const p = s.pending, l = LESSONS[i];
    if (!p || p.kind!=='quiz' || p.i!==i || !l) return err('That quiz is out of date. Start it again.');
    if (typeof a.id!=='string' || !p.ids.includes(a.id)) return err('That question is not part of this quiz.');
    if (!(a.answer===null || typeof a.answer==='string')) return err('The answer was not understood.');
    p.given = p.given || {};
    if (Object.hasOwn(p.given, a.id)) return err('That question was already answered. Quiz questions have one attempt.');
    const x = l.quiz.find(q=>q.id===a.id);
    p.given[a.id] = a.answer;
    const out = {ok:a.answer===x.o[0], chosen:a.answer, correct:x.o[0], why:x.why, answered:Object.keys(p.given).length, total:p.ids.length};
    if (out.answered===p.ids.length) out.final = finishQuiz(s, i, l, p, p.ids.map(id=>({id, answer:p.given[id]})), day);
    return out;
  }
  if (name==='quizSubmit') {
    const p = s.pending, l = LESSONS[i];
    if (!p || p.kind!=='quiz' || p.i!==i || !l) return err('That quiz is out of date. Start it again.');
    if (!answersOk(a.answers, p.ids)) return err('The answers were not understood.');
    const given = p.given || {};
    /* Anything already answered one question at a time stays as recorded. */
    const merged = p.ids.map(id => ({id, answer: Object.hasOwn(given,id) ? given[id] : ((a.answers.find(x=>x.id===id)||{}).answer ?? null)}));
    /* Every question must be answered: a check with gaps is not graded, and nothing is used up. */
    const missing = merged.filter(x=>x.answer===null).length;
    if (missing) return err(`Answer all ${p.ids.length} questions to finish the knowledge check. ${missing} ${missing===1?'is':'are'} still unanswered.`);
    return finishQuiz(s, i, l, p, merged, day);
  }
  if (name==='passOver') {
    if (!unlocked(s,i) || LESSONS[i]) return err(LESSONS[i] ? 'This lesson is written. Read it and pass its quiz to move on.' : locked);
    if (!cleared(s,i)) s.passed.push(i);
    return {};
  }
  if (name==='drillStart') {
    if (!Object.hasOwn(DRILLS,a.kind)) return err('Unknown drill.');
    if (DRILLS[a.kind].prem && !entitlement(s.sub, ctx.now||Date.now(), s.preview).premium) return err('This drill is part of Premium.');
    s.drill = {kind:a.kind, ...DRILLS[a.kind].make()};
    return {kind:a.kind, title:DRILLS[a.kind].title, q:s.drill.q};
  }
  if (name==='drillSubmit') {
    if (!s.drill) return err('Start a new drill first.');
    const text = String(a.answer ?? '').replace(/[$%,\s]/g,'');
    if (text==='' || !Number.isFinite(Number(text))) return err('Enter a number.');
    const {kind, answer, how} = s.drill, correct = Math.abs(Number(text)-answer) < 0.05;
    s.drill = null;
    /* Drills earn XP for the first DRILL_XP_DAILY correct answers each day; more answers still count as practice
       (missions, achievements, the daily goal) but give no XP, so drills cannot be repeated for unlimited XP or capital. */
    const earns = correct && drillTotal(today(s,day)) < DRILL_XP_DAILY;
    if (correct) { s.drills++; if (earns) s.xp+=5; log(s,day,d=>d.drills[kind]=(d.drills[kind]||0)+1,'drills'); }
    return {correct, how, xpLimited: correct && !earns};
  }
  if (name==='claimMission') {
    const m = missions(s,day).find(x=>x.id===a.id);
    if (!m) return err('That mission is not one of today’s missions.');
    if (m.claimed) return err('You already claimed this mission today.');
    if (!m.done) return err('Finish the mission first, then claim it.');
    s.claims = (s.claims && s.claims.day===day) ? {day, ids:[...s.claims.ids, m.id]} : {day, ids:[m.id]};
    s.xp += MISSION_XP; return {claimed:m.id};
  }
  if (name==='claimWeekly') {
    const w = weekly(s,day);
    if (w.claimed) return err('You already claimed this week’s challenge.');
    if (!w.done) return err('Finish this week’s challenge first, then claim it.');
    bumpWeek(s, day, 'claimed', 0); s.weeks[w.week].claimed = true; s.weeklyWins = (s.weeklyWins||0)+1;
    s.xp += WEEKLY_XP; return {claimed:w.id};
  }
  if (name==='motdAnswer') {
    if (typeof a.answer!=='string') return err('Choose an answer.');
    if (s.motdLog && s.motdLog.day===day) return err('You already answered today’s question. A new one arrives tomorrow.');
    const x = motdCorrect(day);
    if (!x.o.includes(a.answer)) return err('That answer is not one of the options.');
    s.motdLog = {day, chosen:a.answer}; bumpExtra(s, day, 'motd');
    return {ok:a.answer===x.o[0], correct:x.o[0], why:x.why};
  }
  const count = s.done.length + s.passed.length;
  if (name==='lessonSkip') {
    if (!LESSONS[i]) return err('That lesson is not available.');
    if (cleared(s,i)) return err('You have already passed this lesson.');
    if (skippedLesson(s,i)) return err('You have already skipped this lesson. You can still open it and pass its check.');
    if (i!==frontier(s)) return err('You can only skip your next lesson.');
    const owed = skipBlock(s,i); if (owed!==null) return err(`Pass the lessons you skipped in Unit ${owed+1} before skipping in a new unit.`);
    if (a.confirm!==true) return err('Confirm that you want to skip this lesson.');
    s.lskip.push(i); s.pending = s.pending && s.pending.i===i ? null : s.pending;
    return {skipped:i, next:frontier(s)};
  }
  if (name==='skipStart' || name==='skipSubmit') {
    const f = frontier(s), c = Math.floor(f/100);
    if (f>=800) return err('You have reached the end of the lessons.');
    if (s.failed[c]!==undefined && count<=s.failed[c]) return err('Move forward one more lesson, then you can try the skip test again.');
    if (Array.from({length:100},(_,j)=>c*100+j).some(i => LESSONS[i] && !s.done.includes(i)))
      return err('This course has full lessons you have not passed yet. The skip test can only skip lessons that are not written yet, so work through the full lessons first.');
    if (name==='skipStart') return {course:c, questions:Array.from({length:10},(_,j)=>ask(c*10+j))};
    if (a.course!==c || !Array.isArray(a.answers)) return err('That test is out of date. Start it again.');
    const score = Q.slice(c*10, c*10+10).filter((q,j)=>a.answers[j]===q[1]).length;
    if (score>=PASS) s.skipped.push(c); else s.failed[c]=count;
    return {score, passed:score>=PASS};
  }
  if (name==='examStart' || name==='examSubmit') {
    const u = a.u;
    if (!(Number.isInteger(u) && u>=0 && u<80) || !Array.from({length:10},(_,l)=>u*10+l).every(x=>cleared(s,x))) return err(Array.from({length:10},(_,l)=>u*10+l).some(x=>skippedLesson(s,x)) ? 'Pass the lessons you skipped in this unit first. The unit exam needs all 10 lessons passed.' : 'Get through all 10 lessons in this unit first.');
    if (EXAMS[u]) {
      if (name==='examStart') {
        const picked = examPick(EXAMS[u]);
        park(s);
        s.pending = {kind:'exam', u, ids:picked.map(x=>x.id)};
        return {questions:picked.map(deliver), rule:{size:EXAM_N, pass:EXAM_PASS}};
      }
      const p = s.pending;
      if (!p || p.kind!=='exam' || p.u!==u) return err('That exam is out of date. Start it again.');
      if (!answersOk(a.answers, p.ids)) return err('The answers were not understood.');
      const missing = p.ids.filter(id => !a.answers.some(x=>x.id===id && x.answer!==null)).length;
      if (missing) return err(`Answer all ${p.ids.length} questions, then submit. ${missing} ${missing===1?'is':'are'} still unanswered.`);
      s.pending = null;
      const r = grade(EXAMS[u], p.ids, a.answers), passed = r.score>=EXAM_PASS;
      if (passed && !s.exams.includes(u)) { s.exams.push(u); s.xp+=50; log(s,day,d=>d.exams++,'exams'); }
      /* Answers and explanations are shown only after submission, and only for the questions that were missed. */
      return {...r, passed, pass:EXAM_PASS, review:r.review.map(x => x.ok ? {id:x.id, q:x.q, level:x.level, type:x.type, chosen:x.chosen, ok:true} : x)};
    }
    /* Units without written content have no exam: nothing can be earned from them. */
    return err('This unit’s exam is not written yet. It opens when the unit’s full lessons are published.');
  }
  if (name==='previewStart') {
    /* One 7-day preview per account. No payment details, nothing to cancel, it simply ends. */
    if (entitlement(s.sub, ctx.now||Date.now()).plus) return err('You already have Premium.');
    if (s.preview) return err('The Premium preview has already been used on this account.');
    const now = ctx.now || Date.now();
    s.preview = {start:now, until:now + PREVIEW_DAYS*DAY};
    return {until:s.preview.until};
  }
  if (name==='previewEnd') {
    if (!s.preview || (ctx.now||Date.now()) >= s.preview.until) return err('There is no Premium preview running.');
    s.preview.until = ctx.now || Date.now();
    return {};
  }
  if (name==='portfolioReset') {
    /* Starts a new round with fresh virtual cash. Learning progress, XP, achievements and the trade log are kept. */
    /* A reset returns to the capital already unlocked. It grants nothing, so resetting cannot collect rewards again. */
    s.cash = capitalTotal(s); s.hold = {}; s.basis = {}; s.realized = 0; s.round++;
    s.start = {t:ctx.now || Date.now(), cash:s.cash, hold:{}};
    return {round:s.round};
  }
  /* Market tips the learner has dismissed (shown again after tipsReset). */
  if (name==='tipDismiss') { if (!TIPS.includes(a.id)) return err('Unknown tip.'); if (!s.tips.includes(a.id)) s.tips.push(a.id); return {}; }
  if (name==='tipsReset') { s.tips = []; return {}; }
  /* Display preferences that follow the account across devices: appearance (dark, light or system) and whether the
     Profile achievements section is open. Unknown keys and values are refused, so the record stays small and valid. */
  if (name==='prefs') {
    const p = {...(s.prefs||{})};
    if ('theme' in a) { if (!['dark','light','system'].includes(a.theme)) return err('Unknown appearance.'); p.theme = a.theme; }
    if ('achOpen' in a) p.achOpen = !!a.achOpen;
    if ('onboarded' in a) p.onboarded = !!a.onboarded;
    s.prefs = p; return {prefs:p};
  }
  const c = COMPANIES.find(x=>x.k===canon(a.k));
  if (!c) return err('Unknown action.');
  if (name==='watch') { s.watch = s.watch.includes(c.k) ? s.watch.filter(k=>k!==c.k) : [...s.watch,c.k]; return {}; }
  if (name==='buy' || name==='sell') {
    /* An order id makes a repeated submit (double tap, retry after a dropped connection) return the first result
       instead of trading twice. The last 20 ids are kept. */
    if (a.oid!==undefined && !(typeof a.oid==='string' && /^[\w-]{8,64}$/.test(a.oid))) return err('That order could not be read. Please review it again.');
    const oid = a.oid===undefined ? null : a.oid;
    const prior = oid && (s.orders||[]).find(o=>o.oid===oid);
    if (prior) return {trade:prior.trade, duplicate:true};
    const price = ctx.price, qty = a.qty===undefined ? 1 : a.qty;
    if (!(Number.isInteger(qty) && qty>=1 && qty<=MAX_QTY)) return err(`Enter a whole number of shares from 1 to ${MAX_QTY.toLocaleString('en-US')}.`);
    if (!(Number.isFinite(price) && price>0)) return err('No current price is available, so no trade was made.');
    const total = cents(qty*price), held = s.hold[c.k]||0;
    let realized = null;
    if (name==='buy') {
      if (s.cash<total) return err(`Not enough virtual cash. At the current price of $${price.toFixed(2)}, ${qty} share${qty===1?'':'s'} would cost $${total.toFixed(2)} and you have $${s.cash.toFixed(2)}. Nothing was bought.`);
      s.hold[c.k] = held+qty; s.basis[c.k] = cents((s.basis[c.k]||0)+total); s.cash = cents(s.cash-total);
    } else {
      if (!held) return err('You do not own that stock.');
      if (qty>held) return err(`You own ${held} share${held===1?'':'s'}, so you cannot sell ${qty}.`);
      const cost = cents((s.basis[c.k]||0)*qty/held);
      realized = cents(total-cost); s.realized = cents((s.realized||0)+realized);
      s.basis[c.k] = cents((s.basis[c.k]||0)-cost); s.hold[c.k] = held-qty;
      if (!s.hold[c.k]) { delete s.hold[c.k]; delete s.basis[c.k]; }
      s.cash = cents(s.cash+total);
    }
    s.trades++; bumpExtra(s, day, 'trades');
    const trade = {t:ctx.now || Date.now(), round:s.round, k:c.k, side:name, qty, price, total, realized, cash:s.cash};
    if (oid) s.orders = [...(s.orders||[]), {oid, trade}].slice(-20);
    return {trade};
  }
  return err('Unknown action.');
}
/* Portfolio value over time, replayed from the round's starting position and its trades (oldest first).
   priceAt(symbol, t) gives a price at a moment; times are the moments to value. */
/* Capital milestones credited during the round are cash added at their time: a trade's cash snapshot already
   includes any earlier grant, so a grant only adds to cash after the last trade before it. Each point also carries
   the capital put in by then, so gains never count added capital. */
function performance(start, trades, times, priceAt, grants=[]) {
  const events = [...trades.map(x=>({t:x.t, x})), ...grants.filter(g=>g.amount).map(g=>({t:g.t, g}))].sort((a,b)=>a.t-b.t || (a.x?-1:1));
  return times.map(t => {
    let cash = start.cash, capital = start.cash; const hold = {...start.hold};
    for (const e of events) { if (e.t>t) break;
      if (e.x) { cash = e.x.cash; hold[e.x.k] = (hold[e.x.k]||0) + (e.x.side==='buy'?e.x.qty:-e.x.qty); }
      else { cash += e.g.amount; capital += e.g.amount; } }
    let value = cash, ok = true;
    for (const [k,n] of Object.entries(hold)) if (n) { const p = priceAt(k,t); if (Number.isFinite(p)) value += n*p; else ok = false; }
    return {t, value: ok ? cents(value) : null, capital:cents(capital)};
  });
}
/* Moments at which to value the portfolio for a performance range, never before the round began. */
const PERF_RANGES = {'1W':[7,DAY/8], '1M':[30,DAY], '3M':[91,DAY], '1Y':[365,DAY]};
function perfTimes(range, now, startT) {
  const [days, rangeStep] = PERF_RANGES[range] || PERF_RANGES['1M'], from = Math.max(now-days*DAY, startT || 0), times = [];
  /* A young portfolio gets finer points, so its chart still has a shape. */
  const step = Math.min(rangeStep, Math.max(5*6e4, (now-from)/120));
  for (let t=now; t>=from && times.length<400; t-=step) times.unshift(t);
  if (times[0]>from) times.unshift(from);
  return times;
}
const TQ = {DRILL_XP_DAILY, anchorLevel, curriculum, CAPITAL, LEGACY_CASH, capitalTiers, capitalTotal, grantCapital, roundCapital, missions, weekly, weekKey, motd, MISSION_XP, WEEKLY_XP, FEATURES, PREVIEW_DAYS, PREMIUM_PRICE, lessonSteps, level, unitsDone, ACHIEVEMENTS, MAP, fresh, migrate, CV, PUBLISHED_IN, TIPS, extendStreak, streakView, REST, canon, performance, perfTimes, PERF_RANGES, START_CASH, MAX_QTY, view, act, age, entitlement, frontier, career, Q, COMPANIES, DRILLS, DAY, LESSONS, EXAMS, QUIZ_N, QUIZ_PASS, EXAM_N, EXAM_PASS};
if (typeof module!=='undefined') module.exports = TQ; else root.TQ = TQ;
})(this);
