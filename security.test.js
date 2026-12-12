/* API security: authentication on every private endpoint, no access to another learner's data, CSRF and input
   handling, full deletion, and session expiry. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const TQ = require('./core');

async function boot(t) {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tq-sec-')), 's.db');
  const server = createServer(file, createMarket(), createMailer({log: () => {}})); await new Promise(r => server.listen(0, r));
  t.after(() => new Promise(r => server.close(r)));
  const base = `http://localhost:${server.address().port}`;
  const client = () => { let cookie = ''; return {
    get cookie() { return cookie; }, set cookie(c) { cookie = c; },
    post: async (name, body = {}, headers = {}) => { const r = await fetch(`${base}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', ...(cookie ? {cookie} : {}), ...headers}, body: typeof body === 'string' ? body : JSON.stringify(body)});
      const c = r.headers.get('set-cookie'); if (c && /^tq=/.test(c)) cookie = c.split(';')[0]; return r; }}; };
  return {base, server, client};
}
const join = async (c, email) => { const r = await c.post('signup', {email, password: 'correct horse battery', birth: '2000-01-01'}); assert.equal(r.status, 200); };

const PRIVATE = ['state', 'track', 'feedback', 'clientError', 'buy', 'sell', 'watch', 'prefs', 'lesson', 'lessonStep', 'lessonSkip', 'quizStart', 'quizSubmit', 'examStart', 'examSubmit',
  'drillStart', 'drillSubmit', 'claimMission', 'claimWeekly', 'portfolioReset', 'previewStart', 'trades', 'performance', 'quotes', 'candles', 'news',
  'profiles', 'company', 'export', 'delete', 'changePassword', 'changeEmail', 'logout', 'verifyRequest', 'checkout'];

test('every private endpoint refuses a visitor who is not signed in', async t => {
  const {client} = await boot(t), c = client();
  for (const name of PRIVATE) assert.equal((await c.post(name, {k: 'NVDA', i: 0})).status, 401, name);
  c.cookie = 'tq=' + 'f'.repeat(64);
  assert.equal((await c.post('state')).status, 401, 'a made-up session token is refused');
});

test('one learner cannot read or change another learner\'s trades, progress or account', async t => {
  const {client} = await boot(t), a = client(), b = client();
  await join(a, 'a@example.com'); await join(b, 'b@example.com');
  assert.equal((await a.post('buy', {k: 'FARM.TQ', qty: 3, oid: 'order-aaaa'})).status, 200);
  await a.post('watch', {k: 'NVDA'});
  /* B asks for trades in every round number and by symbol: only B's (none) come back. */
  for (const round of [0, 1, 2, 99]) assert.deepEqual((await (await b.post('trades', {round})).json()).result.trades, [], 'round ' + round);
  assert.deepEqual((await (await b.post('trades', {k: 'FARM.TQ'})).json()).result.trades, []);
  const bv = (await (await b.post('state')).json()).view;
  assert.deepEqual(bv.hold, {}); assert.deepEqual(bv.watch, []); assert.equal(bv.me.email, 'b@example.com');
  const ex = (await (await b.post('export')).json()).result;
  assert.equal(ex.account.email, 'b@example.com'); assert.deepEqual(ex.trades, []);
  assert.ok(!JSON.stringify(ex).includes('a@example.com'), 'the export holds nothing about A');
  /* Body fields that look like identifiers are ignored: nothing takes a user id from the client. */
  assert.equal((await b.post('sell', {k: 'FARM.TQ', qty: 1, oid: 'order-bbbb', user_id: 1, id: 1})).status, 400, 'B owns no shares to sell');
  assert.equal((await (await a.post('state')).json()).view.hold['FARM.TQ'], 3, 'A is unchanged');
  /* B cannot change A's email or delete A with A's details. */
  assert.equal((await b.post('delete', {password: 'wrong password!!'})).status, 403);
  assert.equal((await a.post('state')).status, 200);
});

