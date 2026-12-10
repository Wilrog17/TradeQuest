/* Renders lesson content (data) and runs the interactive tools. No dependencies.
   Tools use only the numbers shown on the page, or the DEMO sample prices, and say so. */
(function (root) {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const usd = (n,d=0) => (n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const shuffle = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const num = (el, k, lo, hi, dflt) => { const v = parseFloat(el.querySelector(`[data-k="${k}"]`)?.value); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt; };
const field = (k, label, v, step='any') => `<label>${label}<input data-k="${k}" type="number" inputmode="decimal" step="${step}" value="${v}"></label>`;
let V = null;
/* Knowledge checks inside lessons allow exactly two attempts. tries = attempts already used before this answer.
   (Formal quizzes and unit exams are server-side and allow one attempt per question; see core.js.) */
const MAX_CHECK_TRIES = 2;
function checkStep(tries, correct) {
  const n = tries + 1;
  if (correct) return {tries:n, done:true, outcome:'correct'};
  return n >= MAX_CHECK_TRIES ? {tries:n, done:true, outcome:'reveal'} : {tries:n, done:false, outcome:'retry'};
}

const TOOLS = {
  compound: {
    html: () => `<h4>Compound growth explorer</h4><p class="mut">Hypothetical constant return. Not a forecast.</p><div class="fields">${field('start','Starting amount ($)',1000)}${field('add','Added each month ($)',200)}${field('rate','Yearly return (%)',7)}${field('years','Years',30)}</div><div class="out"></div>`,
    run(el) {
      const start=num(el,'start',0,1e7,1000), add=num(el,'add',0,1e6,200), rate=num(el,'rate',-20,30,7)/100, years=Math.round(num(el,'years',1,60,30)), i=rate/12;
      let bal=start, put=start; const b=[bal], p=[put];
      for (let m=1; m<=years*12; m++) { bal = bal*(1+i)+add; put += add; if (m%12===0) { b.push(bal); p.push(put); } }
      el.querySelector('.out').innerHTML = `<div class="stats"><div><span>Final balance</span><b>${usd(bal)}</b></div><div><span>You put in</span><b>${usd(put)}</b></div><div><span>Growth</span><b>${usd(bal-put)}</b></div></div>`
        + root.Charts.multi([{name:'Balance',values:b,color:'#2fd48f'},{name:'Amount you put in',values:p,color:'#95a5c6'}],{label:'Balance and deposits by year',fmt:v=>usd(v)})
        + `<p class="mut">Monthly compounding, deposits at the end of each month. Try years = 10 versus 30 with the same deposits.</p>`;
    }},
  inflation: {
    html: () => `<h4>Inflation and purchasing power</h4><p class="mut">Hypothetical constant rates.</p><div class="fields">${field('amt','Amount today ($)',1000)}${field('inf','Inflation (% a year)',3)}${field('nom','Investment return (% a year)',5)}${field('years','Years',20)}</div><div class="out"></div>`,
    run(el) {
      const amt=num(el,'amt',0,1e7,1000), inf=num(el,'inf',-5,30,3)/100, nom=num(el,'nom',-20,30,5)/100, years=Math.round(num(el,'years',1,60,20));
      const cash=[], inv=[];
      for (let y=0; y<=years; y++) { cash.push(amt/(1+inf)**y); inv.push(amt*((1+nom)/(1+inf))**y); }
      const real=(1+nom)/(1+inf)-1;
      el.querySelector('.out').innerHTML = `<div class="stats"><div><span>Cash after ${years} years buys what ${usd(cash.at(-1))} buys today</span><b>${usd(cash.at(-1))}</b></div><div><span>Something costing ${usd(100)} today would cost</span><b>${usd(100*(1+inf)**years,2)}</b></div><div><span>Real return</span><b>${(real*100).toFixed(2)}%</b></div><div><span>Investment, in today’s dollars</span><b>${usd(inv.at(-1))}</b></div></div>`
        + root.Charts.multi([{name:'Cash (real value)',values:cash,color:'#ff7d7d'},{name:'Invested (real value)',values:inv,color:'#2fd48f'}],{label:'Purchasing power by year',fmt:v=>usd(v)})
        + `<p class="mut">Real return = (1 + nominal) ÷ (1 + inflation) − 1.</p>`;
    }},
  horizon: {
    html: () => `<h4>Time horizon simulation</h4><p class="mut"><b>SIMULATED.</b> 4,000 made-up paths. Each year’s return is drawn independently from a bell curve with the average and swing you choose. Real markets are not exactly like that, so treat the odds as an illustration.</p><div class="fields">${field('mean','Average yearly return (%)',7)}${field('sd','Yearly swing, standard deviation (%)',15)}</div><div class="out"></div>`,
    run(el) {
      const mean=num(el,'mean',-5,20,7)/100, sd=num(el,'sd',1,60,15)/100, HS=[1,3,5,10,20], N=4000;
      let seed=12345; const rnd=()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
      const norm=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
      const ends={}; HS.forEach(h=>ends[h]=[]);
      for (let n=0; n<N; n++) { let v=1; for (let y=1; y<=20; y++) { v*=Math.max(0.01,1+mean+sd*norm()); if (ends[y]) ends[y].push(v); } }
      const rows=HS.map(h=>{ const e=ends[h].sort((a,b)=>a-b); return {h, loss:e.filter(x=>x<1).length/N*100, low:e[Math.floor(N*0.1)]*10000, mid:e[Math.floor(N/2)]*10000}; });
      el.querySelector('.out').innerHTML = `<p><b>Chance of ending below the starting amount</b></p>${root.Charts.bars(rows.map(r=>[`${r.h} year${r.h>1?'s':''}`,r.loss]))}<div class="scroll"><table><tr><th>Years</th><th>Weak case (10th percentile)</th><th>Middle case</th></tr>${rows.map(r=>`<tr><td>${r.h}</td><td>${usd(r.low)}</td><td>${usd(r.mid)}</td></tr>`).join('')}</table></div><p class="mut">Starting from $10,000, before inflation, taxes and fees. Raise the swing and watch the longer horizons: time helps, but it does not remove the chance of a loss.</p>`;
    }},
  diversify: {
    html: () => `<h4>Diversification with DEMO prices</h4><p class="mut"><b>DEMO.</b> These are made-up companies with sample prices that never update. They say nothing about real markets. The portfolio is the selected companies held in equal weights, rebalanced daily.</p><div class="checks">${V.companies.map((c,i)=>`<label><input type="checkbox" data-k="c${i}" ${i===0?'checked':''}> ${c.k}</label>`).join('')}</div><div class="out"></div>`,
    run(el) {
      const sel=V.companies.filter((c,i)=>el.querySelector(`[data-k="c${i}"]`)?.checked);
      if (!sel.length) { el.querySelector('.out').innerHTML='<p class="mut">Select at least one company.</p>'; return; }
      const rets=c=>c.h.slice(1).map((p,t)=>p/c.h[t]-1), sdv=r=>{ const m=r.reduce((a,b)=>a+b,0)/r.length; return Math.sqrt(r.reduce((a,b)=>a+(b-m)**2,0)/(r.length-1)); };
      const all=sel.map(rets), port=all[0].map((_,t)=>all.reduce((a,r)=>a+r[t],0)/all.length);
      const grow=r=>{ let v=100; return [v, ...r.map(x=>v*=1+x)]; }, pg=grow(port);
      const avgSd=all.map(sdv).reduce((a,b)=>a+b,0)/all.length, pSd=sdv(port);
      const colors=['#6aa7ff','#f2c35b','#c792ea','#ff9e64','#7dcfff','#bb9af7'];
      el.querySelector('.out').innerHTML = `<div class="stats"><div><span>Average swing of the selected companies (daily)</span><b>${(avgSd*100).toFixed(2)}%</b></div><div><span>Swing of the combined portfolio (daily)</span><b>${(pSd*100).toFixed(2)}%</b></div><div><span>Combined change over the sample</span><b>${((pg.at(-1)/100-1)*100).toFixed(1)}%</b></div></div>`
        + root.Charts.multi([...sel.map((c,i)=>({name:c.k,values:grow(all[i]),color:colors[i%6],width:1})),{name:'Combined portfolio',values:pg,color:'#2fd48f',width:2.6}],{label:'Sample prices, starting at 100',fmt:v=>v.toFixed(0)})
        + `<p class="mut">Select more companies and watch the portfolio’s swing fall below the average of its parts. This works here because the sample companies do not move together; real holdings can be more alike.</p>`;
    }},
  analysis: {
    html: () => `<h4>Analyze a DEMO company</h4><p class="mut"><b>DEMO.</b> Educational practice only, not advice. Nothing here is saved or graded.</p><div class="fields"><label>Company<select data-k="co">${V.companies.map(c=>`<option value="${c.k}">${c.k}, ${c.n}</option>`).join('')}</select></label>${field('sh','Shares',10,1)}</div><div class="out"></div>
      <h4>Your notes (for practice)</h4><label class="wide">Why would you own it?<input data-k="why" type="text" maxlength="160" placeholder="because…"></label><label class="wide">Main risk<input data-k="risk" type="text" maxlength="160" placeholder="the main risk is…"></label><label class="wide">What would make you reconsider?<input data-k="chg" type="text" maxlength="160" placeholder="I would reconsider if…"></label><p class="thesis"></p>
      <p><a class="up" href="#market">Open Markets to make a practice trade</a></p>`,
    run(el) {
      const c=V.companies.find(x=>x.k===el.querySelector('[data-k="co"]').value)||V.companies[0], q=V.quotes.find(x=>x.symbol===c.k), sh=Math.round(num(el,'sh',1,100000,10));
      const r=c.h.slice(1).map((p,t)=>p/c.h[t]-1), m=r.reduce((a,b)=>a+b,0)/r.length, sd=Math.sqrt(r.reduce((a,b)=>a+(b-m)**2,0)/(r.length-1));
      const price=c.p /* the lesson works with the fixed DEMO sample price, matching its sample chart */, cost=price?price*sh:null;
      el.querySelector('.out').innerHTML = `<div class="stats"><div><span>${c.k} sample price <i class="badge demo">DEMO</i></span><b>${price?usd(price,2):'unavailable'}</b></div><div><span>Cost of ${sh} shares</span><b>${cost?usd(cost,2):'n/a'}</b></div><div><span>Share of the $10,000 starting portfolio</span><b>${cost?(cost/100).toFixed(1)+'%':'n/a'}</b></div><div><span>Sample range (low to high)</span><b>${usd(Math.min(...c.h),2)} to ${usd(Math.max(...c.h),2)}</b></div><div><span>Typical daily swing</span><b>${(sd*100).toFixed(2)}%</b></div></div>${root.Charts.line(c.h,{label:c.k+' sample prices'})}${cost&&cost>10000?'<p class="down">This position is larger than the whole starting portfolio. You could not buy it.</p>':''}`;
      const f=k=>el.querySelector(`[data-k="${k}"]`).value.trim();
      el.querySelector('.thesis').innerHTML = f('why')&&f('risk')&&f('chg') ? `<b>Your thesis:</b> I would own this because ${esc(f('why'))}, the main risk is ${esc(f('risk'))}, and I would reconsider if ${esc(f('chg'))}.` : '<span class="mut">Fill in all three boxes to build your one-sentence thesis.</span>';
    }}
};

function block(b) {
  if (b.p) return `<p>${fmt(b.p)}</p>`;
  if (b.list) return `<ul>${b.list.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>`;
  if (b.callout) return `<div class="callout"><b>${esc(b.title||'Key idea')}</b><p>${fmt(b.callout)}</p></div>`;
  if (b.table) return `<div class="scroll"><table><tr>${b.table.head.map(h=>`<th>${fmt(h)}</th>`).join('')}</tr>${b.table.rows.map(r=>`<tr>${r.map(c=>`<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if (b.calc) { const c=b.calc; return `<div class="calc"><h4>${esc(c.title)}</h4><p class="mut">Given</p><ul>${c.given.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul><p class="mut">Steps</p><ol>${c.steps.map(x=>`<li>${fmt(x)}</li>`).join('')}</ol><p class="result">${fmt(c.result)}</p></div>`; }
  if (b.think) return `<details class="think"><summary>Think about it: ${fmt(b.think.prompt)}</summary><p>${fmt(b.think.reveal)}</p></details>`;
  if (b.check) { const c=b.check;
    return `<div class="inline kcheck" data-check data-tries="0" data-why="${esc(c.why)}"><p><span class="tag">KNOWLEDGE CHECK</span> <span class="mut">Two tries. Not graded.</span></p><p>${fmt(c.q)}</p><div class="opts">${shuffle(c.o.map((t,i)=>[t,i===0,i===0?'':(c.wrong&&c.wrong[i-1])||''])).map(([t,ok,r])=>`<button type="button" class="btn alt sm" data-lv="check" data-ok="${ok?1:0}" data-reason="${esc(r)}">${fmt(t)}</button>`).join('')}</div><p class="fb" hidden></p></div>`; }
  if (b.classify) { const c=b.classify; return `<div class="inline kcheck"><p><span class="tag">KNOWLEDGE CHECK</span> <span class="mut">Two tries per item. Not graded.</span></p><p><b>${esc(c.prompt)}</b></p>${c.items.map(([t,ans,why])=>`<div class="item" data-ans="${ans}" data-tries="0"><p>${fmt(t)}</p><div class="opts">${c.labels.map((l,i)=>`<button type="button" class="btn alt sm" data-lv="cls" data-i="${i}">${esc(l)}</button>`).join('')}</div><p class="fb" hidden data-why="${esc(why)}" data-label="${esc(c.labels[ans])}"></p></div>`).join('')}</div>`; }
  if (b.tool) return `<div class="tool" data-tool="${b.tool}">${TOOLS[b.tool].html()}</div>`;
  return '';
}
function render(l) {
  return `<div class="card"><h3>What you will learn</h3><ul>${l.objectives.map(o=>`<li>${fmt(o)}</li>`).join('')}</ul></div><p class="lead">${fmt(l.intro)}</p>`
    + l.sections.map(s=>`<section class="lsec"><h2>${esc(s.h)}</h2>${s.blocks.map(block).join('')}</section>`).join('')
    + `<section class="lsec"><h2>Recap</h2><ul>${l.recap.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></section>`
    + `<section class="lsec"><h2>Key terms</h2><dl>${l.terms.map(([t,d])=>`<dt>${esc(t)}</dt><dd>${fmt(d)}</dd>`).join('')}</dl></section>`
    + `<section class="lsec"><h2>Sources and further reading</h2><ul>${l.sources.map(([o,t,u])=>`<li>${esc(o)}: <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join('')}</ul><p class="mut">All company names and prices in examples are fictional or DEMO. This is education, not personal investment advice.</p></section>`;
}
function init(container, view) {
  V = view;
  container.querySelectorAll('[data-tool]').forEach(el => TOOLS[el.dataset.tool].run(el));
}
if (typeof document !== 'undefined') {
  document.addEventListener('input', e => { const el=e.target.closest('[data-tool]'); if (el && V) TOOLS[el.dataset.tool].run(el); });
  document.addEventListener('click', e => {
    const b=e.target.closest('[data-lv]'); if (!b || b.disabled) return;
    const isCheck = b.dataset.lv==='check', box = isCheck ? b.closest('[data-check]') : b.closest('.item');
    if (!box || box.dataset.done) return;
    const fb = isCheck ? box.querySelector('.fb') : box.querySelector('.fb');
    const ok = isCheck ? b.dataset.ok==='1' : b.dataset.i===box.dataset.ans;
    const step = checkStep(+box.dataset.tries, ok); box.dataset.tries = step.tries;
    const why = isCheck ? box.dataset.why : fb.dataset.why, label = fb.dataset.label;
    fb.hidden=false;
    if (step.outcome==='correct') { fb.className='fb up'; fb.textContent = 'Correct. ' + why; b.classList.add('right'); }
    else if (step.outcome==='retry') { fb.className='fb down'; b.disabled=true; b.classList.add('wrong');
      const reason = isCheck ? b.dataset.reason : `This one is not ${b.textContent}.`;
      fb.textContent = `Not quite. ${reason} ${why} You have one more try.`; }
    else { fb.className='fb down'; b.disabled=true; b.classList.add('wrong');
      const right = isCheck ? [...box.querySelectorAll('[data-ok="1"]')][0] : [...box.querySelectorAll('[data-i]')][+box.dataset.ans];
      if (right) right.classList.add('right');
      fb.textContent = `Not this time. The correct answer is: ${isCheck ? right.textContent : label}. ${why}`; }
    if (step.done) { box.dataset.done='1'; box.querySelectorAll('button').forEach(x=>x.disabled=true); }
  });
}
root.LessonView = {render, init, setView: v => { V = v; }, checkStep, MAX_CHECK_TRIES};
})(this);
