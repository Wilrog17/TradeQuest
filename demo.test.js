/* Public portfolio demo (DEMO_MODE=1): private sandboxes per visitor, demonstration data made through the app's own
   rules, no email-and-password accounts, cleanup after the time limit, and limits that protect the free host. */
const test = require('node:test'), assert = require('node:assert');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const {seedDemo} = require('./demo');
const TQ = require('./core');

function withEnv(t, vars) {
  const old = Object.fromEntries(Object.keys(vars).map(k => [k, process.env[k]]));
  Object.assign(process.env, vars);
  t.after(() => { for (const [k, v] of Object.entries(old)) v === undefined ? delete process.env[k] : process.env[k] = v; });
}
async function boot(t, env = {DEMO_MODE: '1'}) {
  withEnv(t, env);
  const server = createServer(':memory:', createMarket(), createMailer({log: () => {}})); await new Promise(r => server.listen(0, r));
  t.after(() => new Promise(r => server.listening ? server.close(r) : r()));
  const base = `http://localhost:${server.address().port}`;
  /* A visitor: a separate cookie jar, optionally a separate network address (TRUST_PROXY is off here, so all share one). */
  const visitor = () => { let cookie = '';
    const post = async (name, body = {}) => { const r = await fetch(`${base}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', ...(cookie ? {cookie} : {})}, body: JSON.stringify(body)});
      const c = r.headers.get('set-cookie'); if (c && /^tq=/.test(c)) cookie = c.split(';')[0]; return {status: r.status, ...(await r.json())}; };
    return {post, get cookie() { return cookie; }, set cookie(c) { cookie = c; }}; };
  return {server, base, visitor};
}

test('demo mode is off by default: config says so and demoStart does not exist', async t => {
  const {visitor} = await boot(t, {DEMO_MODE: ''});
  const v = visitor();
  assert.deepEqual((await v.post('config')).result, {demo: false});
  assert.equal((await v.post('demoStart')).status, 404);
  /* Real sign-up still works when the demo is off. */
  assert.equal((await v.post('signup', {email: 'real@example.com', password: 'correct horse battery', birth: '2000-01-01'})).status, 200);
});

test('a demo sandbox opens with one click and starts with demonstration data from the real rules', async t => {
  const {visitor, server} = await boot(t);
  const v = visitor();
  const cfg = (await v.post('config')).result;
  assert.equal(cfg.demo, true); assert.equal(cfg.demoHours, 24);
  const r = await v.post('demoStart');
  assert.equal(r.status, 200);
  assert.ok(v.cookie, 'a session cookie was set');
  assert.equal(r.view.me.demo, true); assert.equal(r.view.me.demoHours, 24);
  assert.deepEqual(r.view.done, [0, 1, 2], 'three lessons passed through their real knowledge checks');
  assert.ok(Object.keys(r.view.hold).length >= 2, 'a small simulated portfolio');
  const trades = (await v.post('trades', {limit: 50})).result.trades;
  assert.ok(trades.length >= 3);
  /* The stored trade rows agree with the state: replaying them from the starting cash gives today's cash. */
  const row = server.db.prepare('SELECT state, adult_on, demo, is_test FROM users').get();
  const st = JSON.parse(row.state);
  assert.equal(trades[0].cash, st.cash, 'the newest trade row carries the current cash');
  assert.equal(row.adult_on, ''); assert.equal(row.demo, 1); assert.equal(row.is_test, 1, 'left out of beta analytics');
  /* Simulated trading works in the sandbox. */
  const buy = await v.post('buy', {k: 'MSFT', qty: 1, oid: 'demo-order-1'});
  assert.equal(buy.status, 200, buy.error); assert.equal(buy.result.trade.side, 'buy');
  /* Lessons beyond the seeded ones open as usual. */
  assert.equal((await v.post('lesson', {i: 3})).status, 200);
  const perf = await v.post('performance', {range: '1W'});
  assert.equal(perf.status, 200); assert.ok(perf.result.points.length > 1);
});

test('two visitors get separate sandboxes and cannot see or change each other’s data', async t => {
  const {visitor} = await boot(t);
  const a = visitor(), b = visitor();
  await a.post('demoStart'); await b.post('demoStart');
  assert.notEqual(a.cookie, b.cookie);
  const ea = (await a.post('export')).result, eb = (await b.post('export')).result;
  assert.notEqual(ea.account.email, eb.account.email);
  await a.post('buy', {k: 'AAPL', qty: 1, oid: 'only-a-0001'});
  const ta = (await a.post('trades', {limit: 50})).result.trades, tb = (await b.post('trades', {limit: 50})).result.trades;
  assert.equal(ta.length, tb.length + 1, 'A’s trade is not in B’s history');
  assert.equal((await b.post('export')).result.trades.length, tb.length);
  /* Ending A's demo deletes A only. */
  assert.equal((await a.post('logout')).status, 200);
  assert.equal((await a.post('state')).status, 401);
  assert.equal((await b.post('state')).status, 200);
});

test('email-and-password account routes are turned off in demo mode', async t => {
  const {visitor} = await boot(t);
  const v = visitor();
  for (const name of ['signup', 'login', 'resetRequest', 'resetConfirm', 'verifyConfirm']) {
    const r = await v.post(name, {email: 'x@example.com', password: 'correct horse battery', birth: '2000-01-01', token: 'abc'});
    assert.equal(r.status, 403, name); assert.match(r.error, /demo/);
  }
  await v.post('demoStart');
  for (const name of ['changeEmail', 'changePassword', 'verifyRequest']) assert.equal((await v.post(name, {email: 'y@example.com', password: 'x', current: 'x'})).status, 403, name);
  /* A sandbox has no password, so deleting it needs none. */
  assert.equal((await v.post('delete', {})).status, 200);
  assert.equal((await v.post('state')).status, 401);
});

test('sandboxes older than the time limit are deleted with their trades and sessions; real accounts are kept', async t => {
  const {visitor, server} = await boot(t, {DEMO_MODE: '1', DEMO_TTL_HOURS: '2'});
  const old = visitor(), fresh = visitor();
  await old.post('demoStart');
  const db = server.db;
  /* A real account in the same database (for example, one made before demo mode was turned on) is never purged. */
  db.prepare("INSERT INTO users(email,salt,hash,adult_on,state,created) VALUES('real@example.com',x'00',x'00','',?,0)").run(JSON.stringify(TQ.fresh(0)));
  db.prepare('UPDATE users SET created=? WHERE demo=1').run(Date.now() - 3 * 36e5);
  await fresh.post('demoStart'); // a new sandbox runs the cleanup first
  assert.equal(db.prepare('SELECT COUNT(*) n FROM users WHERE demo=1').get().n, 1);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM users WHERE email='real@example.com'").get().n, 1, 'real account kept');
  const oldId = db.prepare('SELECT MIN(id) id FROM users WHERE demo=1').get().id;
  assert.equal(db.prepare('SELECT COUNT(*) n FROM trades WHERE user_id<?').get(oldId).n, 0, 'old sandbox trades deleted');
  assert.equal(db.prepare('SELECT COUNT(*) n FROM sessions WHERE user_id<?').get(oldId).n, 0, 'old sandbox sessions deleted');
  const stale = await old.post('state');
  assert.equal(stale.status, 401, 'an expired sandbox cookie just asks for a new demo');
});

test('the free host is protected: a cap on the number of live sandboxes', async t => {
  const {visitor} = await boot(t, {DEMO_MODE: '1', DEMO_MAX_SANDBOXES: '2'});
  assert.equal((await visitor().post('demoStart')).status, 200);
  assert.equal((await visitor().post('demoStart')).status, 200);
  const third = await visitor().post('demoStart');
  assert.equal(third.status, 503); assert.match(third.error, /busy/);
});

test('demo sandboxes are rate limited per network address', async t => {
  const {visitor} = await boot(t);
  let last;
  for (let i = 0; i < 21; i++) last = await visitor().post('demoStart');
  assert.equal(last.status, 429);
});

test('the demonstration data is consistent on its own: trades replay to the stored cash and holdings', () => {
  const m = createMarket(), now = Date.now();
  const {state, trades} = seedDemo(now, {priceAt: (k, t) => m.priceAt(k, t)});
  let cash = 1000; const hold = {};
  for (const x of trades) { cash = Math.round((cash + (x.side === 'buy' ? -x.total : x.total)) * 100) / 100; hold[x.k] = (hold[x.k] || 0) + (x.side === 'buy' ? x.qty : -x.qty); }
  assert.equal(cash, state.cash);
  for (const k of Object.keys(hold)) if (!hold[k]) delete hold[k];
  assert.deepEqual(hold, state.hold);
  assert.ok(trades.every(x => x.t < now), 'all demonstration trades are in the past');
  /* Without historical prices (a live-data provider) it still works, at current prices. */
  const live = seedDemo(now, {current: () => 50});
  assert.ok(live.trades.length >= 3);
});