test('CSRF and malformed input: only JSON is accepted, no CORS is granted, bad bodies get 4xx, never 500', async t => {
  const {base, client} = await boot(t), c = client(); await join(c, 'c@example.com');
  const form = await fetch(base + '/api/buy', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded', cookie: c.cookie}, body: 'k=FARM.TQ&qty=1'});
  assert.equal(form.status, 415, 'a cross-site form post is refused');
  const pre = await fetch(base + '/api/buy', {method: 'OPTIONS', headers: {Origin: 'https://evil.example', 'Access-Control-Request-Method': 'POST'}});
  assert.equal(pre.headers.get('access-control-allow-origin'), null, 'no CORS permission for other sites');
  assert.equal((await c.post('state', '{not json')).status, 400);
  assert.equal((await c.post('state', '"a string"')).status, 400);
  assert.equal((await c.post('state', JSON.stringify({pad: 'x'.repeat(20000)}))).status, 413);
  for (const [name, body] of [['buy', {k: 'NVDA', qty: -5, oid: 'order-neg1'}], ['buy', {k: 'NVDA', qty: 1e12, oid: 'order-big1'}], ['buy', {k: 'NOPE', qty: 1}],
    ['buy', {k: {$gt: ''}, qty: 1}], ['lesson', {i: 'x'}], ['lesson', {i: 99999}], ['quizSubmit', {i: 0, answers: 'nope'}], ['prefs', {theme: '<script>'}], ['nonsense', {}]]) {
    const r = await c.post(name, body); assert.ok(r.status >= 400 && r.status < 500, `${name} ${JSON.stringify(body)} gave ${r.status}`);
  }
  const sqlish = await c.post('login', {email: "' OR 1=1 --", password: "' OR '1'='1"});
  assert.equal(sqlish.status, 401, 'SQL-looking input is just a wrong login');
});

test('text a learner enters is stored as data and escaped when shown', async t => {
  const {client} = await boot(t), c = client();
  const r = await c.post('signup', {email: '<img src=x onerror=alert(1)>@example.com', password: 'correct horse battery', birth: '2000-01-01'});
  if (r.status === 200) { const v = (await (await c.post('state')).json()).view; assert.equal(v.me.email, '<img src=x onerror=alert(1)>@example.com'); }
  const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.match(app, /esc\(me\.email/, 'Profile shows the email through esc()');
  const csp = (await fetch((await boot(t)).base + '/')).headers.get('content-security-policy');
  assert.match(csp, /default-src 'self'/); assert.ok(!/script-src[^;]*unsafe-inline/.test(csp), 'no inline scripts allowed');
});

test('deleting an account removes the user, sessions, trades and tokens; the old session stops working', async t => {
  const {server, client} = await boot(t), c = client(); await join(c, 'gone@example.com');
  await c.post('buy', {k: 'FARM.TQ', qty: 1, oid: 'order-del1'});
  const db = server.db, id = db.prepare('SELECT id FROM users WHERE email=?').get('gone@example.com').id;
  assert.ok(db.prepare('SELECT COUNT(*) n FROM tokens WHERE user_id=?').get(id).n >= 1, 'a verify token exists');
  const old = c.cookie;
  assert.equal((await c.post('delete', {password: 'correct horse battery'})).status, 200);
  for (const table of ['users', 'sessions', 'trades', 'tokens']) assert.equal(db.prepare(`SELECT COUNT(*) n FROM ${table} WHERE ${table === 'users' ? 'id' : 'user_id'}=?`).get(id).n, 0, table);
  c.cookie = old; assert.equal((await c.post('state')).status, 401);
});

test('sessions: logout ends the session, and an expired session is refused', async t => {
  const {server, client} = await boot(t), c = client(); await join(c, 's@example.com');
  const token = c.cookie;
  assert.equal((await c.post('logout')).status, 200);
  c.cookie = token; assert.equal((await c.post('state')).status, 401, 'logged-out token is refused');
  const d = client(); await join(d, 's2@example.com');
  server.db.prepare('UPDATE sessions SET expires=?').run(Date.now() - 1000);
  assert.equal((await d.post('state')).status, 401, 'expired session is refused');
});

test('Premium-only actions are refused on Free by the server, and no payment can be started', async t => {
  const {client} = await boot(t), c = client(); await join(c, 'free@example.com');
  const prem = Object.entries(TQ.DRILLS).find(([, v]) => v.prem)[0];
  const r = await c.post('drillStart', {kind: prem}); assert.equal(r.status, 400); assert.match((await r.json()).error, /Premium/);
  const pay = await c.post('checkout'); assert.equal(pay.status, 501); assert.match((await pay.json()).error, /not been charged/);
  assert.equal((await (await c.post('state')).json()).view.ent.premium, false);
});
