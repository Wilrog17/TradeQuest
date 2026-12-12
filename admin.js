/* Admin dashboard. Every value from the server is escaped before it is shown: feedback is free text from learners. */
(() => {
  let token = '';
  const $ = id => document.getElementById(id), out = $('out');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pct = v => v === null || v === undefined ? '—' : (v * 100).toFixed(1) + '%';
  const api = async (name, body = {}) => { const r = await fetch('/api/admin/' + name, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-Admin-Token': token}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Request failed (' + r.status + ')'); return j.result; };
  const tile = (label, v, sub = '') => `<div class="cstat"><span class="cs-n">${esc(v)}</span><span class="cs-l">${esc(label)}</span><span class="mut cs-s">${esc(sub)}</span></div>`;
  /* The wrapper scrolls sideways on phones, so it takes keyboard focus and is named for screen readers. */
  const table = (rows, cols, label = 'Table') => `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${esc(label)}"><table class="tbl"><thead><tr>${cols.map(c => `<th>${esc(c[0])}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}" class="mut">None yet.</td></tr>`}</tbody></table></div>`;
  const when = t => esc(new Date(t).toLocaleString());
  async function load() {
    const [s, f] = await Promise.all([api('summary'), api('feedback')]);
    const L = s.learning;
    out.innerHTML = `<p class="mut">As of ${when(s.asOf)}. ${esc(s.note)}</p>
    <h2>Users</h2><div class="cstat-grid">${tile('Accounts', s.users.total, `${s.users.testAccounts} test accounts excluded`)}${tile('New in 7 days', s.users.signups7d)}${tile('New in 30 days', s.users.signups30d)}${tile('Onboarding: started lesson 1', s.onboarding.completed, `${s.onboarding.skipped} chose “Got it” instead, of ${s.onboarding.of}`)}</div>
    <h2>Activity</h2><div class="cstat-grid">${tile('Active today', s.activity.dau)}${tile('Active, 7 days', s.activity.wau)}${tile('Active, 30 days', s.activity.mau)}${tile('Came back next day', pct(s.retention.day1.rate), `${s.retention.day1.returned} of ${s.retention.day1.cohort}`)}${tile('Came back within 7 days', pct(s.retention.day7.rate), `${s.retention.day7.returned} of ${s.retention.day7.cohort}`)}</div>
    <h2>Learning</h2><div class="cstat-grid">${tile('Started a lesson', L.learnersStarted, 'learners')}${tile('Passed a lesson', L.learnersPassedOne, 'learners')}${tile('Lessons passed', L.lessonsPassedTotal, 'in total')}${tile('Lessons skipped', L.lessonsSkippedTotal)}${tile('Unit exams passed', L.examsPassedTotal)}${tile('Finished Unit 1', L.completedUnit1, 'learners')}${tile('Average completion', pct(L.averageCompletion), 'of 800 lessons')}${tile('Took a quiz', L.quizTakers30d, 'last 30 days')}</div>
    <h2>Simulated trading and Premium interest</h2><div class="cstat-grid">${tile('Simulated trades', s.trading.trades30d, 'last 30 days')}${tile('Traders', s.trading.traders30d, 'last 30 days')}${tile('Viewed Plans', s.premiumInterest.viewedPlans30d, 'learners, 30 days')}${tile('Hit a Premium lock', s.premiumInterest.hitLockedFeature30d, 'learners, 30 days')}${tile('Started preview', s.premiumInterest.startedPreview30d, 'learners, 30 days')}</div>
    <h2>Features used (learners, last 30 days)</h2>${table(Object.entries(s.features30d).sort((a, b) => b[1] - a[1]), [['Feature', r => esc(r[0])], ['Learners', r => esc(r[1])]], 'Features used')}
    <h2>Errors</h2><p class="mut">${esc(s.errors.server7d)} server and ${esc(s.errors.client7d)} browser errors in the last 7 days.</p>${table(s.errors.latest, [['When', r => when(r.t)], ['Source', r => esc(r.source)], ['Where', r => esc(r.route)], ['Message', r => esc(r.msg)], ['Reference', r => esc(r.rid)]], 'Recent errors')}
    <h2>Feedback and bug reports</h2>${table(f.feedback, [['When', r => when(r.t)], ['Kind', r => esc(r.kind) + (r.test ? ' <span class="tag">TEST</span>' : '')], ['Account', r => '#' + esc(r.account)], ['Screen', r => esc(r.screen || '')], ['Rating', r => esc(r.rating || '')], ['Text', r => `<span class="fb-text">${esc(r.text)}</span>${r.ref ? `<br><span class="mut">Ref ${esc(r.ref)}</span>` : ''}`],
      ['Status', r => `<select data-id="${esc(r.id)}" aria-label="Status of feedback ${esc(r.id)}">${['new', 'seen', 'fixed', 'wontfix'].map(x => `<option${x === r.status ? ' selected' : ''}>${x}</option>`).join('')}</select>`]], 'Feedback and bug reports')}
    <p><button class="btn alt" id="reload" type="button">Refresh</button></p>`;
  }
  $('tok').addEventListener('submit', async e => { e.preventDefault(); token = $('token').value.trim(); $('token').value = '';
    try { await load(); $('tok').hidden = true; } catch (err) { token = ''; out.innerHTML = `<div class="note err" role="alert">${esc(err.message)}</div>`; } });
  document.addEventListener('click', e => { if (e.target.id === 'reload') load().catch(err => { out.insertAdjacentHTML('afterbegin', `<div class="note err" role="alert">${esc(err.message)}</div>`); }); });
  document.addEventListener('change', async e => { const id = e.target.dataset?.id; if (!id) return; try { await api('feedbackStatus', {id: +id, status: e.target.value}); } catch (err) { alert(err.message); } });
})();
