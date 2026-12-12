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
    return `<div class="inline kcheck" data-check data-tries="0" data-why="${esc(c.why)}"><p><span class="tag">QUICK CHECK</span> <span class="mut">Two tries. Not graded.</span></p><p>${fmt(c.q)}</p><div class="opts">${shuffle(c.o.map((t,i)=>[t,i===0,i===0?'':(c.wrong&&c.wrong[i-1])||''])).map(([t,ok,r])=>`<button type="button" class="btn alt sm" data-lv="check" data-ok="${ok?1:0}" data-reason="${esc(r)}">${fmt(t)}</button>`).join('')}</div><p class="fb" hidden></p></div>`; }
  if (b.classify) { const c=b.classify; return `<div class="inline kcheck"><p><span class="tag">QUICK CHECK</span> <span class="mut">Two tries per item. Not graded.</span></p><p><b>${esc(c.prompt)}</b></p>${c.items.map(([t,ans,why])=>`<div class="item" data-ans="${ans}" data-tries="0"><p>${fmt(t)}</p><div class="opts">${c.labels.map((l,i)=>`<button type="button" class="btn alt sm" data-lv="cls" data-i="${i}">${esc(l)}</button>`).join('')}</div><p class="fb" hidden data-why="${esc(why)}" data-label="${esc(c.labels[ans])}"></p></div>`).join('')}</div>`; }
  if (b.tool) return `<div class="tool" data-tool="${b.tool}">${TOOLS[b.tool].html()}</div>`;
  return '';
}
/* ---------- Practice activities generated from the lesson's own content ---------- */
/* Match terms to definitions: built from the lesson's key terms (every lesson has at least three). */
function matchAct(l) {
  const t = shuffle(l.terms.map((x,k)=>[...x,k])).slice(0,4);
  return `<div class="act" data-act="match" data-req data-left="${t.length}"><h3 class="act-h"><span class="tag">PRACTICE</span> Match each term to its meaning</h3><p class="mut">Tap a term, then its meaning.</p>
    <div class="match"><div class="mcol">${t.map(([term,,k])=>`<button type="button" class="btn alt sm mt" data-lv="mterm" data-k="${k}">${esc(term)}</button>`).join('')}</div>
    <div class="mcol">${shuffle(t).map(([term,def,k])=>`<button type="button" class="btn alt sm md" data-lv="mdef" data-k="${k}" data-term="${esc(term)}">${fmt(def)}</button>`).join('')}</div></div><p class="fb" hidden aria-live="polite"></p></div>`;
}
/* A worked example whose steps depend on each other: each step uses the result of the one before. */
const lastNum = t => { const m = String(t).split('=').pop().match(/\d[\d,]*(?:\.\d+)?/); return m ? m[0].replace(/,/g,'') : null; };
const nums = t => (String(t).match(/\d[\d,]*(?:\.\d+)?/g)||[]).map(x=>x.replace(/,/g,''));
const chained = c => c.steps.length>=3 && c.steps.every(x=>x.includes('=')) && c.steps.slice(1).every((x,k)=>{ const prev=lastNum(c.steps[k]); return prev && nums(x.split('=')[0]).includes(prev); });
function orderAct(c) {
  return `<div class="act" data-act="order" data-req data-next="0" data-n="${c.steps.length}"><h3 class="act-h"><span class="tag">PRACTICE</span> Put the steps in order</h3><p class="mut">${esc(c.title)}. ${c.given.map(x=>fmt(x)).join(' ')} Tap the steps in order.</p>
    <ol class="ord-done"></ol><div class="opts ord">${shuffle(c.steps.map((x,k)=>[x,k])).map(([x,k])=>`<button type="button" class="btn alt sm" data-lv="ord" data-k="${k}">${fmt(x)}</button>`).join('')}</div><p class="fb" hidden aria-live="polite"></p></div>`;
}
/* Work it out: the last calculation of a worked example, with its answer left blank. */
const WORK = /^(.*[−+×÷*\/^]\s*[^=]*=\s*)([−-])?(\$)?(\d[\d,]*(?:\.\d+)?)(\s*%)?(.*)$/;
function workable(c) {
  for (let k=c.steps.length-1; k>=0; k--) { const m = c.steps[k].match(WORK); if (m && !m[6].includes('=')) return {c, k, m}; }
  return null;
}
function workAct({c, k, m}) {
  const ans = m[4].replace(/,/g,''), dp = (ans.split('.')[1]||'').length;
  return `<div class="act" data-act="work" data-req data-tries="0" data-ans="${ans}" data-dp="${dp}" data-pct="${m[5]?1:0}" data-step="${esc(c.steps[k])}"><h3 class="act-h"><span class="tag">PRACTICE</span> Work it out</h3><p class="mut">${esc(c.title)}</p><ul>${c.given.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>${k?`<ol>${c.steps.slice(0,k).map(x=>`<li>${fmt(x)}</li>`).join('')}</ol>`:''}
    <div class="work"><span>${fmt(m[1])}${m[2]?'−':''}${m[3]||''}</span><input type="text" inputmode="decimal" autocomplete="off" aria-label="Your answer" data-k="work"><span>${m[5]?'%':''}${fmt(m[6].replace(/[.]$/,''))}</span><button type="button" class="btn sm" data-lv="work">Check</button></div><p class="fb" hidden aria-live="polite"></p></div>`;
}
function practice(l) {
  const calcs = l.sections.flatMap(s=>s.blocks.filter(b=>b.calc).map(b=>b.calc));
  const ord = calcs.find(chained), work = ord ? null : calcs.map(workable).find(Boolean);
  return (ord ? orderAct(ord) : work ? workAct(work) : '') + matchAct(l);
}

