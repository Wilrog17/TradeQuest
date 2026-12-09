/* UI. Talks to the server, or to the in-browser stand-in (window.TQ_LOCAL) in the clickable model. */
const local = window.TQ_LOCAL;
async function api(name, body={}) {
  if (local) return local(name, body);
  try {
    const r = await fetch('/api/'+name, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
    return {status:r.status, ...await r.json()};
  } catch { return {error:'Cannot reach TradeQuest. Check your connection.'}; }
}
let V=null, msg='', page=null, authMode='signup';
const money = n => '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const date = t => new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const $id = x => document.getElementById(x);
const route = () => ['learn','market','portfolio','profile','plans'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'learn';
const cleared = i => V.done.includes(i) || V.skipped.includes(Math.floor(i/100));
const note = () => msg ? `<div class="note" role="status">${msg}</div>` : '';
const spark = h => { const lo=Math.min(...h), hi=Math.max(...h); return `<svg viewBox="0 0 120 32" width="120" height="32" aria-label="30-day price"><polyline fill="none" stroke="${h.at(-1)>=h[0]?'#2fd48f':'#ff7d7d'}" stroke-width="1.5" points="${h.map((v,i)=>`${i*120/29},${30-(v-lo)/(hi-lo||1)*28}`).join(' ')}"/></svg>`; };
const radios = (name, opts) => opts.map(o=>`<label class="q"><input type="radio" name="${name}" value="${o.replace(/"/g,'&quot;')}">${o}</label>`).join('');
const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
const back = '<button class="btn alt" data-a="back">Back to lessons</button>';

const views = {
learn() {
  if (page?.type==='lesson') { const {i,r}=page;
    return `${back}<h1 style="margin-top:14px">${V.units[Math.floor(i/10)]}: ${V.kinds[i%10]}</h1>${note()}<div class="card">${
      r.placeholder ? `<p>This lesson has not been written yet.</p><button class="btn" data-a="complete">${cleared(i)?'Next lesson':'Mark placeholder complete'}</button>`
      : `<p>${r.text}</p><h3>${r.q}</h3>${radios('ans',r.options)}<button class="btn" data-a="complete">Check answer</button>`}</div>`; }
  if (page?.type==='skip') return `${back}<h1 style="margin-top:14px">Skip test: ${V.courses[page.r.course]}</h1><p>Get ${V.passMark} of 10 right to skip this course. You can still open its lessons later.</p>${note()}${page.r.questions.map((q,j)=>`<div class="card"><h3>${j+1}. ${q.q}</h3>${radios('s'+j,q.options)}</div>`).join('')}<button class="btn" data-a="skipSubmit">Submit test</button>`;
  if (page?.type==='exam') return `${back}<h1 style="margin-top:14px">Exam: ${V.units[page.u]}</h1>${note()}<div class="card"><h3>${page.r.q}</h3>${radios('ex',page.r.options)}<button class="btn" data-a="examSubmit">Submit</button></div>`;
  const f=V.frontier, n=V.done.length, cur=Math.min(Math.floor(f/100),7);
  return `<h1>Learn</h1>${note()}<div class="card"><div class="row sp"><b>${V.xp} XP</b><span class="mut">${n} lessons completed</span></div><div class="bar"><i style="width:${f/8}%"></i></div>
  ${f<800?`<div class="row" style="margin-top:12px"><button class="btn" data-a="open" data-v="${f}">Continue: ${V.units[Math.floor(f/10)]}, lesson ${f%10+1}</button><button class="btn alt" data-a="skip">Take a test to skip ahead</button></div>`:'<p>You have finished every lesson.</p>'}</div>
  ${V.courses.map((c,ci)=>`<h2>${c}${V.skipped.includes(ci)?' <span class="tag">SKIPPED BY TEST</span>':''}</h2>${V.units.slice(ci*10,ci*10+10).map((t,j)=>{
    const u=ci*10+j, ids=V.kinds.map((_,l)=>u*10+l), d=ids.filter(cleared).length, open=d>0||ids.includes(f);
    if (!open) return `<div class="card locked">🔒 Unit ${u+1}: ${t}</div>`;
    return `<details class="card" data-u="${u}" ${ids.includes(f)&&ci===cur?'open':''}><summary>Unit ${u+1}: ${t} <span class="mut">${d}/10</span></summary><div class="row" style="margin-top:10px">${ids.map((i,l)=>`<button class="btn alt" data-a="open" data-v="${i}" ${cleared(i)||i===f?'':'disabled'}>${V.done.includes(i)?'✓ ':cleared(i)||i===f?'':'🔒 '}${l+1}. ${V.kinds[l]}</button>`).join('')}<button class="btn" data-a="exam" data-v="${u}" ${d===10?'':'disabled'}>${V.exams.includes(u)?'✓ Exam passed':'Unit exam'}</button></div></details>`;
  }).join('')}`).join('')}`;
},
market() { return `<h1>Market</h1><p class="mut">Made-up companies with fixed practice prices.</p>${note()}<div class="grid">${V.companies.map(c=>`<div class="card"><div class="row sp"><b>${c.k}</b><button class="btn alt" data-a="watch" data-v="${c.k}">${V.watch.includes(c.k)?'★ Watching':'☆ Watch'}</button></div><div class="mut">${c.n}, ${c.sec}</div>${spark(c.h)}<div class="row sp"><b>${money(c.p)}</b><span class="row"><button class="btn" data-a="buy" data-v="${c.k}">Buy 1</button><button class="btn alt" data-a="sell" data-v="${c.k}" ${V.hold[c.k]?'':'disabled'}>Sell 1</button></span></div></div>`).join('')}</div>`; },
portfolio() {
  const h=V.companies.filter(c=>V.hold[c.k]).map(c=>({...c,q:V.hold[c.k],val:V.hold[c.k]*c.p})), t=V.cash+h.reduce((a,x)=>a+x.val,0), g=Math.round((t-10000)*100)/100;
  const sec={}; h.forEach(x=>sec[x.sec]=(sec[x.sec]||0)+x.val);
  return `<h1>Portfolio</h1><div class="card"><div class="price">${money(t)}</div><div class="${g<0?'down':'up'}">${g<0?'−':'+'}${money(Math.abs(g))} since start</div><div class="mut">Virtual cash ${money(V.cash)}. No real money.</div></div>
  <div class="card scroll">${h.length?`<table><tr><th>Stock</th><th>Shares</th><th>Value</th><th>Share of total</th></tr>${h.map(x=>`<tr><td>${x.k}</td><td>${x.q}</td><td>${money(x.val)}</td><td>${(x.val/t*100).toFixed(1)}%</td></tr>`).join('')}</table>`:'No holdings yet. <a class="up" href="#market">Make a practice trade</a>.'}</div>
  ${V.ent.plus&&h.length?`<h2>Sector mix</h2><div class="card"><ul>${Object.entries(sec).map(([k,v])=>`<li>${k}: ${(v/t*100).toFixed(1)}%</li>`).join('')}</ul></div>`:''}`;
},
profile() {
  const a=[['First lesson',V.done.length>0],['First trade',V.trades>0],['First exam passed',V.exams.length>0],['Three companies watched',V.watch.length>=3]];
  return `<h1>Profile</h1>${note()}<div class="card"><b>Level ${1+Math.floor(V.xp/100)}</b>, ${V.xp} XP<div class="mut">${V.done.length} lessons, ${V.exams.length} exams, ${V.trades} trades</div></div><h2>Achievements</h2><div class="grid">${a.map(([n,d])=>`<div class="card ${d?'best':''}"><h3>${n}</h3><div class="mut">${d?'Earned':'Not yet'}</div></div>`).join('')}</div>
  <h2>Account</h2><div class="row">${local?'<button class="foot" data-a="reset">Reset the model</button>':'<button class="foot" data-a="logout">Log out</button><button class="foot" data-a="delete">Delete account</button>'}<a class="foot" href="#plans">Subscription</a></div>`;
},
plans() {
  const s=V.sub, e=V.ent;
  const status={free:'You are on TradeQuest Free. All lessons and exams are included.',active:s&&`Plus ${s.plan} is active. Renews ${date(s.end)}.`,cancelled:s&&`Cancelled. Plus stays on until ${date(s.end)}.`,past_due:s&&`Renewal payment failed. Update payment by ${date(s.end+7*864e5)} to keep Plus.`,expired:'Your Plus plan ended. Your progress is saved.'}[e.state];
  const card=(name,price,terms,id)=>`<div class="card"><h3>${name}</h3><div class="price">${price}</div><div class="mut">${terms}</div>${id&&!e.plus?`<button class="btn alt" data-a="checkout" data-v="${id}">Choose ${id}</button>`:''}</div>`;
  return `<h1>Subscription</h1><p>${status}</p>${note()}<div class="grid plans">${card('Free','$0','Forever. All 80 units, 800 lessons, exams, simulated trading, watchlists, basic analytics, XP and achievements.')}${card('Plus Monthly','$4.99','per month, renews until cancelled','monthly')}${card('Plus Annual','$39.99','per year, renews until cancelled. Saves 33% over monthly.','annual')}</div>
  <p class="mut">Plus is planned to add an AI tutor, advanced analysis, detailed portfolio analytics, financial modeling, custom learning paths, advanced challenges, performance reports and company research tools. If you are under 18, a parent or guardian must make the purchase.</p>
  ${local?`${e.plus?`<div class="row">${s.cancel?'<button class="btn" data-a="sim" data-v="active">Resume renewal</button>':'<button class="btn alt" data-a="sim" data-v="cancelled">Cancel renewal</button>'}</div>`:''}<h2>Reviewer controls</h2><div class="note">Model only. These fake a subscription status. No payment happens.</div><div class="row">${['free','active','cancelled','past_due','expired'].map(v=>`<button class="btn alt" data-a="sim" data-v="${v}">${v.replace('_',' ')}</button>`).join('')}</div>`:''}`;
}
};

function render() {
  const m=$id('main'), nav=$id('nav');
  if (!V) {
    const up=authMode==='signup';
    nav.hidden=true;
    m.innerHTML=`<div class="brand">TradeQuest</div><h1>${up?'Create your account':'Log in'}</h1>${note()}<form class="card" id="auth" style="display:grid;gap:10px;max-width:360px"><label>Email<br><input id="email" type="email" required autocomplete="email"></label><label>Password<br><input id="pw" type="password" required autocomplete="${up?'new-password':'current-password'}"></label>${up?'<label>Date of birth<br><input id="birth" type="date" required></label>':''}<button class="btn">${up?'Sign up':'Log in'}</button></form><button class="foot" data-a="switch">${up?'I already have an account':'Create an account'}</button>`;
    return;
  }
  const r=route();
  nav.hidden=false;
  nav.innerHTML='<div class="brand">TradeQuest</div>'+['learn','market','portfolio','profile'].map(k=>`<a href="#${k}" ${k===r?'aria-current="page"':''}>${k[0].toUpperCase()+k.slice(1)}</a>`).join('');
  const was=[...m.querySelectorAll('details[open]')].map(d=>d.dataset.u);
  m.innerHTML=views[r]();
  was.forEach(u=>m.querySelector(`details[data-u="${u}"]`)?.setAttribute('open',''));
}
async function call(name, body) {
  const r=await api(name,body);
  if (r.view) V=r.view;
  if (r.status===401 && name!=='login') { V=null; page=null; }
  msg=r.error||'';
  return r.error ? null : r.result||{};
}
async function openLesson(i) {
  const r=await call('lesson',{i});
  if (r) { page={type:'lesson',i,r}; scrollTo(0,0); }
}
document.addEventListener('submit', async e => {
  e.preventDefault();
  await call(authMode, {email:$id('email').value, password:$id('pw').value, birth:$id('birth')?.value});
  if (V) { render(); return; }
  // Keep what was typed; only show the message.
  $id('main').querySelector('.note')?.remove();
  $id('auth').insertAdjacentHTML('beforebegin', note());
});
document.addEventListener('click', async e => {
  const b=e.target.closest('[data-a]'); if (!b) return;
  const {a,v}=b.dataset; msg='';
  if (a==='switch') authMode=authMode==='signup'?'login':'signup';
  else if (a==='back') page=null;
  else if (a==='open') await openLesson(+v);
  else if (a==='complete') {
    const {i,r}=page, answer=picked('ans');
    if (!r.placeholder && !answer) msg='Choose an answer first.';
    else { const x=await call('complete',{i,answer});
      if (x?.correct===false) msg='Not yet. Read it again and try another answer.';
      else if (x) { page=null; if (i<799) await openLesson(i+1); } }
  }
  else if (a==='skip') { const r=await call('skipStart'); if (r) { page={type:'skip',r}; scrollTo(0,0); } }
  else if (a==='skipSubmit') {
    const answers=page.r.questions.map((_,j)=>picked('s'+j));
    if (answers.includes(undefined)) { b.textContent='Answer all 10, then submit'; return; }
    const r=await call('skipSubmit',{course:page.r.course,answers});
    if (r) { page=null; msg=r.passed?`You scored ${r.score}/10. Course skipped.`:`You scored ${r.score}/10, so starting here is the right fit. Complete one more lesson to retake the test.`; scrollTo(0,0); }
  }
  else if (a==='exam') { const r=await call('examStart',{u:+v}); if (r) { page={type:'exam',u:+v,r}; scrollTo(0,0); } }
  else if (a==='examSubmit') {
    const r=await call('examSubmit',{u:page.u,answer:picked('ex')});
    if (r) { if (r.passed) { page=null; msg='Exam passed.'; } else msg='Not yet. Try again.'; }
  }
  else if (a==='delete' && !b.dataset.sure) { b.dataset.sure=1; b.textContent='Tap again to delete everything'; return; }
  else if (a==='logout' || a==='delete') { if (await call(a)) { V=null; page=null; authMode='login'; } }
  else await call(a, {k:v, plan:v, to:v});
  render();
});
addEventListener('hashchange', () => { msg=''; page=null; render(); scrollTo(0,0); });
(async () => { const r=await api('state'); if (r.view) V=r.view; render(); })();
