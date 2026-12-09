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
let V=null, msg='', page=null, authMode='signup', drill=null;
const money = n => '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const date = t => new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const $id = x => document.getElementById(x);
const route = () => ['home','learn','market','portfolio','profile','plans'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
const cleared = i => V.done.includes(i) || V.passed.includes(i) || V.skipped.includes(Math.floor(i/100));
const note = () => msg ? `<div class="note" role="status">${msg}</div>` : '';
const quote = k => V.quotes.find(q=>q.symbol===k) || {symbol:k, error:'No quote'};
const priceText = q => q.error && !q.price ? 'Price unavailable' : money(q.price);
const sourceLine = q => q.error && !q.price ? `<span class="down">${q.error}</span>` :
  `<span class="badge ${q.status.toLowerCase()}">${q.status}</span> ${q.currency}, ${q.provider}, ${q.asOf?'updated '+new Date(q.asOf).toLocaleString('en-US'):'fixed sample that never updates'}${q.stale?' <span class="down">(cached: '+q.error+')</span>':''}`;
const holdings = () => V.companies.filter(c=>V.hold[c.k]).map(c=>{ const q=quote(c.k); return {...c, q, n:V.hold[c.k], val:q.price?V.hold[c.k]*q.price:null}; });
const totalValue = h => h.some(x=>x.val===null) ? null : V.cash+h.reduce((a,x)=>a+x.val,0);
const bar = (n,of) => `<div class="bar"><i style="width:${Math.min(100,n/of*100)}%"></i></div>`;
const nextLesson = () => { const f=V.frontier, lt=V.lessonTitles[Math.floor(f/10)]; return f<800 ? (lt ? `${V.units[Math.floor(f/10)]}: ${lt[f%10]}` : `${V.units[Math.floor(f/10)]}, lesson ${f%10+1}`) : null; };
const radios = (name, opts) => opts.map(o=>`<label class="q"><input type="radio" name="${name}" value="${o.replace(/"/g,'&quot;')}">${o}</label>`).join('');
const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
const back = '<button class="btn alt" data-a="back">Back to lessons</button>';
const LEVEL = {F:'Foundational', A:'Applied', N:'Analytical'};

const views = {
home() {
  const g=V.goal, c=V.career, f=V.frontier, h=holdings(), t=totalValue(h), recent=V.achievements.filter(a=>a.done).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3);
  const watched=V.watch.length?V.watch:[];
  return `${note()}<section class="hero"><div><p class="eyebrow">${c.ranks[c.level]}</p><h1>Welcome back</h1><p class="mut">Level ${1+Math.floor(V.xp/100)}, ${V.xp} XP</p>
    ${nextLesson()?`<button class="btn" data-a="continue">Continue learning</button><p class="mut">Next: ${nextLesson()}${V.written.includes(f)?'':' (not written yet)'}</p>`:''}</div>
    <div class="ring" style="--p:${Math.min(1,g.count/g.target)}" role="img" aria-label="Daily goal ${g.count} of ${g.target}"><b>${Math.min(g.count,g.target)}/${g.target}</b><span>daily goal</span></div></section>
  <div class="dash">
    <section class="card"><h3>Today’s missions</h3>${V.missions.map(m=>`<div class="line"><span>${m.done?'<b class="up">✓</b>':'○'} ${m.text}</span>${m.done?'':m.drill?`<button class="btn alt sm" data-a="drill" data-v="${m.drill}">Start</button>`:'<button class="btn alt sm" data-a="continue">Start</button>'}</div>`).join('')}</section>
    <section class="card"><h3>Career path</h3><ol class="ladder">${c.ranks.map((r,i)=>`<li class="${i<c.level?'past':i===c.level?'now':''}">${r}</li>`).join('')}</ol><p class="mut">${c.next}</p></section>
    <section class="card wide"><div class="row sp"><h3>Market overview</h3><a class="up" href="#market">Open markets</a></div><div class="tiles">${V.companies.slice(0,4).map(x=>{const q=quote(x.k);return `<div><b>${x.k}</b> <span>${priceText(q)}</span>${q.change===undefined?'':`<span class="${q.change<0?'down':'up'}"> ${q.change<0?'▼':'▲'} ${Math.abs(q.changePct).toFixed(2)}%</span>`}${Charts.spark(x.h)}</div>`}).join('')}</div><p class="mut">${sourceLine(quote(V.companies[0].k))}. These are made-up practice companies.</p></section>
    <section class="card"><h3>Virtual portfolio</h3><div class="price">${t===null?'Unavailable':money(t)}</div><p class="mut">Simulated. Cash ${money(V.cash)}, ${h.length} holding${h.length===1?'':'s'}.</p><a class="up" href="#portfolio">View portfolio</a></section>
    <section class="card"><h3>Watchlist</h3>${watched.length?watched.map(k=>`<div class="line"><b>${k}</b><span>${priceText(quote(k))} <span class="badge ${(quote(k).status||'').toLowerCase()}">${quote(k).status||''}</span></span></div>`).join(''):'<p class="mut">Star a company in Markets to follow it here.</p>'}</section>
    <section class="card wide"><h3>Recent achievements</h3>${recent.length?`<div class="row">${recent.map(a=>`<span class="chip">★ ${a.name}</span>`).join('')}</div>`:'<p class="mut">Finish a lesson or a drill to earn your first.</p>'}</section>
  </div>
  <p class="mut">Not built yet: Analyst Desk, weekly research challenges, and earnings and economic events.</p>`;
},
learn() {
  if (page?.type==='drill') return `${back}<h1 style="margin-top:14px">${page.r.title} drill</h1>${note()}<form class="card" id="drillForm"><p>${page.r.q}</p>${page.done?`<p class="${page.done.correct?'up':'down'}">${page.done.correct?'Correct, +5 XP.':'Not quite.'}</p><p>${page.done.how}</p><button type="button" class="btn" data-a="drill" data-v="${page.r.kind}">Another one</button>`:'<div class="row"><input id="drillAnswer" inputmode="decimal" aria-label="Your answer" autocomplete="off"><button class="btn">Check</button></div>'}</form><p class="mut">Drill numbers are made up for practice.</p>`;
  if (page?.type==='lesson') { const {i,r}=page;
    if (r.placeholder) return `${back}<h1 style="margin-top:14px">${V.units[Math.floor(i/10)]}: ${V.kinds[i%10]}</h1>${note()}<div class="card"><p>This lesson has not been written yet. Moving past it earns no XP and does not count as learning.</p><button class="btn alt" data-a="passOver">Move to the next lesson</button></div>`;
    const l=r.lesson, n=V.quizRule;
    return `${back}<p class="eyebrow" style="margin-top:14px">Unit ${Math.floor(i/10)+1}, lesson ${i%10+1} · ${l.level} · about ${l.minutes} minutes</p><h1>${l.title}</h1>${note()}${LessonView.render(l)}
    <div class="card cta"><h3>Ready to check what you learned?</h3><p>The quiz draws ${n.size} questions at random from a bank of ${l.quizBank}. Pass with ${n.pass} of ${n.size}. You answer one question at a time and see the explanation right after each one.${r.best?` Your best score so far: ${r.best.best}/${n.size}.`:''}</p><button class="btn" data-a="quiz">Take the quiz</button></div>`; }
  if (page?.type==='quiz') { const r=page.r.rule, j=page.idx||0, q=page.r.questions[j], fb=page.fb;
    const title=V.lessonTitles[Math.floor(page.i/10)][page.i%10];
    return `${back}<p class="eyebrow" style="margin-top:14px"><span class="tag">QUIZ</span> One attempt per question</p><h1>${title}: quiz</h1><p class="mut">Question ${j+1} of ${r.size}. Pass with ${r.pass}. You answer once, then the right answer and the explanation appear. Questions are drawn at random from the lesson’s bank.</p>${note()}
    <div class="card"><div class="row sp"><h3>${q.q}</h3><span class="tag">${LEVEL[q.level]}</span></div>
    ${fb ? q.options.map(o=>`<div class="q ${o===fb.correct?'right':o===fb.chosen?'wrong':'plain'}">${o===fb.correct?'✓ ':o===fb.chosen?'✗ ':''}${o}</div>`).join('') : radios('q',q.options)}
    ${fb ? `<p class="fb ${fb.ok?'up':'down'}"><b>${fb.ok?'Correct.':'Not correct.'}</b> ${fb.ok?'':`The right answer is: <b>${fb.correct}</b>. `}${fb.why}</p><button class="btn" data-a="quizNext">${fb.final?'See your result':'Next question'}</button>` : `<button class="btn" data-a="quizAnswer">Lock in answer</button>`}</div>`; }
  if (page?.type==='exam' && page.r.questions) { const r=page.r.rule;
    return `${back}<p class="eyebrow" style="margin-top:14px"><span class="tag">UNIT EXAM</span> One attempt per sitting. No answers until you submit.</p><h1>Unit exam: ${V.units[page.u]}</h1><p class="mut">${r.size} questions. Pass with ${r.pass}. The exam covers all ten lessons. You will see your score and the explanations for any questions you miss after you submit. If you do not pass, a new sitting gives you a fresh set.</p>${note()}${page.r.questions.map((q,j)=>`<div class="card"><div class="row sp"><h3>${j+1}. ${q.q}</h3><span class="tag">${LEVEL[q.level]}</span></div>${radios('q'+j,q.options)}</div>`).join('')}<button class="btn" data-a="examSubmit">Submit exam</button>`; }
  if (page?.type==='result') { const {kind,r}=page, ex=kind==='exam';
    return `${back}<h1 style="margin-top:14px">${r.passed?'Passed':'Not passed yet'}: ${r.score} of ${r.total}</h1><p>${r.passed?(ex?'Unit exam passed, +50 XP the first time.':'Lesson complete, +20 XP the first time.'):`You need ${r.pass}. Read the explanations, review the lesson, and try again. You will get a fresh set of questions.`}</p>
    <div class="row" style="margin:12px 0">${r.passed?(!ex&&page.i<799?'<button class="btn" data-a="nextLesson">Next lesson</button>':''):`<button class="btn" data-a="${ex?'exam':'quiz'}" data-v="${ex?page.u:''}">Try again</button>`}${ex?'':'<button class="btn alt" data-a="lessonAgain">Review the lesson</button>'}</div>
    ${r.review.map((x,j)=>`<div class="card ${x.ok?'right':'wrong'}"><div class="row sp"><b>${j+1}. ${x.ok?'✓ Correct':'✗ Incorrect'}</b><span class="tag">${LEVEL[x.level]}</span></div><p>${x.q}</p><p class="mut">Your answer: ${x.chosen===null?'none':x.chosen}</p>${x.ok?'':`<p>Correct answer: <b>${x.correct}</b></p><p class="why">${x.why}</p>`}</div>`).join('')}`; }
  if (page?.type==='exam') return `${back}<h1 style="margin-top:14px">Exam: ${V.units[page.u]}</h1>${note()}<div class="card"><h3>${page.r.q}</h3>${radios('ex',page.r.options)}<button class="btn" data-a="examSubmitOld">Submit</button></div>`;
  if (page?.type==='skip') return `${back}<h1 style="margin-top:14px">Skip test: ${V.courses[page.r.course]}</h1><p>Get ${V.passMark} of 10 right to skip this course. You can still open its lessons later.</p>${note()}${page.r.questions.map((q,j)=>`<div class="card"><h3>${j+1}. ${q.q}</h3>${radios('s'+j,q.options)}</div>`).join('')}<button class="btn" data-a="skipSubmit">Submit test</button>`;
  const f=V.frontier, n=V.done.length, cur=Math.min(Math.floor(f/100),7);
  return `<h1>Learn</h1>${note()}<div class="card"><h3>Calculation drills</h3><div class="row">${V.drillKinds.map(([k,t])=>`<button class="btn alt sm" data-a="drill" data-v="${k}">${t}</button>`).join('')}</div></div><div class="card"><div class="row sp"><b>${V.xp} XP</b><span class="mut">${n} lessons completed</span></div><div class="bar"><i style="width:${n/8}%"></i></div>
  ${f<800?`<div class="row" style="margin-top:12px"><button class="btn" data-a="open" data-v="${f}">Continue: ${nextLesson()}</button><button class="btn alt" data-a="skip">Take a test to skip ahead</button></div>`:'<p>You have reached the end of the lessons.</p>'}</div>
  ${V.courses.map((c,ci)=>`<h2>${c}${V.skipped.includes(ci)?' <span class="tag">SKIPPED BY TEST</span>':''}</h2>${V.units.slice(ci*10,ci*10+10).map((t,j)=>{
    const u=ci*10+j, ids=V.kinds.map((_,l)=>u*10+l), d=ids.filter(cleared).length, open=d>0||ids.includes(f);
    if (!open) return `<div class="card locked">🔒 Unit ${u+1}: ${t}</div>`;
    return `<details class="card" data-u="${u}" ${ids.includes(f)&&ci===cur?'open':''}><summary>Unit ${u+1}: ${t} <span class="mut">${d}/10</span> ${V.lessonTitles[u]?'<span class="tag">FULL LESSONS</span>':''}</summary><div class="row" style="margin-top:10px">${ids.map((i,l)=>`<button class="btn alt" data-a="open" data-v="${i}" ${cleared(i)||i===f?'':'disabled'}>${V.done.includes(i)?'✓ ':cleared(i)||i===f?'':'🔒 '}${l+1}. ${(V.lessonTitles[u]||V.kinds)[l]}</button>`).join('')}<button class="btn" data-a="exam" data-v="${u}" ${d===10?'':'disabled'}>${V.exams.includes(u)?'✓ Exam passed':'Unit exam'}</button></div></details>`;
  }).join('')}`).join('')}`;
},
market() { return `<h1>Markets</h1><p class="mut">Made-up practice companies. Real companies arrive once a licensed data provider is connected.</p>${note()}<div class="grid">${V.companies.map(c=>{const q=quote(c.k);return `<div class="card"><div class="row sp"><b>${c.k}</b><button class="btn alt sm" data-a="watch" data-v="${c.k}">${V.watch.includes(c.k)?'★ Watching':'☆ Watch'}</button></div><div class="mut">${c.n}, ${c.sec}</div>${Charts.line(c.h,{label:c.k+' 30-day sample prices'})}<div class="row sp"><b>${priceText(q)}</b><span class="row"><button class="btn sm" data-a="buy" data-v="${c.k}" ${q.error?'disabled':''}>Buy 1</button><button class="btn alt sm" data-a="sell" data-v="${c.k}" ${V.hold[c.k]&&!q.error?'':'disabled'}>Sell 1</button></span></div><p class="mut">${sourceLine(q)}</p></div>`}).join('')}</div>`; },
portfolio() {
  const h=holdings(), t=totalValue(h), g=t===null?null:Math.round((t-10000)*100)/100;
  const sec={}; h.forEach(x=>sec[x.sec]=(sec[x.sec]||0)+(x.val||0));
  return `<h1>Portfolio</h1><div class="card"><div class="price">${t===null?'Value unavailable':money(t)}</div>${g===null?'':`<div class="${g<0?'down':'up'}">${g<0?'−':'+'}${money(Math.abs(g))} since start</div>`}<div class="mut">Simulated. Virtual cash ${money(V.cash)}. Paper results do not predict real investment results.</div></div>
  <div class="card scroll">${h.length?`<table><tr><th>Stock</th><th>Shares</th><th>Value</th><th>Quote</th></tr>${h.map(x=>`<tr><td>${x.k}</td><td>${x.n}</td><td>${x.val===null?'Unavailable':money(x.val)}</td><td class="mut">${sourceLine(x.q)}</td></tr>`).join('')}</table>`:'No holdings yet. <a class="up" href="#market">Make a practice trade</a>.'}</div>
  ${t===null?'':`<div class="grid"><div class="card"><h3>Asset allocation</h3>${Charts.shares([['Cash',V.cash],...h.map(x=>[x.k,x.val])])}</div><div class="card"><h3>Sector exposure</h3>${h.length?Charts.shares(Object.entries(sec)):'<p class="mut">Appears after your first trade.</p>'}</div></div>`}`;
},
profile() {
  return `<h1>Profile</h1>${note()}<div class="card"><p class="eyebrow">${V.career.ranks[V.career.level]}</p><b>Level ${1+Math.floor(V.xp/100)}</b>, ${V.xp} XP<div class="mut">${V.done.length} lessons, ${V.exams.length} exams, ${V.drills} drills, ${V.trades} practice trades</div></div><h2>Achievements</h2><div class="grid">${V.achievements.map(a=>`<div class="card ${a.done?'best':''}"><h3>${a.name}</h3><div class="mut">${a.done?'Earned'+(a.date?' '+a.date:''):'Not yet'}</div></div>`).join('')}</div>
  <h2>Account</h2><div class="row">${local?'<button class="foot" data-a="reset">Reset the model</button>':'<button class="foot" data-a="logout">Log out</button><button class="foot" data-a="delete">Delete account</button>'}<a class="foot" href="#plans">Subscription</a></div>`;
},
plans() {
  const card=(name,price,terms)=>`<div class="card"><h3>${name}</h3><div class="price">${price}</div><div class="mut">${terms}</div></div>`;
  return `<h1>Subscription</h1><p>You are on TradeQuest Free. All lessons and exams are included, with no ads.</p><div class="grid plans">${card('Free','$0','Forever. All 80 units, lessons, exams, simulated trading, watchlists, basic analytics, XP and achievements.')}${card('Plus Monthly','$4.99','per month. Not on sale yet.')}${card('Plus Annual','$39.99','per year. Not on sale yet.')}</div>
  <p class="mut">Plus is planned to add an AI tutor, advanced analysis and modeling tools, custom learning paths, extra research challenges and detailed reports. If you are under 18, a parent or guardian will need to make any purchase.</p>`;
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
  nav.innerHTML='<div class="brand">TradeQuest</div>'+[['home','Home','⌂'],['learn','Learn','▤'],['market','Markets','↗'],['portfolio','Portfolio','◔'],['profile','Profile','◉']].map(([k,t,i])=>`<a href="#${k}" ${k===r?'aria-current="page"':''}><span aria-hidden="true">${i}</span>${t}</a>`).join('');
  const was=[...m.querySelectorAll('details[open]')].map(d=>d.dataset.u);
  m.innerHTML=views[r]();
  was.forEach(u=>m.querySelector(`details[data-u="${u}"]`)?.setAttribute('open',''));
  if (page?.type==='lesson' && page.r.lesson) LessonView.init(m, V);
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
function toLearn() { if (route()!=='learn') history.pushState(null,'','#learn'); scrollTo(0,0); }
document.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id==='drillForm') {
    msg=''; const r=await call('drillSubmit',{answer:$id('drillAnswer').value});
    if (r) page.done=r;
    render(); return;
  }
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
  else if (a==='continue') { if (V.frontier<800) { await openLesson(V.frontier); toLearn(); } }
  else if (a==='check') { await openLesson(V.done[0] ?? 0); toLearn(); }
  else if (a==='drill') { const r=await call('drillStart',{kind:v}); if (r) { page={type:'drill',r}; toLearn(); } }
  else if (a==='passOver') { const {i}=page; if (await call('passOver',{i})) { page=null; if (i<799) await openLesson(i+1); } }
  else if (a==='quiz') { const i=page.i; const r=await call('quizStart',{i}); if (r) { page={type:'quiz',i,r}; scrollTo(0,0); } }
  else if (a==='quizAnswer') {
    const q=page.r.questions[page.idx||0], ans=picked('q');
    if (ans===undefined) msg='Choose an answer first. You only get one attempt on a quiz question.';
    else { msg=''; const r=await call('quizAnswer',{i:page.i,id:q.id,answer:ans}); if (r) { page.fb={...r}; if (r.final) page.final=r.final; } }
  }
  else if (a==='quizNext') {
    if (page.final) page={type:'result',kind:'quiz',i:page.i,r:page.final};
    else { page.idx=(page.idx||0)+1; page.fb=null; }
    scrollTo(0,0);
  }
  else if (a==='examSubmit') {
    const answers=page.r.questions.map((q,j)=>({id:q.id, answer:picked('q'+j)??null}));
    if (answers.some(x=>x.answer===null)) { msg=`Answer all ${answers.length} questions, then submit.`; }
    else { const r=await call(a,{u:page.u,answers}); if (r) { page={type:'result',kind:'exam',i:page.i,u:page.u,r}; scrollTo(0,0); } }
  }
  else if (a==='lessonAgain') await openLesson(page.i);
  else if (a==='nextLesson') await openLesson(page.i+1);
  else if (a==='skip') { const r=await call('skipStart'); if (r) { page={type:'skip',r}; scrollTo(0,0); } }
  else if (a==='skipSubmit') {
    const answers=page.r.questions.map((_,j)=>picked('s'+j));
    if (answers.includes(undefined)) { b.textContent='Answer all 10, then submit'; return; }
    const r=await call('skipSubmit',{course:page.r.course,answers});
    if (r) { page=null; msg=r.passed?`You scored ${r.score}/10. Course skipped.`:`You scored ${r.score}/10, so starting here is the right fit. Complete one more lesson to retake the test.`; scrollTo(0,0); }
  }
  else if (a==='exam') { const u=+(v||page.u); const r=await call('examStart',{u}); if (r) { page={type:'exam',u,r}; scrollTo(0,0); } }
  else if (a==='examSubmitOld') {
    const r=await call('examSubmit',{u:page.u,answer:picked('ex')});
    if (r) { if (r.passed) { page=null; msg='Exam passed.'; } else msg='Not yet. Try again.'; }
  }
  else if (a==='delete' && !b.dataset.sure) { b.dataset.sure=1; b.textContent='Tap again to delete everything'; return; }
  else if (a==='logout' || a==='delete') { if (await call(a)) { V=null; page=null; authMode='login'; } }
  else await call(a, {k:v});
  render();
});
addEventListener('hashchange', () => { msg=''; page=null; render(); scrollTo(0,0); });
(async () => { const r=await api('state'); if (r.view) V=r.view; render(); })();
