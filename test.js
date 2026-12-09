const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core'), {createServer} = require('./server');

test('lessons open one at a time', () => {
  const s = TQ.fresh();
  assert.ok(TQ.act(s,'lesson',{i:1}).error);
  assert.ok(TQ.act(s,'complete',{i:5}).error);
  assert.equal(TQ.act(s,'complete',{i:0,answer:'wrong'}).correct, false);
  TQ.act(s,'complete',{i:0,answer:TQ.Q[0][1]});
  assert.equal(TQ.frontier(s), 1);
  assert.ok(TQ.act(s,'examStart',{u:0}).error);
});
test('skip test needs 8 of 10, and a lesson before retrying', () => {
  const s = TQ.fresh(), right = TQ.Q.slice(0,10).map(q=>q[1]);
  const seven = right.map((a,i)=>i<7?a:'x');
  assert.equal(TQ.act(s,'skipSubmit',{course:0,answers:seven}).passed, false);
  assert.ok(TQ.act(s,'skipSubmit',{course:0,answers:right}).error);
  TQ.act(s,'complete',{i:0,answer:right[0]});
  assert.ok(TQ.act(s,'skipSubmit',{course:3,answers:right}).error);
  assert.equal(TQ.act(s,'skipSubmit',{course:0,answers:right}).passed, true);
  assert.equal(TQ.frontier(s), 100);
});
test('13th birthday boundary', () => {
  const now = Date.parse('2026-12-08T12:00:00Z');
  assert.equal(TQ.age('2013-12-08',now), 13);
  assert.equal(TQ.age('2013-12-09',now), 12);
  assert.equal(TQ.age('2013-02-30',now), null);
});
test('subscription states', () => {
  const now = 1e12, D = TQ.DAY, st = x => TQ.entitlement(x,now).state;
  assert.equal(st(null),'free');
  assert.equal(st({end:now+D}),'active');
  assert.equal(st({end:now+D,cancel:true}),'cancelled');
  assert.equal(st({end:now-D,pastDue:true}),'past_due');
  assert.equal(st({end:now-8*D,pastDue:true}),'expired');
});
test('accounts and saved progress', async t => {
  const server = createServer(':memory:'); await new Promise(r=>server.listen(0,r));
  t.after(()=>server.close());
  const call = async (name, body={}, cookie='') => {
    const r = await fetch(`http://localhost:${server.address().port}/api/${name}`,{method:'POST',headers:{'Content-Type':'application/json',cookie},body:JSON.stringify(body)});
    return {status:r.status, cookie:(r.headers.get('set-cookie')||'').split(';')[0], ...await r.json()};
  };
  const who = {email:'a@example.com', password:'long-enough-pw', birth:'2000-01-01'};
  assert.equal((await call('signup',{...who,birth:'2020-01-01'})).status, 403);
  const a = await call('signup',who); assert.equal(a.status, 200);
  assert.equal((await call('complete',{i:3},a.cookie)).status, 400);
  await call('complete',{i:0,answer:TQ.Q[0][1]},a.cookie);
  await call('logout',{},a.cookie);
  assert.equal((await call('state',{},a.cookie)).status, 401);
  const b = await call('login',who); assert.equal(b.view.xp, 20);
  assert.equal((await call('checkout',{},b.cookie)).status, 501);
  assert.equal((await call('state',{},b.cookie)).view.ent.plus, false);
  await call('delete',{},b.cookie);
  assert.equal((await call('login',who)).status, 401);
});
