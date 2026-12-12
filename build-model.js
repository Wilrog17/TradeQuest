/* Builds the single-file clickable model: same UI and rules, stored in this browser, no accounts. */
const fs = require('node:fs');
const read = f => fs.readFileSync(__dirname+'/'+f,'utf8');
/* The curriculum is several small modules; bundle them with a tiny require. */
const registry = require('./curriculum/registry');
const published = registry.all().filter(r => r.status === 'complete');
/* A unit may be split over several files (unit01.js, unit01-quizzes.js): bundle every file that starts with its number. */
const prefixes = published.map(r => 'unit' + registry.pad(r.map.n));
const seed = ['./map', './q', './gen', ...fs.readdirSync(__dirname + '/curriculum').filter(f => prefixes.some(p => f.startsWith(p)) && f.endsWith('.js')).map(f => './' + f.slice(0, -3))].filter(m => fs.existsSync(__dirname + '/curriculum/' + m.slice(2) + '.js'));
/* Follow every require('./x') from those files too (compact.js, sources.js, ...), so a new shared module is never left out. */
const mods = [];
for (const m of seed) if (!mods.includes(m)) { mods.push(m); for (const [, d] of read('curriculum/' + m.slice(2) + '.js').matchAll(/require\('(\.\/[\w-]+)'\)/g)) if (!seed.includes(d) && !mods.includes(d)) seed.push(d); }
/* Index of published units is generated from the registry, exactly as curriculum/index.js does at run time. */
const indexSrc = 'module.exports={units:{' + published.map(r => `${r.unit.unit}:require('./unit${registry.pad(r.map.n)}')`).join(',') + '}};';
const cur = `window.TQ_CURRICULUM=(()=>{const f={},c={};
${mods.map(m => `f['${m}']=function(module,require){${read('curriculum/' + m.slice(2) + '.js')}};`).join('\n')}
f['../tools/formulas']=function(module,require){${read('tools/formulas.js')}};
f['./index']=function(module,require){${indexSrc}};
const r=n=>{if(!c[n]){const m={exports:{}};f[n](m,r);c[n]=m.exports}return c[n]};window.TQ_MAP=r('./map');return r('./index')})();`;
const shim = `
(()=>{const KEY='tq-model-v2',LOG=KEY+'-trades';let s=TQ.fresh(),log=[];
try{const saved=localStorage.getItem(KEY);s=saved?TQ.migrate(JSON.parse(saved)):TQ.fresh(Date.now());log=JSON.parse(localStorage.getItem(LOG)||'[]')}catch(e){}
const market=TQSim.simProvider(TQ.COMPANIES),sim=market.sim,symbols=TQ.COMPANIES.map(c=>c.k);
window.TQ_LOCAL=async(name,a)=>{const now=Date.now();let result={};a.k=TQ.canon(a.k);
 if(name==='reset'){s=TQ.fresh(now);log=[]}
 else if(name==='quotes'){result={quotes:symbols.map(k=>sim.quote(k,now))}}
 else if(name==='candles'){result=symbols.includes(a.k)?sim.candles(a.k,a.range||'1M',now):{error:'Unknown symbol.'}}
 else if(name==='trades'){const lim=a.limit||50,rows=log.filter(x=>x.round===s.round&&(a.k===undefined||x.k===a.k&&x.t>=(a.since||0))).reverse();result={trades:rows.slice(0,lim),more:rows.length>lim,round:s.round}}
 else if(name==='performance'){const range=TQ.PERF_RANGES[a.range]?a.range:'1M';result={range,start:TQ.roundCapital(s),estimated:false,
   points:TQ.performance(s.start,log.filter(x=>x.round===s.round),TQ.perfTimes(range,now,s.start.t),(k,t)=>sim.priceAt(k,t),(s.capital.grants||[]).filter(g=>g.round===s.round))}}
 else if(name==='news'){result=a.k!==undefined&&!symbols.includes(a.k)?{error:'Unknown symbol.'}:{news:await market.news(a.k??null,Number.isInteger(a.days)&&a.days>0&&a.days<=90?a.days:14),fictional:true}}
 else if(name==='profiles'){result={profiles:Object.fromEntries(symbols.map(k=>[k,market.profile(k)])),marketVol:market.marketVol}}
 else if(name==='company'){result=symbols.includes(a.k)?{risk:market.profile(a.k)}:{error:'Unknown symbol.'}}
 else if(name==='state'){TQ.grantCapital(s,now)}
 else if(name!=='state'){result=TQ.act(s,name,a,{now,price:symbols.includes(a.k)?sim.priceAt(a.k,now):null});if(result.trade&&!result.duplicate)log.push(result.trade)}
 const view={...TQ.view(s,now,a.tz),quotes:symbols.map(k=>sim.quote(k,now))};
 if(result.error)return{error:result.error,view}
 try{localStorage.setItem(KEY,JSON.stringify(s));localStorage.setItem(LOG,JSON.stringify(log))}catch(e){}
 return{result,view}}})();`;
fs.writeFileSync(__dirname+'/tradequest.html', `<title>TradeQuest</title>
<meta name="claude:search" content="Clickable model of TradeQuest, a finance learning app with lessons unlocked in order, skip tests, unit exams, a simulated portfolio that starts at $1,000 and grows with level rewards, moving simulated prices, company pages and trade history, XP and subscription plans. Dark navy and emerald. Real Nasdaq-listed companies and fictional practice companies, all with simulated prices; no payments are taken.">
<meta name="claude:viewport-fit-sides" content="cover">
<style>${read('styles.css').replace(/url\(\/fonts\/([\w-]+\.woff2)\)/g, (m,f) => `url(data:font/woff2;base64,${fs.readFileSync(__dirname+'/fonts/'+f).toString('base64')})`)}</style>
<div class="app"><nav id="nav" hidden></nav><main id="main"></main></div>
<script>(()=>{const module={exports:{}};${read('catalog.js')};window.TQ_CATALOG=module.exports})();${cur}${read('core.js')}${read('sim.js')}${shim}</script>
<script data-boot="theme">${read('theme.js')}</script>
<script>${read('charts.js')}${read('lessons.js')}${read('pages.js')}</script>
<script>${read('app.js')}</script>`);