/* ---------- The lesson as a sequence of screens ----------
   Overview, one screen per section, practice, recap, then the knowledge check (the server's quiz).
   core.js lessonSteps() counts the same screens; the server keeps the furthest one reached. */
function stepTitles(l) { return ['Overview', ...l.sections.map(s=>s.h), 'Practice', 'Recap and key terms', 'Knowledge check']; }
function render(l, o={}) {
  const titles = stepTitles(l), n = titles.length, last = n-1, rule = o.quizRule || {size:5, pass:4};
  const max = o.done ? last : Math.min(last, Math.max(0, (o.step||[0,0])[1])), at = Math.min(max, Math.max(0, (o.step||[0,0])[0]));
  const screens = [
    `<div class="card"><h3>What you will learn</h3><ul>${l.objectives.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div><p class="lead">${fmt(l.intro)}</p><p class="mut">${n-1} short screens, then a quick check. Your place is saved.</p>`,
    ...l.sections.map(s=>s.blocks.map(block).join('')),
    `<p>Quick practice. It isn’t graded: finish it to unlock the check.</p>${practice(l)}`,
    `<div class="card"><h3>Recap</h3><ul>${l.recap.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div><h3>Key terms</h3><dl class="terms">${l.terms.map(([t,d])=>`<div><dt>${esc(t)}</dt><dd>${fmt(d)}</dd></div>`).join('')}</dl>
     <h3>Sources and further reading</h3><ul>${l.sources.map(([org,t,u,d])=>`<li>${esc(org)}: <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>${d?` <span class="mut">(last checked ${esc(new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}))})</span>`:''}</li>`).join('')}</ul><p class="mut">All company names and prices in examples are fictional or DEMO. This is education, not personal investment advice.</p>`,
    `<div class="card kc-intro"><p class="eyebrow"><span class="tag">KNOWLEDGE CHECK</span> Final step</p><h3>Show what you learned</h3>
      <ul class="kc-rules"><li><b>${rule.size} questions</b> on this lesson’s key ideas.</li><li>Answer every question. Pass with <b>${rule.pass} of ${rule.size}</b>.</li><li>One try each. You’ll see why right after you answer.</li></ul>
      ${o.quizOpen ? `<p class="kc-resume">You’ve answered <b>${o.quizOpen} of ${rule.size}</b>. Pick up where you left off.</p>` : ''}
      ${o.best ? `<p class="mut">Your best score so far: ${o.best.best}/${o.best.of||8}.${o.done?' You’ve passed, so a retake is just for practice.':''}</p>` : ''}
      <button class="btn" data-a="quiz">${o.quizOpen ? 'Resume the knowledge check' : o.done ? 'Retake the knowledge check' : 'Start the knowledge check'}</button></div>`
  ];
  return `<div class="lstepper" data-at="${at}" data-max="${max}" data-n="${n}">
    <div class="ltopics" role="navigation" aria-label="Lesson topics"><ol>${titles.map((t,k)=>`<li><button type="button" data-lv="goto" data-s="${k}" ${k===last?'class="kc"':''}><span class="lt-n" aria-hidden="true">${k+1}</span><span class="lt-t">${esc(t)}</span></button></li>`).join('')}</ol></div>
    <div class="lbody"><div class="lhead"><p class="lcount" aria-live="polite"></p><div class="lprog" aria-hidden="true">${titles.map(()=>'<i></i>').join('')}</div></div>
    ${screens.map((h,k)=>`<section class="lstep${k===last?' kc-step':''}" data-s="${k}" ${k===at?'':'hidden'}><h2 tabindex="-1">${esc(titles[k])}</h2>${h}</section>`).join('')}
    <div class="lnav"><button type="button" class="btn alt" data-lv="prev">Back</button><p class="lgate" hidden></p><button type="button" class="btn" data-lv="next">Next</button></div></div></div>`;
}
let onStep = null;
/* Required activities on a screen that are not finished yet. Only the furthest screen reached is gated. */
const pending = sec => [...sec.querySelectorAll('[data-req]')].filter(x=>!x.dataset.done);
function show(st, at, moved) {
  const n = +st.dataset.n, max = +st.dataset.max, last = n-1, secs = st.querySelectorAll('.lstep');
  st.dataset.at = at;
  secs.forEach(sec => { const on = +sec.dataset.s===at; sec.hidden = !on; sec.classList.toggle('lstep-in', on && !!moved); });
  const title = secs[at].querySelector('h2').textContent;
  st.querySelector('.lcount').innerHTML = `Section <b>${at+1}</b> of ${n} · ${at===last ? '<b>Knowledge check</b>, the final step' : esc(title)}`;
  st.querySelectorAll('.lprog i').forEach((b,k) => { b.className = k===at ? 'cur' : k<=max ? 'on' : ''; });
  st.querySelectorAll('.ltopics button').forEach((b,k) => {
    b.classList.toggle('cur', k===at); b.classList.toggle('seen', k<=max && k!==at); b.disabled = k>max;
    k===at ? b.setAttribute('aria-current','step') : b.removeAttribute('aria-current');
    b.setAttribute('aria-label', `${k===last?'Knowledge check':'Section '+(k+1)}: ${b.querySelector('.lt-t').textContent}${k>max?' (locked)':k===at?' (current)':''}`);
  });
  /* Keep the current topic in view in the scrolling row of topic chips (phones and tablets). */
  const ol = st.querySelector('.ltopics ol'), cb = ol.children[at];
  if (ol.scrollWidth > ol.clientWidth && cb) ol.scrollLeft = cb.offsetLeft - ol.offsetLeft - (ol.clientWidth - cb.offsetWidth)/2;
  const prev = st.querySelector('[data-lv="prev"]'), next = st.querySelector('[data-lv="next"]');
  prev.hidden = at===0; next.hidden = at===last;
  if (at<last) next.textContent = at===last-1 ? 'Next: knowledge check' : 'Next';
  gate(st);
  if (moved) {
    const top = st.getBoundingClientRect().top + scrollY - 76;
    if (scrollY > top) scrollTo(0, Math.max(0, top));
    secs[at].querySelector('h2').focus({preventScroll:true});
  }
}
function gate(st, loud) {
  const at = +st.dataset.at, max = +st.dataset.max, sec = st.querySelector(`.lstep[data-s="${at}"]`), g = st.querySelector('.lgate');
  const left = at===max ? pending(sec) : [];
  st.querySelector('[data-lv="next"]').setAttribute('aria-disabled', left.length ? 'true' : 'false');
  g.hidden = !left.length || !loud && !g.dataset.shown;
  if (left.length) g.textContent = `Finish ${left.length===1?'the activity':`the ${left.length} activities`} above to continue.`;
  if (loud && left.length) { g.dataset.shown = '1'; left[0].scrollIntoView({block:'center', behavior:'smooth'}); left[0].classList.remove('nudge'); void left[0].offsetWidth; left[0].classList.add('nudge'); }
  if (!left.length) delete g.dataset.shown;
  return !left.length;
}
function go(st, at) {
  const max = +st.dataset.max, n = +st.dataset.n;
  if (at<0 || at>=n || at>max+1) return;
  if (at===max+1) { if (!gate(st, true)) return; st.dataset.max = at; }
  show(st, at, true);
  if (onStep) onStep(at);
}
/* Finished activities are saved with the account (opts.acts, opts.onAct) and in this browser, so another tab, a later
   visit or a refresh does not ask for them again. */
