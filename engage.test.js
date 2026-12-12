/* Daily missions, weekly challenges and Market of the Day. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const T0 = Date.parse('2026-12-14T12:00:00Z');   // a Monday
const at = d => T0 + d*TQ.DAY;
const passLesson = (s, i, now) => {
  for (let k=0;k<TQ.lessonSteps(TQ.LESSONS[i]);k++) TQ.act(s,'lessonStep',{i,at:k},{now});
  const r = TQ.act(s,'quizStart',{i},{now});
  return TQ.act(s,'quizSubmit',{i, answers:r.questions.map(q=>({id:q.id, answer:TQ.LESSONS[i].quiz.find(x=>x.id===q.id).o[0]}))},{now});
};
const solveDrill = (s, kind, now) => { TQ.act(s,'drillStart',{kind},{now}); return TQ.act(s,'drillSubmit',{answer:String(s.drill.answer)},{now}); };

test('three daily missions, chosen from the day, each with progress, XP and a claimed flag', () => {
  const s = TQ.fresh(), day = '2026-12-14', m = TQ.missions(s, day);
  assert.equal(m.length, 3); assert.equal(m[0].id, 'learn');
  for (const x of m) { assert.equal(typeof x.text, 'string'); assert.deepEqual(x.progress, [0, x.need]); assert.equal(x.done, false); assert.equal(x.claimed, false); assert.equal(x.xp, TQ.MISSION_XP); }
  assert.deepEqual(TQ.missions(s, day), m, 'the same day always gives the same missions');
  const days = Array.from({length:7}, (_,k)=>TQ.missions(s, new Date(at(k)).toISOString().slice(0,10)).map(x=>x.id).join());
  assert.ok(new Set(days).size >= 3, 'missions rotate across the week');
});

test('a mission is claimed once for its XP, only after it is done, and nothing is awarded automatically', () => {
  const s = TQ.fresh(), now = at(0);
  assert.match(TQ.act(s,'claimMission',{id:'learn'},{now}).error, /Finish the mission/);
  const xp0 = s.xp; passLesson(s, 0, now); assert.equal(s.xp - xp0, 20, 'passing gives only the lesson XP');
  const v = TQ.view(s, now, 0); assert.equal(v.missions[0].done, true); assert.equal(v.missions[0].claimed, false);
  const r = TQ.act(s,'claimMission',{id:'learn'},{now}); assert.ok(!r.error); assert.equal(r.reward.xp, TQ.MISSION_XP);
  assert.match(TQ.act(s,'claimMission',{id:'learn'},{now}).error, /already claimed/);
  assert.equal(TQ.view(s, now, 0).missions[0].claimed, true);
  assert.match(TQ.act(s,'claimMission',{id:'nope'},{now}).error, /not one of today/);
  /* Tomorrow brings fresh missions; yesterday's claim does not carry over and nothing is taken away. */
  const xp = s.xp; assert.equal(TQ.view(s, at(1), 0).missions[0].claimed, false); assert.equal(s.xp, xp);
});

test('trades, drills and Market of the Day answers count toward missions', () => {
  const s = TQ.fresh(), now = at(0), day = '2026-12-14';
  solveDrill(s, 'pe', now); solveDrill(s, 'pe', now); solveDrill(s, 'eps', now);
  TQ.act(s,'buy',{k:TQ.COMPANIES[0].k, qty:1},{now, price:10});
  const q = TQ.motd(s, day); TQ.act(s,'motdAnswer',{answer:q.options[0]},{now});
  for (const m of TQ.missions(s, day)) if (['drills3','trade','motd','learn'].includes(m.id) || m.drill) assert.equal(m.done, m.id!=='learn' && (m.id!=='drill:'+m.drill || ['pe','eps'].includes(m.drill)), m.id);
  assert.equal(s.dayx.trades, 1); assert.equal(s.dayx.motd, 1);
  const w = s.weeks[TQ.weekKey(day)]; assert.equal(w.drills, 3); assert.equal(w.trades, 1); assert.equal(w.motd, 1); assert.equal(w.days, 1);
});

