/* UI. Talks to the server, or to the in-browser stand-in (window.TQ_LOCAL) in the clickable model. */
const local = window.TQ_LOCAL;
async function api(name, body={}) {
  body = {...body, tz:new Date().getTimezoneOffset()};
  if (local) return local(name, body);
  try {
    const r = await fetch('/api/'+name, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
    return {status:r.status, ...await r.json()};
  } catch { return {error:'Cannot reach TradeQuest. Check your connection.'}; }
}
let V=null, msg='', msgKind='info', page=null, authMode='signup', drill=null;
/* Public portfolio demo (the server's DEMO_MODE): {demoHours} when on, otherwise null. */
let DEMO=null;
const DEMO_RESET='Your demo sandbox was reset. The free server restarts when it has been idle, and sandboxes last a limited time. Start a new one below.';
/* Markets and portfolio state that lives only in this tab. */
let mq='', lq='', msec='all', order=null, chartRange='1M', chartType='candle', showMA=false, marketFilter='all', perfRange='1M', tradeLimit=20, resetAsk=false;
const RANGES=['1D','1W','1M','3M','6M','1Y','ALL'], PERF_RANGES=['1W','1M','3M','1Y'];
const money = n => '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const date = t => new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const $id = x => document.getElementById(x);
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hashParts = () => { try { return decodeURIComponent(location.hash.slice(1)).split('/'); } catch { return ['']; } };
const route = () => ['home','learn','market','portfolio','profile','plans','feedback',...(window.TQPages?.keys||[])].includes(hashParts()[0]) ? hashParts()[0] : 'home';
const company = k => V.companies.find(c=>c.k===k);
const stockArg = () => { const [h,k]=hashParts(); return h==='market' && k && company(k) ? k : null; };
const signed = n => (n<0?'−':'+')+money(Math.abs(n));
const pct = n => (n<0?'−':'+')+Math.abs(n).toFixed(2)+'%';
const tone = n => n<0?'down':'up';
const plural = (n,w) => `${n.toLocaleString('en-US')} ${w}${n===1?'':'s'}`;
const say = (text, kind='ok') => { msg=text; msgKind=kind; };
const cleared = i => V.done.includes(i) || V.passed.includes(i) || (V.skipped.includes(Math.floor(i/100)) && !V.written.includes(i));
const STAGE_LABEL = {complete:'Complete', inProgress:'In progress', notStarted:'Not started', upcoming:'Not yet available'};
const share = (n, of) => `${of ? Math.round(100*n/of) : 0}%`;
const cstat = (label, n, sub, k) => `<div class="cstat cs-${k}" role="listitem"><span class="cs-n">${num('cs-'+k, n)}</span><span class="cs-l">${label}</span><span class="mut cs-s">${sub}</span></div>`;
const unitTag = (u, ids) => { if (!V.lessonTitles[u]) return '<span class="tag st-upcoming">Not yet available</span>';
  const p=ids.filter(i=>V.done.includes(i)).length; if (p===10) return `<span class="tag st-complete">${V.exams.includes(u)?'Complete · exam passed':'Lessons complete'}</span>`;
  return p || ids.some(i=>skippedL(i) || V.curriculum.started.includes(i)) ? '<span class="tag st-inProgress">In progress</span>' : ''; };
const skippedL = i => (V.lskip||[]).includes(i) && !cleared(i);
/* A success or error note animates (a check draws in, or the note shakes) only the first time it is shown. */
let noteSeen='';
const note = () => { if (!msg) return ''; const key=msgKind+'|'+msg, fresh=key!==noteSeen; noteSeen=key;
  const ref=msgKind==='err' && (msg.match(/Reference ([0-9a-f]{12})/)||[])[1];
  return `<div class="note ${msgKind}${fresh?' fresh':''}" role="${msgKind==='err'?'alert':'status'}">${msgKind==='ok'?'<span class="ok-check" aria-hidden="true"></span>':''}${esc(msg)}${ref&&V?` <a href="#feedback" data-a="report" data-v="${ref}">Report this problem</a>`:''}</div>`; };
const dollars = n => money(n).replace(/\.00$/,'');
const appFooter = () => `<footer class="app-foot"><a href="#feedback">Send feedback</a>${TQPages.links()}</footer>`;
/* Feedback form state: an error reference to include, the screen the learner came from, and whether it was sent. */
let fbRef='', fbScreen='', fbSent=false, lastScreen='home';
/* Beta analytics: tell the server which screens and features were used (once per visit each). Only names on the
   server's list are kept; nothing about the page address or device is sent. */
const tracked=new Set();
const track = ev => { if (!V || local || tracked.has(ev)) return; tracked.add(ev); api('track',{event:ev}).catch(()=>{}); };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* A password field with a Show/Hide button. The button only changes the input's type, so autofill keeps working. */
const pwInput = (id, ac, extra='') => `<span class="pw-wrap"><input id="${id}" type="password" required autocomplete="${ac}" ${extra}><button type="button" class="pw-toggle" data-pw="${id}" aria-pressed="false" aria-label="Show password">Show</button></span>`;
/* Brief emphasis for something that just changed: the star just tapped, the mission just claimed. */
let justWatched=null, justClaimed=null;
/* Numbers that changed since the last screen pop in (scale and fade only, so the value is right at once). */
const numSeen={};
const num = (key, n, text=n.toLocaleString('en-US')) => { const was=numSeen[key]; numSeen[key]=n; return `<span class="num${was!==undefined&&was!==n?' num-pop':''}">${text}</span>`; };
/* Confetti for learning milestones only (a unit exam passed, a new level). Never for trades or gains. */
function confetti() {
  if (calm()) return;
  const layer=document.body.appendChild(Object.assign(document.createElement('div'), {className:'confetti'})); layer.setAttribute('aria-hidden','true');
  const colors=['var(--em)','#4f9fef','#f0c35a','#e57ab0','#7af0bf'];
  for (let k=0;k<70;k++) { const i=document.createElement('i');
    i.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;background:${colors[k%colors.length]};--dx:${(Math.random()*160-80).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;animation-delay:${(Math.random()*.35).toFixed(2)}s;animation-duration:${(1.6+Math.random()*1.1).toFixed(2)}s`;
    layer.append(i); }
  setTimeout(()=>layer.remove(), 3400);
}
const quote = k => V.quotes.find(q=>q.symbol===k) || {symbol:k, error:'No quote'};
const priceText = q => q.error && !q.price ? 'Price unavailable' : money(q.price);
const badge = q => q.status ? `<span class="badge ${esc(q.status.toLowerCase())}">${q.status==='SIM'?'SIMULATED':esc(q.status)}</span>` : '';
const sourceLine = q => q.error && !q.price ? `<span class="down">${esc(q.error)}</span>` :
  q.status==='SIM' ? `${badge(q)} Simulated price${company(q.symbol)?.real?`, not ${esc(company(q.symbol).n)}’s actual share price`:' for a fictional company'}, updated ${new Date(q.asOf).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit'})}. Moves every 5 seconds. Not real market data.` :
  `${badge(q)} ${esc(q.currency)}, ${esc(q.provider)}, ${q.asOf?'updated '+new Date(q.asOf).toLocaleString('en-US'):'fixed sample that never updates'}${q.stale?' <span class="down">(cached: '+esc(q.error)+')</span>':''}`;
/* Company profile: fixed fictional fundamentals, with ratios worked out from today's simulated price.
   Revenue and net income are yearly, in millions; shares are millions outstanding. */
function profileCard(c, q) {
  const f=c.facts; if (!f) return '';
  const p=q.price, has=Number.isFinite(p), eps=f.netIncome/f.shares, big=m=>m>=1000?`$${(m/1000).toFixed(1)} billion`:`$${Math.round(m)} million`;
  const row=(label,value,why)=>`<div class="stat"><span>${label}</span><b>${value}</b><small class="mut">${why}</small></div>`;
  return `<div class="card"><div class="row sp"><h3>Company profile</h3><span class="tag">FICTIONAL FIGURES</span></div>
  <div class="kv prof">${row('Market value',has?big(p*f.shares):'—','Price × shares outstanding')}
  ${row('Yearly revenue',big(f.revenue),'Sales before any costs')}
  ${row('Yearly profit',big(f.netIncome),'Net income, after all costs and taxes')}
  ${row('Earnings per share',money(eps),'Profit ÷ shares')}
  ${row('P/E ratio',has?(p/eps).toFixed(1):'—','Price ÷ earnings per share: dollars paid per $1 of yearly profit')}
  ${row('P/S ratio',has?(p*f.shares/f.revenue).toFixed(1):'—','Market value ÷ revenue')}
  ${row('Dividend yield',f.dividend&&has?(f.dividend/p*100).toFixed(2)+'%':'None','Yearly dividend ÷ price')}
  ${row('Debt to equity',f.debtToEquity.toFixed(1),'Borrowing per $1 of owners’ money')}
  ${row('Employees',f.employees.toLocaleString('en-US'),'People on staff')}
  ${row('Founded',String(f.founded),'Year the fictional company began')}
  ${slot(`co:${c.k}`,'risk','role="presentation"')}</div>
  ${tip('risk-volatility')}${tip('profile-ratios')}<p class="mut">Ratios use today’s simulated price, so they move with it. Compare them with companies in the same sector; no single number says whether a share is cheap.</p></div>`;
}
const changeChip = q => q.change===undefined ? '' : `<span class="chg ${tone(q.change)}">${q.change<0?'▼':'▲'} ${signed(q.change)} (${pct(q.changePct)})</span>`;
/* ---------- Premium (Improvement 5). Essential learning and trading are never behind it. ---------- */
const prem = () => !!V.ent?.premium;
const premTag = '<span class="tag prem">PREMIUM</span>';
const feature = id => (V.features||[]).find(f=>f.id===id) || {name:id};
const BENEFIT = {stats:'See your drawdown, best and worst days, and how your results changed over time.', insights:'See how concentrated your holdings are and how a market fall would hit your portfolio.', exercises:'Practice dividend yield, position sizing and portfolio weight with fresh numbers each time.', charting:'Add a 20-day moving average to spot the trend.'};
const lockedCard = id => `<div class="locked-prem"><p><b>${esc(feature(id).name)}</b></p>${BENEFIT[id]?`<p class="mut">${BENEFIT[id]}</p>`:''}<p class="mut">Part of Premium, ${esc(V.price?.label||'$4.99/month')}. ${V.ent?.previewUsed?'':'Try it free for 7 days, no payment details needed.'}</p><a class="btn alt sm" href="#plans">See Premium</a></div>`;
const pctS = x => (x*100).toFixed(1)+'%';
/* Risk of the simulated portfolio from each company's simulated beta and yearly swing. Cash has no market risk. */
function insights(v) {
  const h=holdings(), t=totalValue(h); if (!h.length || t===null) return '<p class="mut">Buy a practice position to see insights about your portfolio.</p>';
  if (!v.profiles) return '<p class="mut">Insights need a price source with risk profiles.</p>';
  const w=h.map(x=>({...x, w:x.val/t, p:v.profiles[x.k]})), sm=v.marketVol, invested=1-V.cash/t;
  const beta=w.reduce((a,x)=>a+x.w*x.p.beta,0);
  /* Market part moves together; each company's own part is independent: swing² = (beta × market)² + Σ (weight × own swing)². */
  const own=w.reduce((a,x)=>a+(x.w**2)*Math.max(0, x.p.volatility**2-(x.p.beta*sm)**2),0), swing=Math.sqrt((beta*sm)**2+own);
  const big=w.reduce((a,x)=>x.w>a.w?x:a), secs=new Set(w.map(x=>x.sec)).size;
  const note = big.w>0.4 ? `${esc(big.k)} is ${pctS(big.w)} of the portfolio: one company’s news moves your whole result.` : secs<3 && h.length>1 ? `Your holdings are in ${plural(secs,'sector')}. Companies in one sector tend to move together.` : 'No single company is more than 40% of the portfolio.';
  const scen=[-0.1,-0.2,-0.3].map(d=>[d, beta*d*t]);
  return `<div class="kv">${stat('Portfolio beta',beta.toFixed(2))}${stat('Estimated yearly swing','±'+pctS(swing))}${stat('Invested (not cash)',pctS(invested))}${stat('Largest position',`${esc(big.k)} ${pctS(big.w)}`)}${stat('Sectors held',secs)}</div>
  <p>${note}</p><p class="mut">Beta compares a holding’s moves with the whole simulated market: 1.2 means about 20% larger moves. The yearly swing is one standard deviation, so about two years in three land inside it.</p>
  <h3>Scenario: if the whole simulated market fell</h3><div class="scroll"><table><tr><th>Market fall</th><th>Expected change</th><th>Value after</th></tr>${scen.map(([d,c])=>`<tr><td>${pctS(-d)}</td><td class="${tone(c)}">${signed(c)}</td><td>${money(t+c)}</td></tr>`).join('')}</table></div>
  <p class="mut">Expected change = portfolio beta × market fall × total value. Real falls also hit companies differently; this is an estimate for learning, not a forecast.</p>`;
}
/* Statistics from the performance series: return, worst fall from a peak, and the best and worst step. */
function perfStats(v) {
  const p=v.points.filter(x=>x.value!==null); if (p.length<3) return '<p class="mut">Not enough history yet. Statistics appear as your portfolio builds a record.</p>';
  /* Capital added between two points is taken out of that step, so a capital reward never reads as a gain. */
  const ch=p.slice(1).map((x,i)=>(x.value-((x.capital??0)-(p[i].capital??0)))/p[i].value-1);
  let idx=1, peak=1, dd=0; for (const c of ch) { idx*=1+c; peak=Math.max(peak,idx); dd=Math.min(dd,idx/peak-1); }
  const best=Math.max(...ch), worst=Math.min(...ch), up=ch.filter(x=>x>0).length;
  const m=ch.reduce((a,b)=>a+b,0)/ch.length, sd=Math.sqrt(ch.reduce((a,b)=>a+(b-m)**2,0)/Math.max(1,ch.length-1));
  return `<div class="kv">${stat('Return over the range',pct((idx-1)*100),tone(idx-1))}${stat('Largest fall from a peak',pctS(dd),dd<0?'down':'')}${stat('Best step',pct(best*100),tone(best))}${stat('Worst step',pct(worst*100),tone(worst))}${stat('Steps up',`${up} of ${ch.length}`)}${stat('Typical step swing','±'+pctS(sd))}</div>
  <p class="mut">Measured on the ${v.range} performance line (${plural(p.length,'point')}). A step is the change from one point to the next.</p>`;
}
/* Live parts of the market pages (see LIVE). */
function homePortfolio() { const h=holdings(), t=totalValue(h), C=V.capital.roundIn; return `<div class="price">${t===null?'Unavailable':money(t)}</div>${t===null?'':`<div class="${tone(t-C)}">${signed(t-C)} (${pct((t-C)/C*100)}) on ${money(C)} of simulated capital</div>`}<p class="mut">Simulated. Cash ${money(V.cash)}, ${plural(h.length,'holding')}.</p>${capitalNext(true)}`; }
/* Simulated capital rewards: the next milestone (Home, Portfolio) and the full schedule and history (Portfolio). */
function capitalNext(short) { const c=V.capital, n=c.next;
  if (!n) return `<p class="mut sm-note">All simulated capital rewards unlocked: ${money(c.total)}.</p>`;
  return `<div class="cap-next"><div class="row sp"><span>Next: <b>+${money(n.amount)}</b> simulated capital at Level ${n.level}</span><span class="mut">${n.xpNeeded} XP to go</span></div>${bar(n.progress[0], Math.max(1,n.progress[1]))}${short?'':`<p class="mut sm-note">Earn XP by passing lessons, unit exams, drills and missions.</p>`}</div>`; }
function capitalCard() { const c=V.capital;
  return `<div class="card capital"><div class="row sp"><h3>Simulated capital</h3><span class="badge sim">SIMULATED</span></div>
    <p>You have unlocked <b>${money(c.total)}</b> of simulated capital${c.legacy?`, including the ${money(c.legacy)} that accounts started with before capital rewards`:''}. Capital rewards are for learning, not trading results, so they are never counted as gains.</p>
    ${capitalNext(false)}
    <details><summary>All capital rewards</summary><table class="tbl cap-tbl"><thead><tr><th scope="col">Level</th><th scope="col">Adds</th><th scope="col">Capital in total</th><th scope="col">Status</th></tr></thead><tbody>
      <tr><td>Start</td><td>${money(c.start)}</td><td>${money(c.start)}</td><td>${c.legacy?'Replaced by earlier start':'✓ Unlocked'}</td></tr>
      ${c.tiers.map(t=>`<tr${t.reached?' class="got"':''}><td>Level ${t.level}</td><td>+${money(t.amount)}</td><td>${money(t.total)}</td><td>${t.grant?(t.grant.covered?'Covered by earlier start':'✓ Unlocked'):t.reached?'Unlocking…':'Locked'}</td></tr>`).join('')}</tbody></table></details>
    ${c.history.some(g=>g.amount)?`<details><summary>Capital reward history</summary><ul class="cap-hist">${c.history.filter(g=>g.amount).map(g=>`<li>+${money(g.amount)} at Level ${g.level} <span class="mut">${new Date(g.t).toLocaleDateString()}${g.round!==V.round?' (an earlier round)':''}</span></li>`).join('')}</ul></details>`:''}</div>`; }
function portfolioStats() { const h=holdings(), t=totalValue(h), C=V.capital.roundIn, g=t===null?null:t-C, open=h.reduce((a,x)=>a+(x.gain||0),0);
  return `${stat('Total value',t===null?'Unavailable':money(t))}${stat('Gain or loss on capital',g===null?'—':`${signed(g)} (${pct(g/C*100)})`,g===null?'':tone(g))}${stat('Unrealized gain or loss',signed(open),open?tone(open):'')}${stat('Virtual cash',money(V.cash))}`; }
function holdingsList() { const h=holdings(); return `${h.length?`<div class="hlist"><div class="hrow head" aria-hidden="true"><span>Stock</span><span>Shares</span><span>Average cost</span><span>Price</span><span>Value</span><span>Gain or loss</span></div>${h.map(x=>`<a class="hrow" href="#market/${esc(x.k)}"><span class="c-name"><b>${esc(x.k)}</b><small>${esc(company(x.k).n)}</small></span><span><small>Shares</small>${x.n.toLocaleString('en-US')}</span><span><small>Average cost</small>${x.avg===null?'—':money(x.avg)}</span><span><small>Price</small>${priceText(x.q)}</span><span><small>Value</small>${x.val===null?'—':money(x.val)}</span><span class="${x.gain===null?'':tone(x.gain)}"><small>Gain or loss</small>${x.gain===null?'—':`${signed(x.gain)} (${pct(x.gain/x.cost*100)})`}</span></a>`).join('')}</div>`:`<p class="mut">No holdings yet. <a class="up" href="#market">Browse the market</a> to make a practice trade.</p>`}`; }
function positionCard(k) { const h=holdings().find(x=>x.k===k); return `${h?`<div class="kv">${stat('Shares',h.n.toLocaleString('en-US'))}${stat('Average cost',h.avg===null?'—':money(h.avg))}${stat('Market value',h.val===null?'—':money(h.val))}${stat('Gain or loss',h.gain===null?'—':`${signed(h.gain)} (${pct(h.gain/h.cost*100)})`,h.gain===null?'':tone(h.gain))}</div>`:`<p class="mut">You do not own ${esc(k)} in this portfolio.</p>`}`; }
/* Live regions: parts of a page that follow simulated prices. Each is redrawn in place on every price tick, so the
   page never flickers or loses its place; a price that changed flashes once, green up or red down. */
const LIVE = {
  px: k => priceText(quote(k)), chg: k => changeChip(quote(k)), src: k => sourceLine(quote(k)),
  mover: () => simMover(), pstats: () => portfolioStats(), hlist: () => holdingsList(), homepf: () => homePortfolio(), pos: k => positionCard(k)
};
const live = (key, tag='span', cls='') => { const [f,k]=key.split(':'); return `<${tag} class="${cls}" data-live="${esc(key)}">${LIVE[f](k)}</${tag}>`; };
function livePatch(old) {
  document.querySelectorAll('[data-live]').forEach(el => {
    const [f,k]=el.dataset.live.split(':'), html=LIVE[f](k); if (el.innerHTML===html) return;
    el.innerHTML=html;
    if (f==='px' && old?.get(k)?.price && quote(k).price) { const d=quote(k).price-old.get(k).price; if (d) { el.classList.remove('tick-up','tick-down'); void el.offsetWidth; el.classList.add(d>0?'tick-up':'tick-down'); } }
  });
}
/* Markets list: search by name or ticker, sector or theme filter, watchlist. Redrawn alone while typing so focus stays. */
const marketList = () => { const q=mq.trim().toLowerCase();
  return V.companies.filter(c => (marketFilter==='all' || V.watch.includes(c.k))
    && (msec==='all' || (msec==='practice' ? c.fictional : msec==='AI' ? (c.themes||[]).includes('AI') : c.sec===msec && c.real))
    && (!q || c.k.toLowerCase().includes(q) || c.n.toLowerCase().includes(q) || (c.legal||'').toLowerCase().includes(q))); };
/* Lesson search on Learn: matches lesson and unit titles. Results keep the normal order rules, so a locked lesson
   shows as locked and cannot be opened from here. */
function lessonResults() {
  const q=lq.trim().toLowerCase(); if (q.length<2) return '';
  const hits=[]; Object.entries(V.lessonTitles).forEach(([uk,ts])=>{ const u=+uk; if (!ts) return; ts.forEach((t,l)=>{ if (t.toLowerCase().includes(q) || V.units[u].toLowerCase().includes(q)) hits.push([u*10+l,t,u]); }); });
  if (!hits.length) return `<p class="mut" role="status">No lesson title matches “${esc(lq)}”.</p>`;
  const st=i=>V.done.includes(i)?['Passed','done']:skippedL(i)?['Skipped','skip']:i===V.frontier?['Next','next']:cleared(i)?['Done','done']:['Locked','lock'];
  return `<p class="mut sm-note" role="status">${plural(hits.length,'lesson')} found${hits.length>25?', showing the first 25':''}</p><ul class="lres">${hits.slice(0,25).map(([i,t,u])=>{ const [label,k]=st(i), open=k!=='lock';
    return `<li><button class="lr ${k}" data-a="open" data-v="${i}" ${open?'':'disabled'}><span><b>${esc(t)}</b><span class="mut">Unit ${u+1}: ${esc(V.units[u])} · lesson ${i%10+1}</span></span><span class="tag">${label.toUpperCase()}</span></button></li>`; }).join('')}</ul>`;
}
function marketRows() { const list=marketList(), all=V.companies.length;
  if (marketFilter==='watch' && !V.watch.length) return '<div class="card empty"><p>Your watchlist is empty. Tap ☆ Watch on any company to follow it here and on Home.</p><button class="btn alt sm" data-a="marketFilter" data-v="all">Show all companies</button></div>';
  const groups=[]; for (const c of list) { const g=c.fictional?'Fictional practice companies':c.sec; let G=groups.find(x=>x[0]===g); if (!G) groups.push(G=[g,[]]); G[1].push(c); }
  groups.sort((a,b)=>(a[0].startsWith('Fictional')?1:0)-(b[0].startsWith('Fictional')?1:0));
  return `<p class="mut mkt-count" role="status">Showing ${list.length} of ${all} companies</p>${list.length?groups.map(([g,cs])=>`<h3 class="mkt-g">${esc(g)} <span class="mut">${cs.length}</span></h3><div class="mlist" role="list">${cs.map(c=>`<div class="mrow" role="listitem"><a class="mr-main" href="#market/${esc(c.k)}"><b class="mr-k">${esc(c.k)}</b><span class="mr-n">${esc(c.n)}</span><span class="mut mr-s">${c.fictional?'Fictional':esc(c.sec)}${(c.themes||[]).includes('AI')?' · AI':''}${V.hold[c.k]?` · You own ${V.hold[c.k]}`:''}</span></a><span class="mr-px">${live('px:'+c.k,'b','pmd')}${live('chg:'+c.k)}</span>${watchBtn(c.k, true)}</div>`).join('')}</div>`).join(''):`<div class="card empty"><p>No company matches “${esc(mq)}”${msec!=='all'?' in this filter':''}.</p><button class="btn alt sm" data-a="marketClear">Clear search and filter</button></div>`}`; }
const watchBtn = (k, compact) => { const on=V.watch.includes(k); return `<button class="btn alt sm${compact?' star':''}${justWatched===k?' just':''}" data-a="watch" data-v="${esc(k)}" aria-pressed="${on}" aria-label="${on?'Stop watching':'Watch'} ${esc(k)}"${compact?` title="${on?'Watching':'Add to watchlist'}"`:''}>${compact?(on?'★':'☆'):on?'★ Watching':'☆ Watch'}</button>`; };
/* Positions with cost basis (average-cost method) and gains. */
const holdings = () => V.companies.filter(c=>V.hold[c.k]).map(c=>{ const q=quote(c.k), n=V.hold[c.k], cost=(V.basis||{})[c.k] ?? null, val=q.price?n*q.price:null;
  return {...c, q, n, val, cost, avg:cost===null?null:cost/n, gain:val===null||cost===null?null:val-cost, day:q.change===undefined?null:n*q.change}; });
const totalValue = h => h.some(x=>x.val===null) ? null : V.cash+h.reduce((a,x)=>a+x.val,0);
const bar = (n,of,from) => `<div class="bar${from===undefined?'':' live'}"><i style="width:${Math.min(100,n/of*100)}%${from===undefined?'':`;--from:${Math.min(100,from/of*100)}%`}"></i></div>`;
const nextLesson = () => { const f=V.frontier, lt=V.lessonTitles[Math.floor(f/10)]; return f<800 ? (lt ? `${V.units[Math.floor(f/10)]}: ${lt[f%10]}` : `${V.units[Math.floor(f/10)]}, lesson ${f%10+1}`) : null; };
const radios = (name, opts, sel) => opts.map(o=>`<label class="q"><input type="radio" name="${name}" value="${o.replace(/"/g,'&quot;')}"${o===sel?' checked':''}>${o}</label>`).join('');
/* One marker per knowledge-check question: correct, not correct, current, or not answered yet. */
function checkTrack(p) {
  const g=p.r.given||{}, qs=p.r.questions, j=p.idx||0, n=qs.length, answered=qs.filter(q=>g[q.id]).length, right=qs.filter(q=>g[q.id]?.ok).length, rule=p.r.rule;
  const dot=(q,k)=>{ const x=g[q.id], cls=x?(x.ok?'right':'wrong'):k===j?'cur':'todo';
    return `<li class="${cls}" aria-label="Question ${k+1}: ${x?(x.ok?'correct':'not correct'):k===j?'current, not answered yet':'not answered yet'}">${x?(x.ok?'✓':'✗'):k+1}</li>`; };
  return `<div class="card kc-track"><div class="row sp"><b>Question ${j+1} of ${n}</b><span class="mut" aria-live="polite"><b class="fg">${answered}</b> answered · <b class="fg">${n-answered}</b> remaining · ${right} correct so far</span></div>
    <ol class="qdots" aria-label="Questions">${qs.map(dot).join('')}</ol><p class="mut">Answer all ${n} to finish. Pass with ${rule.pass} of ${n}. The next lesson opens when you pass.</p></div>`;
}
const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
const back = '<button class="btn alt" data-a="back">Back to lessons</button>';
const LEVEL = {F:'Foundational', A:'Applied', N:'Analytical'};

/* Data loaded after a page renders (charts, trade history). A slot shows the last copy at once, so a refresh never jumps. */
const store = {};
const slot = (key, kind, extra='') => `<div class="slot ${kind}" data-slot="${esc(key)}" data-kind="${kind}" ${extra}>${slotHTML(kind, key, store[key]?.value)}</div>`;
const ttlOf = key => (key.startsWith('c:') || key.startsWith('pc:')) && !key.endsWith(':1D') || key.startsWith('co:') || key.startsWith('pr:') ? 300000 : 30000;
/* Days of trades and news a chart range covers (ALL: every trade in this round). News markers are kept to the shorter ranges. */
const SPAN = {'1D':1, '1W':7, '1M':31, '3M':92, '6M':183, '1Y':366, 'ALL':null};
const forget = prefix => Object.keys(store).forEach(k => { if (k.startsWith(prefix)) store[k].at=0; });
function request(key) {
  const [type,a,b] = key.split(':');
  if (type==='c') return ['candles',{k:a, range:b}];
  if (type==='p') return ['performance',{range:a}];
  if (type==='t') return ['trades',{...(a==='all'?{}:{k:a}), limit:+b}];
  if (type==='pc') { const d=SPAN[b]; return [['candles',{k:a, range:b}], ['trades',{k:a, limit:500, ...(d?{since:Date.now()-d*864e5}:{})}], ...(d&&d<=92?[['news',{k:a, days:Math.min(90,d)}]]:[])]; }
  if (type==='co') return ['company',{k:a}];
  if (type==='pr') return ['profiles',{}];
  if (type==='ta') return ['trades',{limit:+a}];
  if (type==='n') return ['news',{...(a==='all'?{}:{k:a}), days:+b}];
}
async function fetchSlot(key) {
  const e = store[key];
  if (e && (e.loading || Date.now()-e.at < ttlOf(key))) return;
  store[key] = {...e, loading:true};
  const req = request(key), many = Array.isArray(req[0]), rs = await Promise.all((many ? req : [req]).map(([name, body]) => api(name, body)));
  if (rs.some(r => r.status===401)) { V=null; page=null; if (DEMO) { msg=DEMO_RESET; msgKind='info'; } render(); return; }
  /* A price chart needs its candles; its trade and news markers are extras that never block it. */
  const r = many ? (rs[0].error ? rs[0] : {result:{...rs[0].result, trades:rs[1].result?.trades||[], news:rs[2]?.result?.news||[]}}) : rs[0];
  store[key] = {at:Date.now(), value: r.error ? (e?.value ?? {error:r.error}) : r.result};
  document.querySelectorAll('[data-slot]').forEach(el => { if (el.dataset.slot!==key) return; const fresh=!!el.querySelector(':scope>.skeleton'); el.innerHTML = slotHTML(el.dataset.kind, key, store[key].value); el.classList.toggle('reveal', fresh && CHART_KINDS.includes(el.dataset.kind)); el.classList.toggle('wipe', fresh); markDraw(el); });
}
const CHART_KINDS = ['chart','pricechart','perf'];
/* Opening animation: the first time a stock's price chart is shown in this visit, its candles draw in from left to right.
   It plays once per stock: changing range, type or overlay, a refresh and live ticks redraw without replaying it. */
const drawnCharts = new Set();
function markDraw(el) {
  if (el.dataset.kind!=='pricechart') return; const fig=el.querySelector(':scope>.pchart'); if (!fig) return;
  const k=el.dataset.slot.split(':')[1]; if (drawnCharts.has(k)) return; drawnCharts.add(k);
  const n=Math.max(1, fig.dataset.bars.split(' ').length);
  el.classList.remove('reveal','wipe'); el.style.setProperty('--draw-n', n); el.classList.add('draw');
  setTimeout(() => el.classList.remove('draw'), 1400);
}
const hydrate = root => root.querySelectorAll('[data-slot]').forEach(el => fetchSlot(el.dataset.slot));
const AXIS = {'1D':['time','datetime'], '1W':['date','datetime'], '1M':['date','date'], '3M':['date','date'], '6M':['month','date'], '1Y':['month','date'], 'ALL':['month','date']};
function slotHTML(kind, key, v) {
  if (v===undefined) return `<div class="skeleton ${kind}" aria-busy="true"><span class="mut">Loading…</span></div>`;
  if (v.error) return `<p class="down">${esc(v.error)}</p>`;
  if (kind==='chart') { const [,k,range]=key.split(':'), [axis,tip]=AXIS[range]||AXIS['1M'];
    return Charts.time(v.points.map(p=>({t:p.t, v:p.c})), {label:`${k} simulated price, ${range}`, axis, tip}); }
  if (kind==='pricechart') { const [,k,range]=key.split(':'), [axis,tip]=AXIS[range]||AXIS['1M'];
    return Charts.price(v.points, {label:`${k} simulated price, ${range}`, type:chartType, axis, tip, trades:v.trades, news:v.news, ma:showMA&&prem()?20:0})
      + `<p class="mut pc-key"><span class="pc-k buy">B</span> your buys <span class="pc-k sell">S</span> your sells${v.news?.length?' <span class="pc-k news">N</span> fictional news':''}${showMA&&prem()?' <span class="pc-k ma"></span> 20-bar moving average':''}. Tap a marker for details.${SPAN[range]>92||!SPAN[range]?' News markers show on ranges up to 3M.':''}</p>`; }
  if (kind==='risk') { const r=v.risk; return r ? stat('Beta (simulated)', r.beta.toFixed(2)) + stat('Typical yearly swing', '±'+Math.round(r.volatility*100)+'%') : ''; }
  if (kind==='news') return v.news.length ? `<ul class="news">${v.news.slice(0,8).map(e=>`<li><span class="mut">${new Date(e.t).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})} · ${e.k?esc(e.k):'Whole market'}</span><b class="${e.direction}">${esc(e.title)}</b><span>${esc(e.why)}</span></li>`).join('')}</ul>` : '<p class="mut">No fictional news in the last two weeks. Events happen on some days, not every day.</p>';
  if (kind==='analytics') return analytics(v);
  if (kind==='insights') return insights(v);
  if (kind==='pstats') return perfStats(v);
  if (kind==='hilo') { const hs=v.points.map(p=>p.h), ls=v.points.map(p=>p.l);
    return hs.length ? `<div><span>52-week high</span><b>${money(Math.max(...hs))}</b></div><div><span>52-week low</span><b>${money(Math.min(...ls))}</b></div>` : ''; }
  if (kind==='perf') { const pts=v.points.filter(p=>p.value!==null), span=pts.length?pts.at(-1).t-pts[0].t:0, range=key.split(':')[1];
    /* Label the axis by the time actually shown: a portfolio started today shows times, not one date four times. */
    const axis = span<=1.5*864e5 ? 'time' : span<=200*864e5 ? 'date' : 'month', tip = span<=10*864e5 ? 'datetime' : 'date';
    return Charts.time(pts.map(p=>({t:p.t, v:p.value})), {label:`Simulated portfolio value, ${range}`, base:v.start, axis, tip})
      + (v.estimated ? '<p class="mut">Estimated with current prices: this price source has no history.</p>' : ''); }
  if (kind==='trades') return tradeList(v, key.split(':')[1]==='all');
  return '';
}
/* Summary of this round's trades. Realized results are measured against average cost, as in the holdings table. */
function analytics(v) {
  const t=v.trades; if (!t.length) return '<p class="mut">Make a practice trade to see your trading summary here.</p>';
  const buys=t.filter(x=>x.side==='buy'), sells=t.filter(x=>x.side==='sell'), sum=a=>a.reduce((s,x)=>s+x.total,0);
  const wins=sells.filter(x=>x.realized>0).length, by={}; t.forEach(x=>by[x.k]=(by[x.k]||0)+1);
  const best=sells.reduce((b,x)=>b===null||x.realized>b.realized?x:b,null), worst=sells.reduce((b,x)=>b===null||x.realized<b.realized?x:b,null);
  const most=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="kv">${stat('Trades',`${t.length}${v.more?'+':''}`)}${stat('Buys / sells',`${buys.length} / ${sells.length}`)}${stat('Bought in total',money(sum(buys)))}${stat('Sold in total',money(sum(sells)))}
  ${stat('Sales at a gain',sells.length?`${wins} of ${sells.length}`:'—')}${stat('Best sale',best?signed(best.realized):'—',best?tone(best.realized):'')}${(sells.length>1?stat('Worst sale',signed(worst.realized),tone(worst.realized)):'')}${stat('Most traded',`${esc(most[0])} (${most[1]})`)}</div>
  <p class="mut">A sale’s gain or loss is its proceeds minus the average cost of the shares sold.${v.more?' Based on your latest 200 trades this round.':''}</p>`;
}
function tradeList(v, all) {
  if (!v.trades.length) return `<p class="mut">No trades in this portfolio round yet.</p>`;
  const when = t => new Date(t).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  return `<div class="tlist">${v.trades.map(x=>`<div class="trow" id="tr-${x.t}-${x.side}" tabindex="-1"><span class="c-when mut">${when(x.t)}</span>`
    + `<span class="c-what"><span class="side ${x.side}">${x.side==='buy'?'Bought':'Sold'}</span> ${plural(x.qty,'share')}${all?` of <a href="#market/${esc(x.k)}">${esc(x.k)}</a>`:''}</span>`
    + `<span class="c-px">at ${money(x.price)}</span><span class="c-tot"><b>${money(x.total)}</b></span>`
    + `<span class="c-real ${x.realized===null?'':tone(x.realized)}">${x.realized===null?'':`${signed(x.realized)} realized`}</span></div>`).join('')}</div>`
    + (v.more ? `<button class="btn alt sm" data-a="moreTrades">Show more</button>` : '');
}
/* Order panel: market orders only, at the current simulated price. */
const parseQty = x => /^\d{1,6}$/.test(String(x).trim()) ? Number(String(x).trim()) : null;
function orderCheck(k) {
  const q=quote(k), o=order, qty=parseQty(o.qty), price=q.price, held=V.hold[k]||0;
  if (qty===null || qty<1) return {qty, error:'Enter a whole number of shares, 1 or more.'};
  const total = Math.round(qty*price*100)/100;
  if (o.side==='buy' && total>V.cash) return {qty, total, error:`That would cost ${money(total)}. You have ${money(V.cash)} in virtual cash.`};
  if (o.side==='sell' && qty>held) return {qty, total, error:`You own ${plural(held,'share')}.`};
  return {qty, total, cashAfter: o.side==='buy' ? V.cash-total : V.cash+total, heldAfter: o.side==='buy' ? held+qty : held-qty};
}
function estimate(k) {
  const q=quote(k), c=orderCheck(k);
  return `<dl class="est"><dt>Simulated price now</dt><dd>${money(q.price)}</dd><dt>Estimated ${order.side==='buy'?'cost':'proceeds'}</dt><dd>${c.total===undefined?'—':money(c.total)}</dd>`
    + (c.error ? '' : `<dt>Cash after</dt><dd>${money(c.cashAfter)}</dd><dt>Shares after</dt><dd>${c.heldAfter.toLocaleString('en-US')}</dd>`) + `</dl>`
    + (c.error && order.qty!=='' ? `<p class="down" role="alert">${esc(c.error)}</p>` : '');
}
function orderPanel(k) {
  const q=quote(k), held=V.hold[k]||0;
  if (!order || order.k!==k) order={k, side:'buy', qty:'1', stage:'edit'};
  if (order.side==='sell' && !held) order.side='buy';
  if (q.error && !q.price) return `<h3>Trade ${esc(k)}</h3><p class="down">No current price is available, so trading is paused. Nothing was bought or sold.</p>`;
  const o=order, verb=o.side==='buy'?'Buy':'Sell';
  if (o.stage==='review') { const c=orderCheck(k);
    return `<h3>Review your order</h3><div class="review"><p><b>${verb} ${plural(c.qty,'share')} of ${esc(k)}</b></p>${estimate(k)}</div>
    <p class="mut">A market order fills at the simulated price when you confirm. If the price moves first, the final amount can differ by a few cents. Virtual money only.</p>${tip('order-review')}
    <div class="row"><button class="btn" data-a="confirmOrder" ${o.pending?'disabled aria-busy="true"':''}>${o.pending?'Placing order…':`Confirm ${verb.toLowerCase()}`}</button><button class="btn alt" data-a="cancelOrder" ${o.pending?'disabled':''}>Change order</button></div>`; }
  const max = o.side==='buy' ? Math.floor(V.cash/q.price) : held;
  return `<h3>Trade ${esc(k)}</h3><div class="seg" role="group" aria-label="Buy or sell"><button data-a="side" data-v="buy" aria-pressed="${o.side==='buy'}">Buy</button><button data-a="side" data-v="sell" aria-pressed="${o.side==='sell'}" ${held?'':'disabled'}>Sell</button></div>
  <label class="qty" for="qty">Shares</label><div class="stepper"><button data-a="qtyStep" data-v="-1" aria-label="One share fewer">−</button><input id="qty" inputmode="numeric" autocomplete="off" value="${esc(o.qty)}"><button data-a="qtyStep" data-v="1" aria-label="One share more">+</button></div>
  <button class="link" data-a="qtyMax">${o.side==='buy'?'Most you can buy':'Sell all'}: ${max.toLocaleString('en-US')}</button>
  <div id="est">${estimate(k)}</div><button class="btn block" data-a="reviewOrder">Review order</button>`;
}
/* Contextual tips that link market screens to lessons. Each can be dismissed (stored on the account) and brought back
   from Profile. A link opens a lesson only when it is published and unlocked; a later unit is named as coming later. */
const TIP = {
  'market-sim': {t:'These markets are practice', b:'The companies are real Nasdaq-listed businesses plus six fictional practice companies, but every price comes from TradeQuest’s simulator. Nothing you do can gain or lose real money, so it is a safe place to try ideas and learn from mistakes.', l:[3]},
  'chart-candles': {t:'Reading a candle', b:'Each candle is one stretch of time. The thick body runs from the opening price to the closing price: green when it closed higher, red when lower. The thin wicks show the highest and lowest prices in between.', l:[452], later:45},
  'order-review': {t:'Check the total, not only the price', b:'The estimate shows the whole cost and the cash you would have left. Real brokers can add fees, and the gap between buying and selling prices (the spread) is a cost too. TradeQuest charges neither.', l:[16], later:43},
  'portfolio-diversify': {t:'Spread your risk', b:'When most of your money sits in one company or one sector, a single piece of bad news can move your whole portfolio. Holding different kinds of businesses spreads that risk.', l:[2], later:51},
  'portfolio-costs': {t:'Realized versus unrealized', b:'An unrealized gain is on paper: it changes with the price until you sell. A realized gain is locked in when you sell, measured against what those shares cost you on average.', l:[0], later:77},
  'news-fictional': {t:'News moves prices, not always for long', b:'These events are fictional and teach how surprises affect companies. A jump after news shows how quickly prices react, not what will happen next. Chasing headlines is closer to speculating than investing.', l:[3]},
  'risk-volatility': {t:'Beta and swing measure risk, not quality', b:'Beta compares a company’s moves with the whole market: above 1 it tends to move more, below 1 less. The typical yearly swing (volatility) shows how far its price usually ranges in a year. Higher risk can mean bigger gains and bigger losses.', l:[2], later:53},
  'profile-ratios': {t:'Ratios need context', b:'A P/E ratio or dividend yield means little on its own. Compare it with similar companies and with the company’s own past, and ask why the market might price it that way.', l:[9], later:32},
};
function tip(id) {
  const x=TIP[id]; if (!x || (V.tips||[]).includes(id)) return '';
  const pub=x.l.filter(i=>V.lessonTitles[Math.floor(i/10)]), i=pub[0], open=i!==undefined && (cleared(i) || i===V.frontier);
  const title=i===undefined?'':`Unit ${Math.floor(i/10)+1}, lesson ${i%10+1}: ${esc(V.lessonTitles[Math.floor(i/10)][i%10])}`;
  const link=i===undefined?'':open?`<button class="link" data-a="tipLesson" data-v="${i}">Open ${title}</button>`:`<span class="mut">Covered in ${title}. It unlocks as you work through Learn.</span>`;
  const later=x.later!==undefined && !V.lessonTitles[x.later] ? `<span class="mut">More in Unit ${x.later+1}: ${esc(V.units[x.later])} (coming later).</span>` : '';
  return `<aside class="tip" role="note" aria-label="Tip: ${esc(x.t)}"><div><b>${esc(x.t)}</b><p>${esc(x.b)}</p>${link||later?`<p class="tip-l">${link} ${later}</p>`:''}</div><button class="btn alt sm" data-a="tipDismiss" data-v="${id}" aria-label="Got it, dismiss tip: ${esc(x.t)}">Got it</button></aside>`;
}
const stat = (label, value, cls='') => `<div class="stat"><span>${label}</span><b class="${cls}">${value}</b></div>`;

/* Streak wording stays calm: rest days are part of the plan, and nothing is lost when a streak ends. */
const streakLine = () => { const st=V.streak||{count:0}; if (!st.count) return `<p class="streak">Learn today to start a streak.${st.best?` Your best: ${plural(st.best,'day')}.`:''}</p>`;
  const rest = st.learnedToday ? 'You learned today.' : st.restLeft>0 ? `Rest days are fine: your streak holds for ${plural(st.restLeft,'more day')} without learning.` : 'Learn today to keep it going.';
  return `<p class="streak"><b>${plural(st.count,'learning day')}</b> in your streak. <span class="mut">${rest}</span></p>`; };
/* Level and XP: 100 XP a level. The bar can grow from an earlier amount (a reward that was just earned). */
const levelOf = xp => 1+Math.floor(xp/100);
const xpBar = (xp, from) => `<div class="xpbar"><div class="row sp"><b>Level ${num('level', levelOf(xp))}</b><span class="mut">${xp%100} / 100 XP · ${100-xp%100} to level ${levelOf(xp)+1}</span></div>${bar(xp%100, 100, from===undefined||levelOf(from)!==levelOf(xp)?undefined:from%100)}</div>`;
/* A unit's ten lessons as dots: passed, the next one, or still to come. */
const unitDots = u => `<ol class="udots" aria-label="Lessons in this unit">${[...Array(10)].map((_,l)=>{ const i=u*10+l; return `<li class="${V.done.includes(i)?'on':i===V.frontier?'cur':''}" title="Lesson ${l+1}"></li>`; }).join('')}</ol>`;
const unitLine = u => { const d=[...Array(10)].filter((_,l)=>V.done.includes(u*10+l)).length; return `<div class="uprog"><div class="row sp"><b>Unit ${u+1}: ${esc(V.units[u])}</b><span class="mut">${d} of 10 lessons</span></div>${unitDots(u)}</div>`; };
/* The next milestone with the most progress, so there is always a near goal in view. */
/* Inline line icons (24px grid), drawn with the current text color. */
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  market: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  portfolio: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7 5"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
};
const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[k]}</svg>`;
const isNew = () => !V.xp && !V.done.length && !(V.passed||[]).length && !V.trades && !V.drills;
/* Common questions. Every answer describes what the app does today; keep them in step with core.js. */
const FAQ = () => [
  ['Is any of this real money?', 'No. Every balance, price, holding and trade in TradeQuest is simulated. TradeQuest does not connect to a brokerage, place real orders, or take deposits or withdrawals.'],
  ['Are the stock prices real?', 'No. The company names and tickers on Markets are real Nasdaq listings, checked against Nasdaq’s official symbol directory, plus six fictional practice companies. Every price, chart and volume figure comes from TradeQuest’s simulator. It is not live, delayed or historical market data.'],
  ['How do I unlock more simulated cash?', `New accounts start with $1,000 of simulated cash${V.capital.start!==1000?`; you started with ${dollars(V.capital.start)}`:''}. Reaching certain levels adds more, once per level: ${V.capital.tiers.map(t=>`Level ${t.level} brings the total to ${dollars(t.total)}`).join(', ')}. It is simulated money, not earnings, and resetting your portfolio never unlocks it again.`],
  ['How do I earn XP?', 'Passing a lesson’s knowledge check earns 20 XP and a unit exam earns 50 XP, each once. Correct drill answers earn 5 XP each, for up to 10 a day, and missions and weekly challenges give XP when you claim them. Every 100 XP is a new level.'],
  ['What happens if I skip a lesson?', 'You move on to the next lesson, but the skipped one earns no XP and does not count as passed. It is marked Skipped on Learn, and you can open it any time and pass its check for the usual XP. A unit exam opens only when all ten of its lessons are passed, and you need to pass lessons skipped in one unit before skipping in the next.'],
  ['What does Premium add?', `Free includes every lesson, quiz and exam, simulated trading and portfolio tracking. Premium (${esc(V.price.label)}) adds analysis tools such as extra drills and chart overlays. You can try it free for ${V.ent.previewDays} days without payment details. No payments can be taken in TradeQuest today.`],
  ['Is TradeQuest financial or tax advice?', 'No. It is for learning. Lessons explain how things work and link to official sources such as the SEC and IRS. For decisions about your own money, use those sources or a qualified professional.'],
  ['Can I get my data or delete my account?', 'Yes. Under Account below you can download your data as a file, or delete your account and all of its progress and trade history.'],
];
const faq = () => `<div class="card faq">${FAQ().map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
/* Account settings on the Profile page. One panel opens at a time. */
let acctOpen=null;
/* Public demo: one button opens a private sandbox, and a bar on every screen says what the demo is. */
const demoForm = () => `<h2 class="lp-form-h">Try the live demo</h2>${note()}<div class="card form demo-start"><p>One click opens <b>your own private sandbox</b>, with a few lessons already passed and a small simulated portfolio to explore.</p><ul class="mut sm-note"><li>No email, password or personal details asked.</li><li>Everything is simulated: no real money, prices or brokerage.</li><li>Other visitors cannot see or change your sandbox.</li><li>It is temporary: it resets whenever the free server restarts (for example after about 15 minutes with no visitors) and is deleted after ${DEMO.demoHours} hours at most.</li></ul><button class="btn" data-a="demoStart">Start the demo</button></div>`;
function demoBar() {
  if (!DEMO || document.querySelector('.demo-bar')) return;
  const bar=document.createElement('div'); bar.className='demo-bar'; bar.setAttribute('role','note');
  bar.innerHTML=`<b>Portfolio demo</b><span>Simulated money and prices</span><span>No real trading or brokerage</span><span>Sandboxes are temporary (${DEMO.demoHours} hours at most)</span>`;
  document.body.insertBefore(bar, document.querySelector('.app'));
}
function accountView() {
  if (V.me?.demo) return `<div class="card"><div class="row sp"><div><b>Demo sandbox</b><div class="mut">Private to this browser. No email or password. It resets if the free server restarts, and is deleted after ${V.me.demoHours} hours at most.</div></div><span class="badge sim">DEMO</span></div></div>
  <div class="card acct"><button class="acct-h" data-a="acct" data-v="tips" aria-expanded="${acctOpen==='tips'}">Market tips</button>${acctOpen==='tips'?`<p class="mut">You have hidden ${plural((V.tips||[]).length,'tip')}.</p><button class="btn alt" data-a="tipsReset" ${(V.tips||[]).length?'':'disabled'}>Show all tips again</button>`:''}</div>
  <div class="card acct"><button class="acct-h" data-a="acct" data-v="data" aria-expanded="${acctOpen==='data'}">Download this sandbox’s data</button>${acctOpen==='data'?'<p class="mut">A JSON file with the sandbox’s learning progress and simulated trade history.</p><button class="btn alt" data-a="export">Download</button>':''}</div>
  <div class="row"><button class="foot" data-a="logout">End demo and delete sandbox</button><a class="foot" href="#plans">Plans</a></div>`;
  const me=V.me||{}, panel=(k,title,body)=>`<div class="card acct"><button class="acct-h" data-a="acct" data-v="${k}" aria-expanded="${acctOpen===k}">${title}</button>${acctOpen===k?body:''}</div>`;
  const pw=(id,label='Current password',ac='current-password')=>`<label for="${id}">${label}</label>${pwInput(id, ac)}`;
  return `<div class="card"><div class="row sp"><div><b>${esc(me.email||'')}</b><div class="mut">${me.verified?'Email confirmed.':'Email not confirmed yet.'}</div></div>
    ${me.verified||!me.mail?'':'<button class="btn alt sm" data-a="verifySend">Send confirmation link</button>'}</div></div>
  ${panel('email','Change email',`<form class="form" id="emailForm"><label>New email<br><input id="newEmail" type="email" required autocomplete="email"></label>${pw('emailPw')}<p class="mut">${me.mail?'We will send a link to the new address. The change applies once you open it.':'The change applies right away.'}</p><button class="btn">Change email</button></form>`)}
  ${panel('password','Change password',`<form class="form" id="pwForm">${pw('curPw')}${pw('newPw','New password (at least 10 characters)','new-password')}<p class="mut">Other devices will be signed out.</p><button class="btn">Change password</button></form>`)}
  ${panel('tips','Market tips',`<p class="mut">Short tips on the market screens link what you see to lessons. You have hidden ${plural((V.tips||[]).length,'tip')}.</p><button class="btn alt" data-a="tipsReset" ${(V.tips||[]).length?'':'disabled'}>Show all tips again</button>`)}
  ${panel('data','Download your data',`<p class="mut">A JSON file with your account details, learning progress and simulated trade history.</p><button class="btn alt" data-a="export">Download my data</button>`)}
  ${panel('delete','Delete account',`<form class="form" id="deleteForm"><p>This permanently deletes your account, progress and trade history. It cannot be undone.</p>${pw('delPw','Enter your password to confirm')}<button class="btn danger">Delete my account</button></form>`)}
  <div class="row"><button class="foot" data-a="logout">Log out</button><a class="foot" href="#plans">Plans</a></div>`;
}
async function accountSubmit(id, val) {
  if (id==='pwForm') { if (await call('changePassword',{current:val('curPw'), password:val('newPw')})) { acctOpen=null; say('Your password is changed. Other devices were signed out.','ok'); } }
  if (id==='emailForm') { const r=await call('changeEmail',{email:val('newEmail'), password:val('emailPw')}); if (r) { acctOpen=null; say(r.pending?`Open the link we sent to ${r.pending} to finish the change.`:'Your email is changed.','ok'); const s=await api('state'); if (s.view) V=s.view; } }
  if (id==='deleteForm') { if (await call('delete',{password:val('delPw')})) { V=null; page=null; authMode='signup'; acctOpen=null; say('Your account and all its data were deleted.','ok'); } }
  render();
}
/* Profile achievements: one collapsible section (closed by default so Profile stays short). Earned badges come first,
   then the locked ones with their progress. Open or closed is remembered on the account and in this browser. */
function achievementsSection() {
  const list=[...V.achievements].sort((a,b)=>b.done-a.done), got=list.filter(a=>a.done).length;
  const open=V.prefs?.achOpen ?? (()=>{ try { return localStorage.getItem('tq-ach-open')==='1'; } catch { return false; } })();
  const card=a=>`<div class="card ${a.done?'best':''}"><h3>${esc(a.name)}</h3><div class="mut">${a.done?'Earned'+(a.date?' '+a.date:''):a.progress?`${a.progress[0]} of ${a.progress[1]}`:'Not yet earned'}</div>${!a.done&&a.progress?bar(a.progress[0],a.progress[1]):''}</div>`;
  return `<details class="ach-sec card" id="achSec"${open?' open':''}><summary><span class="ach-h"><b>Achievements</b><span class="mut">${got} of ${list.length} earned</span></span><span class="chev" aria-hidden="true"></span></summary>
  <p class="mut">Badges for milestones in learning and practice. They don’t add XP: XP comes from lessons, quizzes, exams and drills.</p><div class="grid ach">${list.map(card).join('')}</div></details>`;
}
/* Appearance: dark (the brand default), light, or follow the device. Saved in this browser and on the account. */
function appearance() {
  const cur=window.TQTheme?.get()||'dark';
  return `<div class="card"><div class="appear"><div><b>Theme</b><p class="mut">Dark is TradeQuest’s default. System follows your device’s setting.</p></div>
  <div class="seg" role="group" aria-label="Theme">${[['dark','Dark'],['light','Light'],['system','System']].map(([t,n])=>`<button data-a="theme" data-v="${t}" aria-pressed="${t===cur}">${n}</button>`).join('')}</div></div></div>`;
}
/* Missions: claim the XP once a mission is done. A Start button takes you to the place to do it. */
const missionGo = m => m.drill ? `data-a="drill" data-v="${m.drill}"` : m.id==='drills3' ? `data-a="drill" data-v="pe"` : m.id==='trade' ? 'data-a="go" data-v="#market"'
  : m.id==='motd' ? 'data-a="go" data-v="#motd"' : 'data-a="continueOrReview"';
const missionLine = m => `<div class="line"><span>${m.claimed?`<b class="up m-check${justClaimed===m.id?' just':''}" aria-label="Claimed">✓</b>`:m.done?'<b class="up" aria-label="Done">●</b>':'<span aria-label="Not done">○</span>'} ${esc(m.text)}${m.need>1?` <span class="mut">(${m.progress[0]}/${m.need})</span>`:''}</span>
  ${m.claimed?`<span class="mut">+${m.xp} XP claimed</span>`:m.done?`<button class="btn sm" data-a="claim" data-v="${m.id}">Claim ${m.xp} XP</button>`:`<button class="btn alt sm" ${missionGo(m)}>Start</button>`}</div>`;
const weeklyLine = () => { const w=V.weekly; if (!w) return '';
  return `<div class="weekly"><p class="eyebrow">This week’s challenge · resets Monday</p><div class="line"><span>${esc(w.text)} <span class="mut">(${w.progress[0]}/${w.need})</span></span>
  ${w.claimed?`<span class="mut">+${w.xp} XP claimed</span>`:w.done?`<button class="btn sm" data-a="claimWeekly">Claim ${w.xp} XP</button>`:`<span class="mut">+${w.xp} XP</span>`}</div>${bar(w.progress[0],w.need)}
  <p class="mut sm-note">${w.wins?`${plural(w.wins,'weekly challenge')} completed so far. `:''}A missed week costs nothing.</p></div>`; };
/* Market of the Day: a concept from a sourced lesson (labelled Concept) and today's biggest simulated mover (labelled Simulated). */
function simMover() { const qs=(V.quotes||[]).filter(q=>Number.isFinite(q.price)&&Number.isFinite(q.prevClose)&&q.prevClose);
  if (!qs.length) return '<p class="mut">Simulated prices are loading.</p>';
  const m=qs.map(q=>({q, p:(q.price-q.prevClose)/q.prevClose*100})).sort((a,b)=>Math.abs(b.p)-Math.abs(a.p))[0];
  return `<p><span class="tag">SIMULATED</span> Biggest simulated move today in TradeQuest’s market: <a href="#market/${esc(m.q.symbol)}">${esc(m.q.symbol)}</a> <span class="${m.p>=0?'up':'down'}">${m.p>=0?'+':''}${m.p.toFixed(2)}%</span>. Simulated prices, not real market data.</p>`; }
/* Market of the Day lives on Markets. The concept (from a sourced lesson) and the simulated mover are kept apart and
   labelled, so educational content is never mistaken for market data. */
function motdCard() { const m=V.motd; if (!m) return '';
  const a=m.answer, unit=V.units[m.unit], ext=`target="_blank" rel="noopener noreferrer"`;
  return `<section class="card motd" id="motd" aria-labelledby="motdHd"><div class="row sp"><h2 id="motdHd">Market of the Day</h2><span class="tag">EDUCATIONAL</span></div>
  <p class="motd-topic"><b>${esc(m.title)}</b> <span class="mut">· Unit ${m.unit+1}: ${esc(unit)}</span></p>
  <h3 class="motd-h">Why it matters</h3><p>${esc(m.why)}</p>
  ${m.term?`<p><b>Key idea, ${esc(m.term.name)}:</b> ${esc(m.term.meaning)}</p>`:''}
  ${cleared(m.lesson)||skippedL(m.lesson)||m.lesson===V.frontier?`<div class="row wrap"><button class="btn sm" data-a="open" data-v="${m.lesson}">Open the related lesson</button></div>`:`<p class="mut sm-note">Related lesson: Unit ${m.unit+1}, lesson ${m.lesson%10+1}. It unlocks as you work through Learn.</p>`}
  <details${a?' open':''}><summary>Today’s question (optional, no XP)</summary><p><b>${esc(m.question)}</b></p>
  ${a?m.options.map(o=>`<div class="q ${o===a.correct?'right':o===a.chosen?'wrong':'plain'}">${o===a.correct?'✓ ':o===a.chosen?'✗ ':''}${esc(o)}</div>`).join('')+`<p class="fb ${a.ok?'up':'down'}"><b>${a.ok?'Correct.':'Not correct.'}</b> ${esc(a.why)}</p>`
    :`<div class="row wrap">${m.options.map(o=>`<button class="btn alt sm" data-a="motd" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`}</details>
  <details class="motd-more"><summary>Takeaway and further reading</summary><p class="mut">Takeaway: ${esc(m.takeaway)}</p>
  ${m.sources?.length?`<h3 class="motd-h">Explore further</h3><ul class="motd-src">${m.sources.map(x=>`<li><a href="${esc(x.url)}" ${ext}>${esc(x.title)}<span class="sr-only"> (opens in a new tab)</span></a> <span class="mut">· ${esc(x.by)}</span></li>`).join('')}</ul>`:''}
  </details>
  <p class="mut sm-note">Educational content from TradeQuest lessons and the official sources they cite. Not financial advice.</p>
  <div class="motd-sim">${live('mover','div')}</div></section>`; }
const views = {
home() {
  const g=V.goal, c=V.career, f=V.frontier, u=Math.floor(Math.min(f,799)/10), units=80, examsDone=V.exams.length;
  const lessonsDone=V.done.length, total=units*10;
  return `${note()}<section class="hero"><div><p class="eyebrow">${c.ranks[c.level]}</p><h1>${isNew()?'Welcome to TradeQuest':'Welcome back'}</h1>${xpBar(V.xp)}${streakLine()}
    ${nextLesson()?`<button class="btn" data-a="continue">Continue learning</button><p class="mut">Next: ${nextLesson()}${V.written.includes(f)?'':' (not written yet)'}</p>`:`<p class="milestone">All 800 lessons passed. Course complete.</p><p class="mut">${examsDone<units?`Next: the unit exams you have not passed yet (${examsDone} of ${units}).`:'Keep your skills sharp with missions, simulated challenges and reviews.'}</p><a class="btn" href="#learn">${examsDone<units?'Open unit exams':'Review any unit'}</a>`}</div>
    <div class="ring" style="--p:${Math.min(1,g.count/g.target)}" role="img" aria-label="Daily goal ${g.count} of ${g.target}"><b>${Math.min(g.count,g.target)}/${g.target}</b><span>daily goal</span></div></section>
  ${!V.prefs?.onboarded && isNew()?`<section class="card welcome onboard" aria-labelledby="obh"><div class="row sp"><h3 id="obh">Welcome! Here is how TradeQuest works</h3><span class="tag">BETA</span></div><ol><li><b>Learn</b> short lessons, then pass a 5-question check to unlock the next one. Every lesson is free.</li><li><b>Practise</b> in the Markets with $1,000 of simulated cash, and unlock more as you level up. Prices are simulated and no real money is ever used.</li><li><b>Keep going</b> a little most days to build a streak. Rest days do not break it.</li></ol>
    <p class="mut sm-note">TradeQuest is for learning, not advice. Found something broken or confusing? <a href="#feedback">Send feedback</a> any time.</p>
    <div class="row"><button class="btn" data-a="onboardStart">Start lesson 1</button><button class="btn alt" data-a="onboardDone">Got it</button></div></section>`:''}
  <div class="dash home-dash">
    <section class="card"><h3>Your progress</h3><p><b>${V.curriculum.passed}</b> of ${V.curriculum.published} lessons passed · <b>${examsDone}</b> of ${units} unit exams</p>${bar(V.curriculum.passed,Math.max(1,V.curriculum.published))}${V.curriculum.inProgress||V.curriculum.skipped?`<p class="mut sm-note">${[V.curriculum.inProgress?`${V.curriculum.inProgress} in progress`:'',V.curriculum.skipped?`${V.curriculum.skipped} skipped, to come back to`:''].filter(Boolean).join(' · ')}</p>`:''}
      ${V.lessonTitles[u]?`<p class="mut" style="margin-top:10px">Current unit</p>${unitLine(u)}`:''}<a class="up" href="#learn">See all units</a></section>
    <section class="card"><h3>Practice trading</h3>${live('homepf','div')}<div class="row"><a class="btn alt sm" href="#market">Open markets</a><a class="btn alt sm" href="#portfolio">View portfolio</a></div>${V.motd?`<p class="mut sm-note">Market of the Day: <a href="#market" data-a="go" data-v="#motd">${esc(V.motd.title)}</a> is on Markets.</p>`:''}</section>
    <section class="card wide missions"><h3>Today’s missions</h3>${V.missions.map(missionLine).join('')}${weeklyLine()}</section>
  </div>${appFooter()}`;
},
learn() {
  if (page?.type==='drill') return `${back}<h1 style="margin-top:14px">${page.r.title} drill</h1>${note()}<form class="card" id="drillForm"><p>${page.r.q}</p>${page.done?`<p class="${page.done.correct?'up':'down'}">${page.done.correct?`Correct. ${page.done.xpLimited?`<span class="mut">Today’s drill XP is used up (${V.drillXpDaily} answers), so this one is practice only.</span>`:`<span class="xp-pop sm">+${page.done.reward?.xp??5} XP</span>`}`:'Not quite.'}</p><p>${page.done.how}</p><button type="button" class="btn" data-a="drill" data-v="${page.r.kind}">Another one</button>`:'<div class="row"><input id="drillAnswer" inputmode="decimal" aria-label="Your answer" autocomplete="off"><button class="btn">Check</button></div>'}</form><p class="mut">Drill numbers are made up for practice.</p>`;
  if (page?.type==='lesson') { const {i,r}=page;
    if (r.placeholder) return `${back}<h1 style="margin-top:14px">${V.units[Math.floor(i/10)]}: ${V.kinds[i%10]}</h1>${note()}<div class="card"><p>This lesson has not been written yet. Moving past it earns no XP and does not count as learning.</p><button class="btn alt" data-a="passOver">Move to the next lesson</button></div>`;
    const l=r.lesson, canSkip=!cleared(i) && !skippedL(i) && i===V.frontier;
    const skipUi = page.confirmSkip ? `<div class="card skip-confirm" role="region" aria-labelledby="skipHd"><h3 id="skipHd" tabindex="-1">Skip this lesson?</h3>
      <ul><li>You will miss this lesson’s explanations and practice, and later lessons may build on it.</li><li>A skipped lesson earns <b>no XP</b> and does not count as passed or toward achievements.</li><li>It stays on the Learn page marked <b>Skipped</b>, so you can come back any time.</li><li>This unit’s exam opens only once every lesson in the unit is passed.</li></ul>
      <div class="row"><button class="btn" data-a="skipLessonNo">Keep learning</button><button class="btn alt" data-a="skipLessonYes">Yes, skip this lesson</button></div></div>`
      : skippedL(i) ? `<div class="note info" role="status">You skipped this lesson. Read it and pass the knowledge check to count it as passed.</div>`
      : canSkip && V.skipOwed!=null ? `<p class="mut sm-note skip-row">Skip is not available here: pass the lessons you skipped in Unit ${V.skipOwed+1} first. Skipping stays within one unit at a time.</p>`
      : canSkip ? `<div class="row skip-row"><button class="btn alt sm" data-a="skipLesson" aria-describedby="skipHint">Skip lesson</button><span class="mut sm-note" id="skipHint">Skipped lessons earn no XP. You can come back later.</span></div>` : '';
    return `${back}<p class="eyebrow" style="margin-top:14px">Unit ${Math.floor(i/10)+1}, lesson ${i%10+1} · ${l.level} · about ${l.minutes} minutes${V.done.includes(i)?' · <span class="up">✓ Passed</span>':skippedL(i)?' · <span class="tag">SKIPPED</span>':''}</p><h1>${l.title}</h1>${note()}${skipUi}${LessonView.render(l, {done:V.done.includes(i), step:r.step, quizRule:r.openRule||V.quizRule, best:r.best, quizOpen:r.quizOpen})}`; }
  if (page?.type==='quiz') { const r=page.r.rule, j=page.idx||0, q=page.r.questions[j], fb=page.fb;
    const title=V.lessonTitles[Math.floor(page.i/10)][page.i%10];
    return `<button class="btn alt" data-a="lessonAgain">Back to the lesson</button><p class="eyebrow" style="margin-top:14px"><span class="tag">KNOWLEDGE CHECK</span> The final step of the lesson</p><h1>${title}</h1>${checkTrack(page)}${note()}
    <div class="card kc-q"><p class="mut sm-note">One attempt. After you lock in an answer, the right answer and the explanation appear.</p><div class="row sp"><h3>${q.q}</h3><span class="tag">${LEVEL[q.level]}</span></div>
    ${fb ? q.options.map(o=>`<div class="q ${o===fb.correct?'right':o===fb.chosen?'wrong':'plain'}">${o===fb.correct?'✓ ':o===fb.chosen?'✗ ':''}${o}</div>`).join('') : radios('q',q.options)}
    ${fb ? `<p class="fb ${fb.ok?'up':'down'}"><b>${fb.ok?'Correct.':'Not correct.'}</b> ${fb.ok?'':`The right answer is: <b>${fb.correct}</b>. `}${fb.why}</p><button class="btn" data-a="quizNext">${fb.final?'See your result':'Next question'}</button>` : `<button class="btn" data-a="quizAnswer" aria-disabled="true">Lock in answer</button>`}</div>`; }
  if (page?.type==='exam' && page.r.questions) { const r=page.r.rule;
    return `${back}<p class="eyebrow" style="margin-top:14px"><span class="tag">UNIT EXAM</span> One attempt per sitting. No answers until you submit.</p><h1>Unit exam: ${V.units[page.u]}</h1><p class="mut">${r.size} questions. Pass with ${r.pass}. The exam covers all ten lessons. You will see your score and the explanations for any questions you miss after you submit. If you do not pass, a new sitting gives you a fresh set.</p>${note()}${examCount()}${page.r.questions.map((q,j)=>{ const miss=page.missing&&!page.ans?.[j]; return `<div class="card${miss?' missing':''}" data-q="${j}"><div class="row sp"><h3>${j+1}. ${q.q}</h3><span class="tag">${LEVEL[q.level]}</span></div>${miss?'<p class="miss-note">Not answered yet</p>':''}${radios('q'+j,q.options,page.ans?.[j])}</div>`; }).join('')}<button class="btn" data-a="examSubmit">Submit exam</button>`; }
  if (page?.type==='result') { const {kind,r}=page, ex=kind==='exam', w=r.reward, u=ex?page.u:Math.floor(page.i/10);
    const title=ex?`Unit exam: ${esc(V.units[u])}`:esc(V.lessonTitles[u]?.[page.i%10]||'');
    const next=r.passed&&!ex&&page.i<799&&V.lessonTitles[Math.floor((page.i+1)/10)]?V.lessonTitles[Math.floor((page.i+1)/10)][(page.i+1)%10]:null;
    const won = r.passed ? `<section class="card reward${w?' fresh':''}" aria-live="polite"><div class="medal" aria-hidden="true">${ex?'★':'✓'}</div>
      <p class="eyebrow">${title}</p><h1>${ex?'Unit exam passed':'Lesson complete'}</h1><p>You scored <b>${r.score} of ${r.total}</b>${r.score===r.total?', a perfect score':''}.</p>
      ${w?`<div class="xp-pop">+${w.xp} XP</div>`:`<p class="mut">You already earned the XP for this ${ex?'exam':'lesson'}. XP is earned once, so retakes are just for practice.</p>`}
      ${w?.levelUp?`<p class="milestone">Level ${w.level} reached</p>`:''}${w?.unitDone!=null?`<p class="milestone">Unit ${w.unitDone+1} complete: all ten lessons passed. The unit exam is open.</p>`:''}
      ${xpBar(V.xp, w?V.xp-w.xp:undefined)}${!ex&&V.lessonTitles[u]?unitLine(u):''}${w?.streakUp?`<p class="streak"><b>${plural(w.streak,'learning day')}</b> in your streak.</p>`:''}
      <div class="row actions">${next?`<button class="btn" data-a="nextLesson">Next lesson: ${esc(next)}</button>`:''}${w?.unitDone!=null&&V.examUnits.includes(w.unitDone)?`<button class="btn${next?' alt':''}" data-a="exam" data-v="${w.unitDone}">Take the unit exam</button>`:''}${ex?'<button class="btn alt" data-a="back">Back to lessons</button>':'<button class="btn alt" data-a="lessonAgain">Review the lesson</button>'}</div></section>`
    : `<section class="card retry"><p class="eyebrow">${title}</p><h1>Not passed yet: ${r.score} of ${r.total}</h1><p>You need ${r.pass} of ${r.total}. Read the explanations below, review the lesson, and try again: you will get a fresh set of questions. Nothing is lost by trying again.</p>
      <div class="row"><button class="btn" data-a="${ex?'exam':'quiz'}" data-v="${ex?page.u:''}">Try again</button>${ex?'':'<button class="btn alt" data-a="lessonAgain">Review the lesson</button>'}</div></section>`;
    return `${back}${won}<h2>${r.passed?'Your answers':'Review your answers'}</h2>
    ${r.review.map((x,j)=>`<div class="card ${x.ok?'right':'wrong'}"><div class="row sp"><b>${j+1}. ${x.ok?'✓ Correct':'✗ Incorrect'}</b><span class="tag">${LEVEL[x.level]}</span></div><p>${x.q}</p><p class="mut">Your answer: ${x.chosen===null?'none':x.chosen}</p>${x.ok?'':`<p>Correct answer: <b>${x.correct}</b></p><p class="why">${x.why}</p>`}</div>`).join('')}`; }
  if (page?.type==='skip') return `${back}<h1 style="margin-top:14px">Skip test: ${V.courses[page.r.course]}</h1><p>Get ${V.passMark} of 10 right to skip this course. You can still open its lessons later.</p>${note()}${page.r.questions.map((q,j)=>`<div class="card"><h3>${j+1}. ${q.q}</h3>${radios('s'+j,q.options)}</div>`).join('')}<button class="btn" data-a="skipSubmit">Submit test</button>`;
  const f=V.frontier, cur=Math.min(Math.floor(f/100),7), pub=V.written, passedPub=pub.filter(i=>V.done.includes(i)).length;
  const st=V.streak||{count:0}, C=V.curriculum;
  /* One unit with its lessons. Units without written content stay compact unless the learner is in one. */
  const unitCard = u => { const ids=V.kinds.map((_,l)=>u*10+l), d=ids.filter(cleared).length, written=!!V.lessonTitles[u];
    return `<details class="card unit" data-u="${u}" ${ids.includes(f)?'open':''}><summary><span>Unit ${u+1}: ${esc(V.units[u])} ${unitTag(u, ids)}</span><span class="mut">${written?`${ids.filter(i=>V.done.includes(i)).length}/10 passed`:'not yet available'}</span></summary>
    <ol class="lessons">${ids.map((i,l)=>{ const sk=skippedL(i), open=cleared(i)||sk||i===f; return `<li><button class="lesson-btn ${V.done.includes(i)?'done':''}${sk?' skipped':''}" data-a="open" data-v="${i}" ${open?'':'disabled'}><span class="ln">${V.done.includes(i)?'✓':sk?'↷':l+1}</span>${esc((V.lessonTitles[u]||V.kinds)[l])}${i===f?' <span class="tag">NEXT</span>':''}${sk?' <span class="tag skip-tag">SKIPPED</span>':''}${V.checksOpen?.[i]?` <span class="tag kc-tag">CHECK ${V.checksOpen[i]}/${V.checksOf?.[i]||V.quizRule.size}</span>`:''}${open?'':' <span class="mut">locked</span>'}</button></li>`; }).join('')}</ol>
    <div class="row">${V.examUnits.includes(u)?`<button class="btn" data-a="exam" data-v="${u}" ${d===10?'':'disabled'}>${V.exams.includes(u)?'✓ Exam passed':'Unit exam'}</button>${d===10?'':'<span class="mut">Opens when all 10 lessons are passed.</span>'}`:'<span class="mut">This unit’s lessons and exam are still being written. Moving past it earns nothing.</span>'}</div></details>`; };
  return `<h1>Learn</h1>${note()}
  <div class="card journey"><div class="row sp"><h3>Your curriculum</h3><span class="mut">${V.xp} XP${st.count?` · ${st.count}-day streak`:''}</span></div>
    <p class="mut">${C.units} units with ${C.lessonsPerUnit} lessons each: ${C.total.toLocaleString('en-US')} lessons in all${C.notAvailable?`. ${C.published.toLocaleString('en-US')} are available now`:', and all of them are available now'}.</p>
    <div class="cstat-grid" role="list">
      ${cstat('Passed', C.passed, `of ${C.published.toLocaleString('en-US')} available`, 'pass')}
      ${cstat('In progress', C.inProgress, 'started, not passed', 'prog')}
      ${cstat('Skipped', C.skipped, 'to come back to', 'skip')}
      ${cstat('Not started', C.published-C.passed-C.inProgress-C.skipped, 'available to start', 'todo')}
      ${cstat('Not yet available', C.notAvailable, C.notAvailable?'still being written':'every unit is published', 'na')}
    </div>
    <div class="cbar" role="img" aria-label="${C.passed} passed, ${C.inProgress} in progress, ${C.skipped} skipped, out of ${C.published} available lessons">${['pass','prog','skip'].map((k,n)=>{ const v=[C.passed,C.inProgress,C.skipped][n]; return v?`<span class="cb-${k}" style="width:${(100*v/Math.max(1,C.total)).toFixed(2)}%"></span>`:''; }).join('')}</div>
    <p class="mut sm-note">${share(C.passed, C.published)} of available lessons passed · ${plural(C.unitsComplete,'unit')} of ${C.units} complete · ${plural(C.examsPassed,'unit exam')} passed</p>
    ${f<800?`<div class="row"><button class="btn" data-a="open" data-v="${f}">Continue: ${esc(nextLesson())}</button>${V.written.includes(f)?'':'<button class="btn alt" data-a="skip">Take a test to skip ahead</button>'}</div>`:'<p>You have reached the end of the lessons.</p>'}</div>
  <div class="card"><h3>Calculation drills</h3><p class="mut">Quick practice with made-up numbers. Each correct answer earns 5 XP, for up to ${V.drillXpDaily} correct answers a day; after that, drills are practice only.</p><div class="row">${V.drillKinds.filter(d=>!d[2]).map(([k,t])=>`<button class="btn alt sm" data-a="drill" data-v="${k}">${esc(t)}</button>`).join('')}</div>
    <div class="row sp" style="margin-top:12px"><b>Extra practice</b>${premTag}</div>${prem()?`<div class="row">${V.drillKinds.filter(d=>d[2]).map(([k,t])=>`<button class="btn alt sm" data-a="drill" data-v="${k}">${esc(t)}</button>`).join('')}</div>`:lockedCard('exercises')}</div>
  <div class="card lsearch"><label for="lq"><b>Find a lesson</b></label><input id="lq" type="search" placeholder="Search 800 lesson titles, e.g. dividends" autocomplete="off" value="${esc(lq)}"><div id="lres">${lessonResults()}</div></div>
  <h2>Learning stages</h2><p class="mut">The ${C.units} units are grouped into ${C.stages.length} stages of ${C.stages[0].units} units, from foundations to advanced practice.</p>
  ${V.courses.map((c,ci)=>{ const units=[...Array(10)].map((_,j)=>ci*10+j), written=units.filter(u=>V.lessonTitles[u]), here=units.find(u=>Math.floor(f/10)===u);
    const show=[...new Set([...written, ...(here!==undefined&&!V.lessonTitles[here]?[here]:[])])].sort((a,b)=>a-b), soon=units.filter(u=>!show.includes(u));
    const wl=written.flatMap(u=>V.kinds.map((_,l)=>u*10+l)), wd=wl.filter(i=>V.done.includes(i)).length;
    const S=C.stages[ci];
    return `<details class="phase" data-u="p${ci}" ${ci===cur?'open':''}><summary><span class="ph-n">Stage ${ci+1}</span><span class="ph-t">${esc(c)}${V.skipped.includes(ci)?' <span class="tag">SKIPPED BY TEST</span>':''} <span class="tag st-${S.status}">${STAGE_LABEL[S.status]}</span></span><span class="mut ph-c">${S.published?`${S.passed}/${S.published} lessons · ${S.unitsComplete}/${S.units} units`:'Not yet available'}</span><span class="ph-bar" aria-hidden="true">${bar(S.passed, Math.max(1,S.total))}</span></summary>
      ${show.map(unitCard).join('')}
      ${soon.length?`<div class="soon"><p class="mut">${written.length?'Not yet available in this stage:':'Units in this stage, not yet available:'}</p><ul>${soon.map(u=>`<li>Unit ${u+1}: ${esc(V.units[u])}${[...Array(10)].every((_,l)=>cleared(u*10+l))?' <span class="mut">✓ moved past</span>':''}</li>`).join('')}</ul></div>`:''}
    </details>`; }).join('')}`;
},
market() {
  const sel=stockArg(); if (sel) return views.stock(sel);
  const real=V.companies.filter(c=>c.real), secs=[...new Set(real.map(c=>c.sec))].sort();
  return `<div class="row sp"><h1>Markets</h1><span class="badge sim">SIMULATED PRICES</span></div>
  <p class="mut">${real.length} real Nasdaq-listed companies and ${V.companies.length-real.length} fictional practice companies. Company names and tickers are real for the Nasdaq companies, but <b>every price here comes from the TradeQuest simulator</b>: it is not live, delayed or historical market data, and it is not any company’s actual share price.</p>${note()}${motdCard()}${tip('market-sim')}
  <div class="card mkt-tools"><div class="mkt-row"><label class="mkt-search"><span class="sr-only">Search companies by name or ticker</span><input id="mq" type="search" placeholder="Search by company or ticker" autocomplete="off" value="${esc(mq)}"></label>
    <label class="mkt-sec"><span class="sr-only">Filter by sector</span><select id="msec"><option value="all"${msec==='all'?' selected':''}>All sectors</option>${secs.map(x=>`<option value="${esc(x)}"${msec===x?' selected':''}>${esc(x)}</option>`).join('')}<option value="AI"${msec==='AI'?' selected':''}>Theme: AI</option><option value="practice"${msec==='practice'?' selected':''}>Fictional practice companies</option></select></label></div>
    <div class="seg" role="group" aria-label="Show companies"><button data-a="marketFilter" data-v="all" aria-pressed="${marketFilter==='all'}">All companies</button><button data-a="marketFilter" data-v="watch" aria-pressed="${marketFilter==='watch'}">Watchlist (${V.watch.length})</button></div></div>
  <div id="mlist">${marketRows()}</div>
  <div class="card"><h3>Market news <span class="tag">FICTIONAL</span></h3><p class="mut">Made-up, market-wide events from the simulator, plus company news for the fictional practice companies only. Nothing here is real news, and no news is ever invented about a real company.</p>${tip('news-fictional')}${slot('n:all:14','news')}</div>`;
},
stock(k) {
  const c=company(k), q=quote(k), h=holdings().find(x=>x.k===k);
  return `<a class="backlink" href="#market">← All markets</a>
  <div class="stock-head"><div><div class="row"><h1>${esc(k)}</h1><span class="tag">${c.real?'NASDAQ':'FICTIONAL'}</span><span class="badge sim">SIMULATED PRICE</span></div><p class="mut">${esc(c.n)} · ${esc(c.sec)}${(c.themes||[]).includes('AI')?' · AI theme':''}</p></div>${watchBtn(k)}</div>${note()}
  ${c.real?`<div class="note info sim-warn" role="note"><b>Simulated price.</b> This is not ${esc(c.n)}’s actual share price. TradeQuest has no licensed market-data feed, so prices, charts and volume for every company come from its simulator. Use this page to practise, not to judge the real company.</div>`:''}
  <div class="stock-grid"><div class="s-chart">
    <div class="card"><div class="row sp end"><div>${live('px:'+k,'div','price')}${live('chg:'+k)} <span class="mut">today</span></div>
      <div class="chart-tools"><div class="ranges" role="group" aria-label="Chart type">${[['candle','Candles'],['line','Line']].map(([t,n])=>`<button data-a="chartType" data-v="${t}" aria-pressed="${t===chartType}">${n}</button>`).join('')}<button data-a="ma" aria-pressed="${showMA&&prem()}" title="20-bar moving average (Premium)">MA 20${prem()?'':' <span class="lock" aria-label="Premium">◆</span>'}</button></div>
      <div class="ranges" role="group" aria-label="Chart range">${RANGES.map(r=>`<button data-a="range" data-v="${r}" aria-pressed="${r===chartRange}">${r}</button>`).join('')}</div></div></div>
      ${slot(`pc:${k}:${chartRange}`,'pricechart')}${live('src:'+k,'p','mut')}${chartType==='candle'?tip('chart-candles'):''}</div></div>
  <aside class="stock-side">
    <div class="card order">${orderPanel(k)}</div>
    <div class="card"><h3>Your position</h3>${live('pos:'+k,'div')}</div>
  </aside>
  <div class="s-rest">
    <div class="card"><h3>Key numbers</h3><div class="kv">${q.prevClose!==undefined?stat('Previous close',money(q.prevClose))+stat('Day range',`${money(q.low)} – ${money(q.high)}`)+stat('Volume (simulated)',q.volume.toLocaleString('en-US')):''}${slot(`c:${k}:1Y`,'hilo','role="presentation"')}</div></div>
    <div class="card"><h3>About ${esc(c.n)}</h3><p>${esc(c.about)}</p>${c.real?`<dl class="co-facts"><div><dt>Listed as</dt><dd>${esc(c.legal)}</dd></div><div><dt>Exchange</dt><dd>Nasdaq (ticker ${esc(c.k)}), checked against Nasdaq Trader’s symbol directory of ${new Date(c.listedAsOf+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</dd></div><div><dt>Sector</dt><dd>${esc(c.sec)} (TradeQuest grouping)</dd></div></dl><p class="mut">A short description for learning, not investment research. TradeQuest shows no financial figures for real companies, because it has no verified source for them here.</p>`:`<p class="mut">${esc(c.n)} is a fictional company created for practice. Its prices come from the TradeQuest market simulator.</p>`}</div>
    ${profileCard(c, q)}
    <div class="card"><h3>Fictional news</h3><p class="mut">${c.real?`Made-up, market-wide events from the simulator. TradeQuest never invents news about ${esc(c.n)} or any other real company.`:'Made-up events that move simulated prices, with what each one teaches. Never real news.'}</p>${tip('news-fictional')}${slot(`n:${k}:14`,'news')}</div>
    <div class="card"><h3>Your trades in ${esc(k)}</h3>${slot(`t:${k}:${tradeLimit}`,'trades')}</div>
  </div></div>`;
},
portfolio() {
  const h=holdings(), t=totalValue(h), open=h.reduce((a,x)=>a+(x.gain||0),0), realized=V.realized||0;
  const sec={}; h.forEach(x=>sec[x.sec]=(sec[x.sec]||0)+(x.val||0));
  return `<div class="row sp"><h1>Portfolio</h1><span class="badge sim">SIMULATED</span></div><p class="mut">Virtual money only. Results here do not predict real investment results and never change your XP or rank.</p>${note()}
  ${live('pstats','div','kv stats4')}
  <div class="card"><div class="row sp"><h3>Performance</h3><div class="ranges" role="group" aria-label="Performance range">${PERF_RANGES.map(r=>`<button data-a="perfRange" data-v="${r}" aria-pressed="${r===perfRange}">${r}</button>`).join('')}</div></div>
    ${slot('p:'+perfRange,'perf')}<p class="mut">Value of your simulated portfolio. The dashed line is the simulated capital you have put in this round: your start plus any capital rewards, which are never counted as gains.</p></div>
  ${capitalCard()}
  <div class="grid prem-grid"><div class="card prem-card"><div class="row sp"><h3>Performance statistics</h3>${premTag}</div>${prem()?slot('p:'+perfRange,'pstats'):lockedCard('stats')}</div>
  <div class="card prem-card"><div class="row sp"><h3>Portfolio insights and scenarios</h3>${premTag}</div>${prem()?slot('pr:all','insights'):lockedCard('insights')}</div></div>
  <div class="card"><h3>Holdings</h3>${live('hlist','div')}
    <p class="mut">Realized gain or loss from sales this round: <b class="${realized?tone(realized):''}">${signed(realized)}</b></p>${h.length?tip('portfolio-costs'):''}</div>
  ${t===null||!h.length?'':`<div class="grid"><div class="card"><h3>Asset allocation</h3>${Charts.shares([['Cash',V.cash],...h.map(x=>[x.k,x.val])])}</div><div class="card"><h3>Sector exposure</h3>${Charts.shares(Object.entries(sec))}</div></div>${tip('portfolio-diversify')}`}
  <div class="card"><h3>Trade analytics</h3>${slot('ta:200','analytics')}</div>
  <div class="card"><h3>Trade history</h3>${slot('t:all:'+tradeLimit,'trades')}</div>
  <div class="card"><h3>Start over</h3><p class="mut">Reset to ${money(V.capital.total)}, all the simulated capital you have unlocked, with no holdings. Resetting does not unlock capital again. Your lessons, XP, achievements and earlier trade history are kept.${V.round?` You have started over ${plural(V.round,'time')}.`:''}</p>
    ${resetAsk?`<p><b>Reset your simulated portfolio now?</b></p><div class="row"><button class="btn danger" data-a="portfolioReset">Yes, reset portfolio</button><button class="btn alt" data-a="resetCancel">Keep my portfolio</button></div>`:'<button class="btn alt" data-a="resetAsk">Reset portfolio</button>'}</div>`;
},
profile() {
  return `<h1>Profile</h1>${note()}<div class="card"><p class="eyebrow">${V.career.ranks[V.career.level]}</p>${xpBar(V.xp)}<div class="mut">${V.xp} XP in total. ${plural(V.done.length,'lesson')}, ${plural(V.exams.length,'exam')}, ${plural(V.drills,'drill')}, ${plural(V.trades,'practice trade')}</div><div class="mut">Learning streak: ${plural(V.streak?.count||0,'day')} now, best ${plural(V.streak?.best||0,'day')}. Up to ${V.streak?.rest??2} rest days in a row never break a streak.</div></div><div class="card row sp plan-line"><span>Plan: <b>${V.ent.state==='preview'?'Premium preview':V.ent.premium?'Premium':'Free'}</b>${V.ent.state==='preview'?` <span class="mut">until ${new Date(V.ent.until).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span>`:''}</span><a class="btn alt sm" href="#plans">Compare plans</a></div>${achievementsSection()}
  <h2>Career path</h2><div class="card"><ol class="ladder">${V.career.ranks.map((r,i)=>`<li class="${i<V.career.level?'past':i===V.career.level?'now':''}">${r}</li>`).join('')}</ol><p class="mut">${V.career.next}</p></div>
  <h2>Appearance</h2>${appearance()}
  <h2 id="faq">Questions and answers</h2>${faq()}
  <h2>Beta</h2><div class="card row sp"><span>Tell us what is broken, confusing or great.</span><a class="btn alt sm" href="#feedback">Send feedback</a></div>
  <h2>Account</h2>${local?'<div class="row"><button class="foot" data-a="reset">Reset the model</button><a class="foot" href="#plans">Plans</a></div>':accountView()}`;
},
privacy() { return TQPages.page('privacy', true); },
terms() { return TQPages.page('terms', true); },
disclaimer() { return TQPages.page('disclaimer', true); },
beta() { return TQPages.page('beta', true); },
feedback() { const ok=fbSent?'<div class="note ok fresh" role="status"><span class="ok-check" aria-hidden="true"></span>Thanks! Your message was sent.</div>':''; return ok+note()+TQPages.feedback(fbRef, fbScreen||lastScreen); },
plans() {
  const e=V.ent, until=e.until?new Date(e.until).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'';
  const status = e.state==='preview' ? `<b>Premium preview</b>, until ${until}. Nothing is charged; it simply ends.` : e.premium ? '<b>Premium</b>' : '<b>Free</b>';
  const cell = x => x==='Included' ? '<span class="up">✓<span class="w"> Included</span></span>' : x==='Planned' ? '<span class="mut">Planned<span class="w">, not built yet</span></span>' : '<span class="mut" aria-label="Not included">—</span>';
  return `<h1>Plans</h1>${note()}<div class="card plan-now"><p>You are on ${status}</p><p class="mut">Everything you need to learn and practice is free: every lesson, knowledge check and unit exam, paper trading, portfolio tracking, XP and achievements. Premium adds analysis tools on top. No payments are taken: there is no checkout, and no payment details are ever asked for.</p></div>
  <div class="grid plans"><div class="card"><h3>Free</h3><div class="price">$0</div><p class="mut">Forever. The complete course and the simulated market.</p>${e.premium?'':'<p class="up"><b>Your plan</b></p>'}</div>
  <div class="card prem-plan"><div class="row sp"><h3>Premium</h3>${premTag}</div><div class="price">${esc(V.price?.label||'$4.99/month')}</div><p class="mut">Portfolio insights, scenario simulations, advanced charting, detailed statistics and extra practice drills. Subscriptions are not available yet, so nothing can be charged.</p>
    ${e.state==='preview'?'<button class="btn alt" data-a="previewEnd">End the preview now</button>':e.premium?'<p class="up"><b>Your plan</b></p>':e.previewUsed?'<p class="mut">Your 7-day preview has ended. Premium will open when subscriptions are available.</p>':`<button class="btn" data-a="previewStart">Preview Premium free for ${e.previewDays} days</button><p class="mut">No payment details. It ends by itself; nothing renews.</p>`}
    <button class="btn alt" disabled>Subscribe: not available yet</button></div></div>
  <h2>Compare plans</h2><div class="scroll"><table class="compare"><tr><th>Feature</th><th>Free</th><th>Premium</th></tr>${V.features.map(f=>`<tr><td>${esc(f.name)}</td><td>${cell(f.free)}</td><td>${cell(f.premium)}</td></tr>`).join('')}</table></div>
  <p class="mut">Premium features are marked ${premTag} where they appear: on Portfolio (statistics, insights and scenarios), on a company’s chart (MA 20) and in Learn (extra practice drills). If you are under 18, a parent or guardian will need to make any future purchase.</p>`;
}
};

let viewKey='', revealCharts=false;
/* Slides the nav's glass indicator under the current page's link. */
function placePill() {
  const nav=$id('nav'), pill=nav.querySelector('.nav-pill'), a=nav.querySelector('a[aria-current]');
  if (!pill || nav.hidden) return;
  if (!a) { pill.style.opacity='0'; return; }
  pill.style.cssText=`opacity:1;width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px)`;
  if (!nav.classList.contains('has-pill')) requestAnimationFrame(() => nav.classList.add('has-pill'));
}
addEventListener('resize', () => { const n=$id('nav'); n.classList.remove('has-pill'); placePill(); });
document.fonts?.ready.then(placePill);
function render() {
  const m=$id('main'), nav=$id('nav');
  /* The account's appearance wins over this browser's copy, so a choice made on one device follows the learner. */
  if (V?.prefs?.theme && window.TQTheme && V.prefs.theme!==TQTheme.get()) TQTheme.set(V.prefs.theme);
  const [h0,tok]=hashParts();
  if (!V || (h0==='reset' && tok)) {
    const up=authMode==='signup';
    nav.hidden=true; m.parentElement.classList.add('out');
    if (h0==='reset' && tok) { m.innerHTML=`<div class="brand">TradeQuest</div><h1>Choose a new password</h1>${note()}<form class="card form" id="resetForm"><label for="newpw">New password</label>${pwInput('newpw', 'new-password', 'minlength="10"')}<p class="mut">At least 10 characters. Signing in elsewhere ends when you save it.</p><button class="btn">Save new password</button></form>`; return; }
    if (authMode==='forgot') { m.innerHTML=`<div class="brand">TradeQuest</div><h1>Reset your password</h1>${note()}<form class="card form" id="forgotForm"><label>Email<br><input id="email" type="email" required autocomplete="email"></label><button class="btn">Send reset link</button></form><button class="foot" data-a="authMode" data-v="login">Back to log in</button>`; return; }
    if (window.TQPages?.keys.includes(h0)) { m.innerHTML=TQPages.page(h0, false); return; }
    if (DEMO) { m.innerHTML=TQPages.landing(demoForm()); return; }
    const form=`<h2 class="lp-form-h">${up?'Create your free account':'Log in'}</h2>${note()}<form class="card form" id="auth"><label>Email<br><input id="email" type="email" required autocomplete="email"></label><label for="pw">Password</label>${pwInput('pw', up?'new-password':'current-password')}${up?'<label>Date of birth<br><input id="birth" type="date" required></label>':''}${up?'<p class="mut sm-note">By signing up you agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy notice</a>. Under 18? Ask a parent or guardian first.</p>':''}<button class="btn">${up?'Sign up':'Log in'}</button></form><div class="row"><button class="foot" data-a="switch">${up?'I already have an account':'Create an account'}</button>${up||local?'':'<button class="foot" data-a="authMode" data-v="forgot">Forgot password?</button>'}</div>`;
    m.innerHTML=TQPages.landing(form);
    return;
  }
  const r=route();
  nav.hidden=false; m.parentElement.classList.remove('out');
  /* The nav is built once and kept, so its active state can animate between pages instead of being redrawn. */
  if (!nav.querySelector('a')) nav.innerHTML='<div class="brand">TradeQuest</div><span class="nav-pill" aria-hidden="true"></span>'+[['home','Home'],['learn','Learn'],['market','Markets'],['portfolio','Portfolio'],['profile','Profile']].map(([k,t])=>`<a href="#${k}">${icon(k)}${t}</a>`).join('');
  nav.querySelectorAll('a').forEach(a => a.getAttribute('href')==='#'+r ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  placePill();
  const was=[...m.querySelectorAll('details[open]')].map(d=>d.dataset.u);
  /* Entry motion plays when the learner moves to a new screen or question, not when a refresh or a click redraws the same one. */
  const vk=[location.hash, page?.type||'', page?.idx??'', page?.i??''].join('|');
  m.classList.toggle('enter', vk!==viewKey); viewKey=vk;
  if (r!=='feedback') lastScreen=r;
  m.innerHTML=views[r]();
  track({market:stockArg()?'view_stock':'view_markets', plans:'view_plans', privacy:'view_legal', terms:'view_legal', disclaimer:'view_legal'}[r] || 'view_'+r);
  if (revealCharts) { CHART_KINDS.forEach(k => m.querySelectorAll(`[data-kind="${k}"]`).forEach(e => e.classList.add('reveal'))); revealCharts=false; }
  was.forEach(u=>m.querySelector(`details[data-u="${u}"]`)?.setAttribute('open',''));
  if (page?.type==='lesson' && page.r.lesson) { const i=page.i; LessonView.init(m, V, {key:i, acts:page.r.acts, onStep: at => saveStep(i, at), onAct: id => { (page.r.acts||(page.r.acts=[])).push(id); stepChain=stepChain.then(() => api('lessonAct',{i,id})).catch(() => {}); }}); }
  m.querySelectorAll('[data-kind="pricechart"]').forEach(markDraw);
  hydrate(m);
}
const newOid = () => 'o-'+Date.now().toString(36)+'-'+[...crypto.getRandomValues(new Uint32Array(2))].map(x=>x.toString(36)).join('');
/* Achievements are worked out on the server. When an action earns a new one, celebrate it in a toast that lives
   outside #main (so redraws never remove it) inside a polite live region that is created once, before anything is announced. */
const toasts = document.body.appendChild(Object.assign(document.createElement('div'), {className:'toasts', role:'status'}));
toasts.setAttribute('aria-live','polite');
const earnedIds = v => new Set((v?.achievements||[]).filter(a=>a.done).map(a=>a.id));
function celebrate(list, label='Achievement earned') {
  list.forEach((a, n) => {
    const t=document.createElement('div'); t.className='ach-toast'; t.style.setProperty('--n', n);
    t.innerHTML=`<span class="ach-medal" aria-hidden="true">★<i></i><i></i><i></i><i></i><i></i><i></i></span><span><small>${esc(a.label||label)}</small><b>${esc(a.name)}</b></span><button class="ach-x" aria-label="Dismiss achievement: ${esc(a.name)}">×</button>`;
    let timer; const go=()=>{ t.classList.add('out'); setTimeout(()=>t.remove(), matchMedia('(prefers-reduced-motion: reduce)').matches?0:260); };
    const arm=()=>{ clearTimeout(timer); timer=setTimeout(go, 6000); };
    t.querySelector('.ach-x').onclick=go;
    /* Pauses while pointed at or focused, so it never leaves before it can be read. */
    t.addEventListener('mouseenter', ()=>clearTimeout(timer)); t.addEventListener('mouseleave', arm);
    t.addEventListener('focusin', ()=>clearTimeout(timer)); t.addEventListener('focusout', arm);
    toasts.append(t); arm();
  });
}
async function call(name, body) {
  const r=await api(name,body);
  if (r.view) { const before=V&&earnedIds(V), now=earnedIds(r.view); V=r.view;
    if (before) { const fresh=r.view.achievements.filter(a=>now.has(a.id)&&!before.has(a.id)); if (fresh.length) celebrate(fresh); } }
  /* A level reached outside a lesson or exam (a drill) gets a toast; lesson and exam results show it on the page. */
  if (r.result?.reward?.levelUp && !['quizAnswer','quizSubmit','examSubmit'].includes(name)) { celebrate([{name:`Level ${r.result.reward.level} reached`, label:'Milestone'}]); confetti(); }
  const cap=r.result?.reward?.capital; if (cap) celebrate([{name:`+${money(cap.amount)} simulated capital unlocked`, label:`Level ${cap.levels.at(-1)} reward · not earnings`}]);
  if (r.status===401 && name!=='login') { V=null; page=null; }
  msg=r.error||''; if (r.error) msgKind='err';
  /* In the public demo there is no login: a lost session means the sandbox was reset (server restart or time limit). */
  if (r.status===401 && DEMO) { msg=DEMO_RESET; msgKind='info'; }
  return r.error ? null : r.result||{};
}
/* A lesson and its knowledge check live in the address (#learn/lesson/12, #learn/check/12), so a refresh,
   the browser's back button or a saved link returns to the same place. The server keeps the screen reached. */
const lessonHash = (kind, i) => `#learn/${kind}/${i}`;
function setHash(h, push) { if (location.hash!==h) history[push?'pushState':'replaceState'](null,'',h); }
async function openLesson(i, push=true) {
  const r=await call('lesson',{i});
  if (r) { page={type:'lesson',i,r}; setHash(lessonHash('lesson',i), push && !/^#learn\/(lesson|check)\//.test(location.hash)); scrollTo(0,0); }
}
/* Screen saves go out one at a time, in order, so the server's furthest screen never falls behind the page's. */
let stepChain=Promise.resolve(), stepWant={};
function saveStep(i, at) {
  if (page?.type==='lesson' && page.i===i) { const p=page.r.step||[0,0]; page.r.step=[at, Math.max(p[1], at)]; stepWant[i]=page.r.step[1]; }
  stepChain=stepChain.then(() => api('lessonStep',{i,at})).then(r => { if (r.result?.step && page?.type==='lesson' && page.i===i) page.r.step=[at, Math.max(r.result.step[1], page.r.step[1])]; }, () => {});
}
/* If a save was lost on the way (a dropped connection), replay the screens from where the server is up to where the
   learner really got, one at a time, as the server only moves forward one screen per save. */
async function catchUpSteps(i) {
  await stepChain;
  const want=stepWant[i]; if (want===undefined) return false;
  const l=await api('lesson',{i}); let have=l.result?.step?.[1] ?? -1;
  if (have>=want) return false;
  while (have<want) { const r=await api('lessonStep',{i,at:have+1}); if (!r.result?.step) return false; have=r.result.step[1]; }
  return true;
}
async function startCheck(i) {
  await stepChain;
  let r=await call('quizStart',{i});
  if (!r && /every section/.test(msg) && await catchUpSteps(i)) r=await call('quizStart',{i});
  if (!r) return false;
  /* Resume at the first question not answered yet; answers already given stay as they were. */
  const given=r.given||{}, idx=r.questions.findIndex(q=>!given[q.id]);
  page={type:'quiz', i, r, idx:Math.max(0, idx)}; setHash(lessonHash('check',i));
  scrollTo(0,0); return true;
}
/* Opens whatever the address names: used on load and when the browser goes back or forward. */
async function fromHash() {
  const [h0,kind,n]=hashParts(), i=Number(n);
  if (h0!=='learn' || !['lesson','check'].includes(kind) || !Number.isInteger(i) || i<0 || i>799) return false;
  if (kind==='check' && await startCheck(i)) return true;
  msg=''; await openLesson(i, false); return true;
}
function toLearn() { if (route()!=='learn') history.pushState(null,'','#learn'); scrollTo(0,0); }
document.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id==='drillForm') {
    msg=''; const r=await call('drillSubmit',{answer:$id('drillAnswer').value});
    if (r) page.done=r;
    render(); return;
  }
  const id=e.target.id, val=x=>$id(x)?.value;
  if (id==='feedbackForm') {
    const kind=document.querySelector('input[name=fbkind]:checked')?.value, rating=Number($id('fbrate').value)||undefined;
    const r=await call('feedback',{kind, text:$id('fbtext').value, rating, ref:$id('fbref').value||undefined, screen:$id('fbscreen').value||undefined});
    if (r) { fbSent=true; fbRef=''; } render(); if (fbSent) scrollTo(0,0); return;
  }
  if (id==='forgotForm') { if (await call('resetRequest',{email:val('email')})) say('If that email has an account, a reset link is on its way. It works for one hour.','ok'); render(); return; }
  if (id==='resetForm') { const r=await call('resetConfirm',{token:hashParts()[1], password:val('newpw')}); if (r) { history.replaceState(null,'','#home'); say('Your password is changed. You are signed in.','ok'); } render(); return; }
  if (['pwForm','emailForm','deleteForm'].includes(id)) { await accountSubmit(id, val); return; }
  await call(authMode, {email:val('email'), password:val('pw'), birth:val('birth')});
  if (V) { await fromHash(); render(); return; }
  // Keep what was typed; only show the message.
  $id('main').querySelector('.note')?.remove();
  $id('auth').insertAdjacentHTML('beforebegin', note());
});
/* Controls that change one thing in place and must not redraw the page (a redraw would clear typed passwords). */
document.addEventListener('click', e => {
  const t=e.target.closest('.pw-toggle');
  if (t) { const i=$id(t.dataset.pw); if (!i) return; const show=i.type==='password'; i.type=show?'text':'password';
    t.setAttribute('aria-pressed', String(show)); t.setAttribute('aria-label', show?'Hide password':'Show password'); t.textContent=show?'Hide':'Show'; return; }
  if (e.target.closest('.skip-link')) { e.preventDefault(); const m=$id('main'), h=m.querySelector('h1'); (h||m).setAttribute('tabindex','-1'); (h||m).focus(); return; }
  if (e.target.closest('.to-top')) { scrollTo({top:0, behavior:calm()?'auto':'smooth'}); const h=$id('main').querySelector('h1'); if (h) { h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); } }
});
/* Back to top: appears on long pages once the learner has scrolled well down. */
const toTop = document.body.appendChild(Object.assign(document.createElement('button'), {type:'button', className:'to-top', hidden:true, innerHTML:'<span aria-hidden="true">↑</span><span class="tt-l"> Top</span>'}));
toTop.setAttribute('aria-label','Back to top');
const placeTop = () => { toTop.hidden = !V || scrollY < Math.max(900, innerHeight*1.5); };
addEventListener('scroll', placeTop, {passive:true}); addEventListener('hashchange', () => setTimeout(placeTop, 0));
document.addEventListener('click', async e => {
  const b=e.target.closest('[data-a]'); if (!b) return;
  const {a,v}=b.dataset; msg='';
  if (a==='watch') { justWatched=v; setTimeout(()=>{ justWatched=null; }, 700); }
  if (a==='switch') authMode=authMode==='signup'?'login':'signup';
  else if (a==='authMode') authMode=v;
  else if (a==='verifySend') { if (await call('verifyRequest')) say('A confirmation link is on its way. It works for 24 hours.','ok'); }
  else if (a==='export') { const r=await call('export'); if (r) { const url=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'})); const l=document.createElement('a'); l.href=url; l.download='tradequest-data.json'; l.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); say('Your data was downloaded as tradequest-data.json.','ok'); } }
  else if (a==='acct') acctOpen=acctOpen===v?null:v;
  else if (a==='back') { page=null; if (route()==='learn') setHash('#learn'); }
  else if (a==='open') await openLesson(+v);
  else if (a==='skipLesson' && page?.type==='lesson') { page.confirmSkip=true; render(); $id('skipHd')?.focus(); }
  else if (a==='skipLessonNo' && page?.type==='lesson') { page.confirmSkip=false; render(); }
  else if (a==='skipLessonYes' && page?.type==='lesson') { const i=page.i, r=await call('lessonSkip',{i, confirm:true});
    if (r) { await openLesson(r.next<800 && V.written.includes(r.next) ? r.next : i); say(`Lesson skipped: no XP was given. It is marked Skipped on the Learn page, and you can come back to it any time.`, 'info'); render(); } }
  else if (a==='continue') { if (V.frontier<800) await openLesson(V.frontier); }
  else if (a==='continueOrReview') { await openLesson(V.frontier<800 ? V.frontier : (V.done[(new Date().getDate()*7)%Math.max(1,V.done.length)] ?? 0)); }
  else if (a==='onboardStart' || a==='onboardDone') { V.prefs={...(V.prefs||{}), onboarded:true}; track(a==='onboardStart'?'onboarding_done':'onboarding_skip'); await call('prefs',{onboarded:true}); if (a==='onboardStart') { await openLesson(0, false); } }
  else if (a==='report') { fbRef=/^[0-9a-f]{12}$/.test(v)?v:''; fbScreen=route(); fbSent=false; location.hash='#feedback'; return; }
  else if (a==='claim') { justClaimed=v; setTimeout(()=>{ justClaimed=null; }, 900); await call('claimMission',{id:v}); }
  else if (a==='claimWeekly') await call('claimWeekly');
  else if (a==='motd') await call('motdAnswer',{answer:v});
  else if (a==='go') { if (v==='#motd') { if (route()!=='market' || stockArg()) location.hash='#market'; setTimeout(()=>{ const el=$id('motd'); if (el) { el.querySelector('details')?.setAttribute('open',''); el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); } },80); } else location.hash=v; }
  else if (a==='check') await openLesson(V.done[0] ?? 0);
  else if (a==='drill') { const r=await call('drillStart',{kind:v}); if (r) { page={type:'drill',r}; toLearn(); } }
  else if (a==='passOver') { const {i}=page; if (await call('passOver',{i})) { page=null; if (i<799) await openLesson(i+1); } }
  else if (a==='quiz') await startCheck(page.i);
  else if (a==='quizAnswer') {
    const q=page.r.questions[page.idx||0], ans=picked('q');
    if (ans===undefined) say('Choose an answer first. You only get one attempt on a quiz question.','info');
    else { msg=''; const r=await call('quizAnswer',{i:page.i,id:q.id,answer:ans}); if (r) { page.fb={...r}; (page.r.given||(page.r.given={}))[q.id]=r; if (r.final) page.final={...r.final, reward:r.reward}; } }
  }
  else if (a==='quizNext') {
    if (page.final) { page={type:'result',kind:'quiz',i:page.i,r:page.final}; setHash(lessonHash('lesson',page.i)); if (page.r.reward?.levelUp) setTimeout(confetti, 250); }
    else { const g=page.r.given||{}, qs=page.r.questions, j=page.idx||0; let k=qs.findIndex((x,n)=>n>j && !g[x.id]); if (k<0) k=qs.findIndex(x=>!g[x.id]); page.idx=k<0?j+1:k; page.fb=null; }
    scrollTo(0,0);
  }
  else if (a==='examSubmit') {
    const answers=page.r.questions.map((q,j)=>({id:q.id, answer:page.ans?.[j]??picked('q'+j)??null})), left=answers.filter(x=>x.answer===null).length;
    if (left) { page.missing=true; say(`Answer all ${answers.length} questions, then submit. ${left} ${left===1?'question is':'questions are'} still unanswered, marked below.`,'info'); render(); document.querySelector('.card.missing')?.scrollIntoView({block:'center'}); return; }
    else { const r=await call(a,{u:page.u,answers}); if (r) { page={type:'result',kind:'exam',i:page.i,u:page.u,r}; scrollTo(0,0); if (r.passed && r.reward) setTimeout(confetti, 250); } }
  }
  else if (a==='lessonAgain') await openLesson(page.i, false);
  else if (a==='nextLesson') await openLesson(page.i+1, false);
  else if (a==='skip') { const r=await call('skipStart'); if (r) { page={type:'skip',r}; scrollTo(0,0); } }
  else if (a==='skipSubmit') {
    const answers=page.r.questions.map((_,j)=>picked('s'+j));
    if (answers.includes(undefined)) { b.textContent='Answer all 10, then submit'; return; }
    const r=await call('skipSubmit',{course:page.r.course,answers});
    if (r) { page=null; msgKind=r.passed?'ok':'info'; msg=r.passed?`You scored ${r.score}/10. Course skipped.`:`You scored ${r.score}/10, so starting here is the right fit. Complete one more lesson to retake the test.`; scrollTo(0,0); }
  }
  else if (a==='exam') { const u=+(v||page.u); const r=await call('examStart',{u}); if (r) { page={type:'exam',u,r}; scrollTo(0,0); } }
  else if (a==='range') { chartRange=v; revealCharts=true; }
  else if (a==='tipDismiss') await call('tipDismiss',{id:v});
  else if (a==='theme') { if (window.TQTheme?.set(v)) { V.prefs={...(V.prefs||{}), theme:v}; render(); await call('prefs',{theme:v}); } }
  else if (a==='tipsReset') { if (await call('tipsReset')) say('Tips will show again on the market screens.'); }
  else if (a==='tipLesson') await openLesson(+v);
  else if (a==='marketFilter') marketFilter=v==='watch'?'watch':'all';
  else if (a==='marketClear') { mq=''; msec='all'; marketFilter='all'; }
  else if (a==='chartType') { chartType=v==='line'?'line':'candle'; revealCharts=true; }
  else if (a==='ma') { if (prem()) { showMA=!showMA; revealCharts=true; } else track('premium_locked'), say('Moving-average overlays are part of Premium. Open Plans to compare, or start the free 7-day preview.','info'); }
  else if (a==='previewStart') { if (await call(a)) say(`Premium preview started. It ends on ${new Date(V.ent.until).toLocaleDateString('en-US',{month:'long',day:'numeric'})}. Nothing was charged, and no payment details were asked for.`,'ok'); }
  else if (a==='previewEnd') { if (await call(a)) say('Premium preview ended. You are on Free: every lesson, exam and practice trade is still yours.','ok'); }
  else if (a==='perfRange') { perfRange=v; revealCharts=true; }
  else if (a==='moreTrades') tradeLimit+=20;
  else if (a==='side') { order.side=v; order.stage='edit'; }
  else if (a==='qtyStep') { const n=(parseQty(order.qty)||0)+Number(v); order.qty=String(Math.max(1,n)); }
  else if (a==='qtyMax') { const k=order.k, p=quote(k).price; order.qty=String(Math.max(1, order.side==='buy'?Math.floor(V.cash/p):(V.hold[k]||0))); }
  else if (a==='reviewOrder') { const c=orderCheck(order.k); if (c.error) say(c.error,'err'); else { order.stage='review'; order.oid=null; } }
  else if (a==='cancelOrder') { order.stage='edit'; order.oid=null; }
  else if (a==='confirmOrder') {
    if (order.pending) return;
    /* One id per reviewed order: a double tap, or a retry after a dropped connection, can never trade twice. */
    const {k,side}=order, qty=parseQty(order.qty), oid=order.oid||(order.oid=newOid());
    order.pending=true; b.disabled=true; b.textContent='Placing order…'; b.setAttribute('aria-busy','true');
    const r=await call(side,{k,qty,oid}); order.pending=false;
    if (r && r.trade) { const x=r.trade; order={k, side:'buy', qty:'1', stage:'edit'};
      say(`${x.side==='buy'?'Bought':'Sold'} ${plural(x.qty,'share')} of ${x.k} at ${money(x.price)}, ${money(x.total)} in total.${x.realized===null?'':` Realized ${x.realized<0?'loss':'gain'}: ${signed(x.realized)}.`}`); forget('t:'); forget('p:'); forget('pc:'); forget('ta:'); }
    else if (/connection/i.test(msg)) order.stage='review'; // keep the same order id so trying again is safe
    else { order.stage='edit'; order.oid=null; }
  }
  else if (a==='resetAsk') resetAsk=true;
  else if (a==='resetCancel') resetAsk=false;
  else if (a==='portfolioReset') { resetAsk=false; if (await call(a)) { say(`Your simulated portfolio was reset to ${money(V.capital.total)}.`); forget('t:'); forget('p:'); forget('pc:'); forget('ta:'); } }
  else if (a==='logout') { const demo=V?.me?.demo; if (await call(a)) { V=null; page=null; authMode='login'; if (demo) say('Your demo sandbox was deleted. Start a new one any time.','ok'); } }
  else if (a==='demoStart') { if (await call(a)) { page=null; setHash('#home'); scrollTo(0,0); } }
  else await call(a, {k:v});
  render();
});
addEventListener('hashchange', async () => { msg=''; page=null; if (hashParts()[0]!=='feedback') { fbSent=false; fbRef=''; } resetAsk=false; tradeLimit=20; if (order) order.stage='edit'; if (V) await fromHash(); render(); scrollTo(0,0); });
/* Typing a quantity updates the estimate without redrawing the page. */
document.addEventListener('input', e => { if (e.target.id==='lq' && e.target.value.length>=2) track('lesson_search'); if (e.target.id==='mq' && e.target.value.length>=2) track('market_search');
  if (e.target.id==='lq') { lq=e.target.value; const el=$id('lres'); if (el) el.innerHTML=lessonResults(); return; }
  if (e.target.id==='mq') { mq=e.target.value; const el=$id('mlist'); if (el) { el.innerHTML=marketRows(); hydrate(el); } return; }
  if (e.target.id==='qty' && order) { order.qty=e.target.value; $id('est').innerHTML=estimate(order.k); } });
document.addEventListener('keydown', e => { if (e.target.id==='qty' && e.key==='Enter') { e.preventDefault(); document.querySelector('[data-a="reviewOrder"]')?.click(); } });
/* Simulated prices tick every 5 seconds. On market screens a light request fetches prices only (no account data);
   prices, portfolio values and the newest candle are redrawn in place, so nothing flickers or jumps. Nothing is
   requested while the tab is hidden, on other screens, or when prices are not simulated (they would not tick). */
const TICK_MS=5000, BAR_MS={'1D':9e5,'1W':72e5,'1M':864e5,'3M':864e5,'6M':1728e5,'1Y':6048e5,'ALL':12096e5};
let ticking=false;
async function tick() {
  if (ticking || !V || document.hidden || page || !['home','market','portfolio'].includes(route()) || !V.quotes.some(q=>q.status==='SIM')) return;
  ticking=true;
  try {
    const r=await api('quotes'); if (!r.result?.quotes) return;
    const old=new Map(V.quotes.map(q=>[q.symbol,q])); V.quotes=r.result.quotes;
    livePatch(old);
    if (order?.stage==='edit' && $id('est')) $id('est').innerHTML=estimate(order.k);
    const k=stockArg(); if (k) liveCandle(k);
  } finally { ticking=false; }
}
/* The newest candle of the open price chart follows the price. A new bar, or a price beyond the drawn range,
   fetches the chart again (about every 15 minutes on 1D). */
function liveCandle(k) {
  const key=`pc:${k}:${chartRange}`, e=store[key], pts=e?.value?.points, q=quote(k), fig=document.querySelector(`[data-slot="${key}"] .pchart`);
  if (!pts || pts.length<2 || !q.price || !q.asOf || q.asOf<=pts.at(-1).t) return;
  const last=pts.at(-1), from=pts.at(-2).t;
  if (q.asOf-from > BAR_MS[chartRange]) { forget(key); fetchSlot(key); return; }
  Object.assign(last, {t:q.asOf, c:q.price, h:Math.max(last.h,q.price), l:Math.min(last.l,q.price)});
  if (fig && !Charts.live(fig, {...last})) { const el=fig.closest('[data-slot]'); el.innerHTML=slotHTML(el.dataset.kind, key, e.value); }
}
/* Achievements section opened or closed: remember it (toggle does not bubble, so listen while capturing). */
document.addEventListener('toggle', e => {
  if (e.target.id!=='achSec' || !V) return; const open=e.target.open;
  try { localStorage.setItem('tq-ach-open', open?'1':'0'); } catch {}
  if (V.prefs?.achOpen===open) return; V.prefs={...(V.prefs||{}), achOpen:open}; api('prefs',{achOpen:open});
}, true);
setInterval(tick, TICK_MS);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
/* Every 30 seconds the account view and the other charts are refreshed too, still without redrawing the page. */
setInterval(async () => {
  if (!V || document.hidden || page || !['home','market','portfolio'].includes(route())) return;
  if (order?.stage==='review' || resetAsk) return;
  const r=await api('state'); if (!r.view) return;
  const old=new Map(V.quotes.map(q=>[q.symbol,q])); V=r.view; livePatch(old);
  forget('c:'); forget('p:'); hydrate($id('main'));
}, 30000);
function examCount() { const n=page.r.questions.length, a=Object.keys(page.ans||{}).length; return `<p class="exam-count" id="examCount" aria-live="polite"><b>${a} of ${n}</b> answered${a<n?` · ${n-a} to go`:' · ready to submit'}</p>`; }
/* Choosing an answer: the exam remembers it across redraws; the knowledge check's lock-in button becomes active. */
document.addEventListener('change', e => {
  const t=e.target; if (t.id==='msec') { msec=t.value; const el=$id('mlist'); if (el) el.innerHTML=marketRows(); return; }
  if (t.type!=='radio') return;
  if (page?.type==='exam' && /^q\d+$/.test(t.name)) { const j=+t.name.slice(1); (page.ans||(page.ans={}))[j]=t.value;
    const c=t.closest('.card'); c.classList.remove('missing'); c.querySelector('.miss-note')?.remove(); $id('examCount').outerHTML=examCount(); }
  if (page?.type==='quiz' && t.name==='q') document.querySelector('[data-a="quizAnswer"]')?.setAttribute('aria-disabled','false');
});
async function verifyFromLink() {
  const [h0,tok]=hashParts(); if (h0!=='verify' || !tok) return;
  const r=await api('verifyConfirm',{token:tok});
  history.replaceState(null,'','#profile');
  if (r.error) say(r.error,'err'); else say('Your email is confirmed.','ok');
  const s=await api('state'); if (s.view) V=s.view;
}
addEventListener('hashchange', async () => { if (hashParts()[0]==='verify') { await verifyFromLink(); render(); } });
(async () => { if (!local) { const c=await api('config'); DEMO=c.result?.demo ? c.result : null; demoBar(); }
  await verifyFromLink(); const r=await api('state'); if (r.view) { V=r.view; await fromHash(); } render(); })();

/* Browser errors are reported (signed in only) with the message and the screen name, never the address, which can
   hold a one-time reset link. At most 5 per visit. */
let errorsSent=0;
const reportError = m => { if (!V || local || errorsSent>=5) return; errorsSent++; api('clientError',{msg:String(m||'unknown').slice(0,300), screen:hashParts()[0]||'home'}).catch(()=>{}); };
addEventListener('error', e => reportError(e.message));
addEventListener('unhandledrejection', e => reportError(e.reason?.message || e.reason));