let actKey = null, onAct = null;
const actStore = () => { try { return JSON.parse(localStorage.getItem(actKey)) || {}; } catch { return {}; } };
const actId = box => { const sec = box.closest('.lstep'); return sec ? [sec.dataset.s, [...sec.querySelectorAll('[data-req]')].indexOf(box)].join(':') : null; };
function done(box) {
  box.dataset.done = '1'; const st = box.closest('.lstepper'); if (st) gate(st);
  const id = actId(box); if (actKey && id) { const d = actStore(); d[id] = 1; try { localStorage.setItem(actKey, JSON.stringify(d)); } catch {} }
  if (id && onAct) onAct(id);
}
/* Shows a remembered activity as finished, with its answer. */
function restore(box) {
  box.dataset.done = '1'; box.querySelectorAll('button').forEach(b => b.disabled = true);
  const fb = box.querySelector('.fb'), note = 'Done earlier. ';
  if (box.matches('[data-check]')) { box.querySelector('[data-ok="1"]')?.classList.add('right'); fb.hidden = false; fb.className = 'fb up'; fb.textContent = note + box.dataset.why; }
  else if (box.matches('.item')) { box.querySelector(`[data-i="${box.dataset.ans}"]`)?.classList.add('right'); fb.hidden = false; fb.className = 'fb up'; fb.textContent = `${note}${fb.dataset.label}. ${fb.dataset.why}`; }
  else if (box.dataset.act==='match') { box.querySelectorAll('.mt,.md').forEach(b => b.classList.add('right')); fb.hidden = false; fb.className = 'fb up'; fb.textContent = note + 'All matched.'; }
  else if (box.dataset.act==='order') { const ol = box.querySelector('.ord-done'); [...box.querySelectorAll('[data-lv="ord"]')].sort((a,b)=>a.dataset.k-b.dataset.k).forEach(b => { ol.insertAdjacentHTML('beforeend', `<li>${b.innerHTML}</li>`); b.remove(); }); fb.hidden = false; fb.className = 'fb up'; fb.textContent = note + 'Each step uses the result of the one before it.'; }
  else if (box.dataset.act==='work') { const inp = box.querySelector('input'); inp.value = box.dataset.ans; inp.disabled = true; inp.classList.add('right'); fb.hidden = false; fb.className = 'fb up'; fb.innerHTML = note + fmt(box.dataset.step); }
}