test('weekly challenge: Monday reset, progress kept in history, claimed once, no penalty for a missed week', () => {
  assert.equal(TQ.weekKey('2026-12-14'), '2026-12-14'); assert.equal(TQ.weekKey('2026-12-20'), '2026-12-14'); assert.equal(TQ.weekKey('2026-12-21'), '2026-12-21');
  const s = TQ.fresh(); let wk = TQ.weekly(s, '2026-12-14');
  assert.deepEqual(wk.progress, [0, wk.need]); assert.equal(wk.xp, TQ.WEEKLY_XP); assert.equal(wk.ends, '2026-12-20');
  assert.match(TQ.act(s,'claimWeekly',{},{now:at(0)}).error, /Finish this week/);
  /* Meet whichever challenge this week has. */
  const kinds = {lessons5:()=>{ for (let i=0;i<5;i++) passLesson(s,i,at(0)); }, days4:()=>{ for (let d=0;d<4;d++) solveDrill(s,'pe',at(d)); },
    drills10:()=>{ for (let k=0;k<10;k++) solveDrill(s,'pe',at(0)); }, motd3:()=>{ for (let d=0;d<3;d++) TQ.act(s,'motdAnswer',{answer:TQ.motd(s,new Date(at(d)).toISOString().slice(0,10)).options[0]},{now:at(d)}); },
    challenge2:()=>{ for (let k=0;k<2;k++) s.weeks[TQ.weekKey('2026-12-14')].challenges++; }};
  kinds[wk.id](); const now = at(4);
  wk = TQ.weekly(s, '2026-12-18'); assert.equal(wk.done, true);
  const xp = s.xp, r = TQ.act(s,'claimWeekly',{},{now}); assert.ok(!r.error); assert.equal(s.xp - xp, TQ.WEEKLY_XP);
  assert.match(TQ.act(s,'claimWeekly',{},{now}).error, /already claimed/);
  assert.ok(TQ.view(s, now, 0).achievements.find(a=>a.id==='weekly1').done);
  /* Two weeks later: a new challenge, last week's win in the history, the missed week costs nothing. */
  const later = TQ.weekly(s, '2026-12-28');
  assert.equal(later.claimed, false); assert.equal(later.wins, 1); assert.ok(later.history.some(h=>h.week==='2026-12-14' && h.claimed));
  assert.equal(s.xp, xp + TQ.WEEKLY_XP);
});

test('weekly history is capped so the record stays small', () => {
  const s = TQ.fresh();
  for (let w=0; w<40; w++) solveDrill(s, 'pe', at(w*7));
  assert.ok(Object.keys(s.weeks).length <= 26);
});

test('Market of the Day: a labelled concept from a sourced lesson, one answer a day, answer hidden until answered', () => {
  const s = TQ.fresh(), day = '2026-12-14', m = TQ.motd(s, day);
  assert.equal(m.label, 'Concept'); assert.ok(TQ.LESSONS[m.lesson]); assert.ok(m.source && /^https:\/\//.test(m.source.url));
  assert.equal(m.options.length, 4); assert.equal(m.answer, null); assert.ok(m.takeaway.length > 20);
  assert.deepEqual(TQ.motd(s, day), m, 'the same item all day');
  assert.notEqual(TQ.motd(s, '2026-12-15').question, m.question, 'a new item the next day');
  assert.match(TQ.act(s,'motdAnswer',{answer:'not an option'},{now:at(0)}).error, /not one of the options/);
  const r = TQ.act(s,'motdAnswer',{answer:m.options[1]},{now:at(0)});
  assert.equal(typeof r.ok, 'boolean'); assert.ok(m.options.includes(r.correct)); assert.ok(r.why);
  assert.equal(s.xp, 0, 'answering gives no XP on its own; the mission reward is claimed separately');
  assert.match(TQ.act(s,'motdAnswer',{answer:m.options[0]},{now:at(0)}).error, /already answered/);
  assert.equal(TQ.motd(s, day).answer.chosen, m.options[1]);
  const v = TQ.view(s, at(0), 0); assert.equal(v.motd.answer.chosen, m.options[1]); assert.ok(!('motdLog' in v) && !('weeks' in v));
});

test('the skip-test badge is hidden unless already earned', () => {
  const s = TQ.fresh(); assert.ok(!TQ.view(s, at(0), 0).achievements.some(a=>a.id==='testout'));
  const old = TQ.migrate({skipped:[], earned:{testout:'2026-01-01'}});
  assert.ok(TQ.view(old, at(0), 0).achievements.some(a=>a.id==='testout' && a.done));
});

test('Market of the Day explains why the topic matters and lists every source its lesson cites', () => {
  const s = TQ.fresh(), m = TQ.motd(s, '2026-12-12'), l = TQ.LESSONS[m.lesson];
  assert.equal(m.why, l.intro); assert.ok(m.why.length > 40);
  assert.equal(m.sources.length, l.sources.length);
  assert.ok(m.sources.every(x => /^https:\/\//.test(x.url) && x.by && x.title));
});
