/* Builds the single-file clickable model: same UI and rules, stored in this browser, no accounts. */
const fs = require('node:fs');
const read = f => fs.readFileSync(__dirname+'/'+f,'utf8');
const {demoQuote} = require('./market');
/* The curriculum is several small modules; bundle them with a tiny require. */
const cur = `window.TQ_CURRICULUM=(()=>{const f={},c={};
f['./q']=function(module,require){${read('curriculum/q.js')}};
f['./unit01-quizzes']=function(module,require){${read('curriculum/unit01-quizzes.js')}};
f['./unit01']=function(module,require){${read('curriculum/unit01.js')}};
f['./index']=function(module,require){${read('curriculum/index.js')}};
const r=n=>{if(!c[n]){const m={exports:{}};f[n](m,r);c[n]=m.exports}return c[n]};return r('./index')})();`;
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