function init(container, view, opts={}) {
  V = view; onStep = opts.onStep || null;
  container.querySelectorAll('[data-tool]').forEach(el => TOOLS[el.dataset.tool].run(el));
  /* Quick checks and sort-it items count as activities on their screen. */
  container.querySelectorAll('.lstep [data-check], .lstep .item[data-ans]').forEach(x => x.setAttribute('data-req',''));
  actKey = opts.key!==undefined && opts.key!==null ? 'tq-acts-' + opts.key : null; onAct = opts.onAct || null;
  const saved = new Set(opts.acts || []);
  if (actKey || saved.size) { const d = actKey ? actStore() : {}; container.querySelectorAll('.lstep [data-req]').forEach(box => { const id = actId(box); if (d[id] || saved.has(id)) restore(box); }); }
  const st = container.querySelector('.lstepper'); if (st) show(st, +st.dataset.at, false);
}
const near = (a, b, dp) => Math.abs(a-b) <= Math.max(Math.abs(b)*0.005, 0.5*10**-dp, 1e-9);
function activity(b) {
  const box = b.closest('[data-act]'); if (!box || box.dataset.done) return;
  const fb = box.querySelector(':scope > .fb'); fb.hidden = false;
  const kind = box.dataset.act;
  if (kind==='match') {
    if (b.dataset.lv==='mterm') { box.querySelectorAll('.mt').forEach(x=>x.classList.toggle('sel', x===b)); box.dataset.sel = b.dataset.k; fb.className='fb'; fb.textContent = `Now tap the meaning of “${b.textContent}”.`; return; }
    if (box.dataset.sel===undefined) { fb.className='fb'; fb.textContent='Tap a term on the left first.'; return; }
    const term = box.querySelector(`.mt[data-k="${box.dataset.sel}"]`);
    if (b.dataset.k===box.dataset.sel) {
      [term, b].forEach(x=>{ x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; });
      delete box.dataset.sel; box.dataset.left = +box.dataset.left - 1;
      fb.className='fb up'; fb.innerHTML = `Correct. <b>${esc(term.textContent)}</b>: ${b.innerHTML}`;
      if (+box.dataset.left===0) { fb.innerHTML += ' <b>All matched.</b>'; done(box); }
    } else {
      b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'), 700);
      fb.className='fb down'; fb.innerHTML = `Not quite: that one means <b>${esc(b.dataset.term)}</b>. Try another for “${esc(term.textContent)}”.`;
    }
    return;
  }
  if (kind==='order') {
    const want = +box.dataset.next;
    if (+b.dataset.k===want) {
      box.querySelector('.ord-done').insertAdjacentHTML('beforeend', `<li>${b.innerHTML}</li>`); b.remove(); box.dataset.next = want+1;
      fb.className='fb up'; fb.textContent = want+1===+box.dataset.n ? 'Correct order. Each step uses the one before.' : 'Correct. What comes next?';
      if (want+1===+box.dataset.n) done(box);
    } else { b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'), 700); fb.className='fb down';
      fb.textContent = want===0 ? 'Not first. Start with the step that uses only the numbers given.' : 'Not yet. That step needs a number you haven’t found yet.'; }
    return;
  }
  if (kind==='work') {
    const inp = box.querySelector('input'), raw = inp.value.replace(/[$,%\s]/g,'').replace('−','-'), v = parseFloat(raw), ans = +box.dataset.ans, dp = +box.dataset.dp;
    if (!Number.isFinite(v)) { fb.className='fb'; fb.textContent='Type a number first.'; inp.focus(); return; }
    const ok = near(Math.abs(v), ans, dp) || (box.dataset.pct==='1' && near(Math.abs(v)*100, ans, dp));
    const step = checkStep(+box.dataset.tries, ok); box.dataset.tries = step.tries;
    if (step.outcome==='correct') { fb.className='fb up'; fb.innerHTML = `Correct. ${fmt(box.dataset.step)}`; inp.classList.add('right'); }
    else if (step.outcome==='retry') { fb.className='fb down'; fb.textContent = 'Not quite. Check the numbers and try once more.'; inp.select(); }
    else { fb.className='fb down'; fb.innerHTML = `Not this time. The working is: ${fmt(box.dataset.step)}`; inp.classList.add('wrong'); }
    if (step.done) { inp.disabled = true; b.disabled = true; done(box); }
  }
}
if (typeof document !== 'undefined') {
  document.addEventListener('keydown', e => { if (e.key==='Enter' && e.target.dataset?.k==='work') { e.preventDefault(); e.target.closest('[data-act]')?.querySelector('[data-lv="work"]')?.click(); } });
  document.addEventListener('input', e => { const el=e.target.closest('[data-tool]'); if (el && V) TOOLS[el.dataset.tool].run(el); });
  document.addEventListener('click', e => {
    const b=e.target.closest('[data-lv]'); if (!b || b.disabled) return;
    const lv=b.dataset.lv, st=b.closest('.lstepper');
    if (st && (lv==='next' || lv==='prev' || lv==='goto')) { go(st, lv==='goto' ? +b.dataset.s : +st.dataset.at + (lv==='next'?1:-1)); return; }
    if (['mterm','mdef','ord','work'].includes(lv)) { activity(b); return; }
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
    if (step.done) { box.querySelectorAll('button').forEach(x=>x.disabled=true); done(box); }
  });
}
root.LessonView = {render, init, setView: v => { V = v; }, checkStep, MAX_CHECK_TRIES, stepTitles, practice, chained, workable};
})(this);
