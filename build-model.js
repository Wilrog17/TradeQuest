/* Builds the single-file clickable model: same UI and rules, stored in this browser, no accounts. */
const fs = require('node:fs');
const read = f => fs.readFileSync(__dirname+'/'+f,'utf8');
const {demoQuote} = require('./market');
/* The curriculum is several small modules; bundle them with a tiny require. */
const registry = require('./curriculum/registry');
const published = registry.all().filter(r => r.status === 'complete');
/* A unit may be split over several files (unit01.js, unit01-quizzes.js): bundle every file that starts with its number. */
const prefixes = published.map(r => 'unit' + registry.pad(r.map.n));
const mods = ['./map', './q', './gen', ...fs.readdirSync(__dirname + '/curriculum').filter(f => prefixes.some(p => f.startsWith(p)) && f.endsWith('.js')).map(f => './' + f.slice(0, -3))].filter(m => fs.existsSync(__dirname + '/curriculum/' + m.slice(2) + '.js'));
/* Index of published units is generated from the registry, exactly as curriculum/index.js does at run time. */
const indexSrc = 'module.exports={units:{' + published.map(r => `${r.unit.unit}:require('./unit${registry.pad(r.map.n)}')`).join(',') + '}};';
const cur = `window.TQ_CURRICULUM=(()=>{const f={},c={};
${mods.map(m => `f['${m}']=function(module,require){${read('curriculum/' + m.slice(2) + '.js')}};`).join('\n')}
f['../tools/formulas']=function(module,require){${read('tools/formulas.js')}};
f['./index']=function(module,require){${indexSrc}};
const r=n=>{if(!c[n]){const m={exports:{}};f[n](m,r);c[n]=m.exports}return c[n]};window.TQ_MAP=r('./map');return r('./index')})();`;
const shim = `
const demoQuote=${demoQuote.toString()};
(()=>{const KEY='tq-model-v2';let s=TQ.fresh();try{s=TQ.migrate(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
window.TQ_LOCAL=async(name,a)=>{const now=Date.now();let result={};
 if(name==='reset'){s=TQ.fresh()}
 else if(name!=='state'){const c=TQ.COMPANIES.find(x=>x.k===a.k);result=TQ.act(s,name,a,{now,price:c&&c.p})}
 const view={...TQ.view(s,now,a.tz),quotes:TQ.COMPANIES.map(c=>demoQuote(c))};
 if(result.error)return{error:result.error,view}
 try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
 return{result,view}}})();`;
fs.writeFileSync(__dirname+'/tradequest.html', `<title>TradeQuest</title>
<meta name="claude:search" content="Clickable model of TradeQuest, a finance learning app with lessons unlocked in order, skip tests, unit exams, a simulated $10,000 portfolio, XP and subscription plans. Dark navy and emerald. Companies are made up; no payments are taken.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap">
<style>${read('styles.css')}</style>
<div class="app"><nav id="nav" hidden></nav><main id="main"></main></div>
<script>${cur}${read('core.js')}${shim}</script>
<script>${read('charts.js')}${read('lessons.js')}</script>
<script>${read('app.js')}</script>`);
