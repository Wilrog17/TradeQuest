/* Builds the single-file clickable model: same UI and rules, stored in this browser, no accounts. */
const fs = require('node:fs');
const read = f => fs.readFileSync(__dirname+'/'+f,'utf8');
const shim = `
(()=>{const KEY='tq-model-v2';let s=TQ.fresh();try{s=Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
window.TQ_LOCAL=async(name,a)=>{const now=Date.now();let result={};
 if(name==='reset'){s=TQ.fresh()}
 else if(name==='checkout')return{error:'Payments are not connected. You have not been charged and your plan is unchanged.'};
 else if(name==='sim'){const v=a.to,plan=(s.sub&&s.sub.plan)||'monthly';s.sub=v==='free'?null:{plan,end:v==='expired'?now-8*TQ.DAY:v==='past_due'?now-TQ.DAY:now+30*TQ.DAY,cancel:v==='cancelled',pastDue:v==='past_due'}}
 else if(name!=='state'){result=TQ.act(s,name,a);if(result.error)return result}
 try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
 return{result,view:TQ.view(s,now)}}})();`;
fs.writeFileSync(__dirname+'/tradequest.html', `<title>TradeQuest</title>
<meta name="claude:search" content="Clickable model of TradeQuest, a finance learning app with lessons unlocked in order, skip tests, unit exams, a simulated $10,000 portfolio, XP and subscription plans. Dark navy and emerald. Companies are made up; no payments are taken.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap">
<style>${read('styles.css')}</style>
<div class="app"><nav id="nav" hidden></nav><main id="main"></main></div>
<script>${read('core.js')}${shim}</script>
<script>${read('app.js')}</script>`);
