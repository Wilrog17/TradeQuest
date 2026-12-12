/* Closed-beta infrastructure: privacy-conscious analytics, feedback and bug reports, browser error reports, and the
   protected admin dashboard. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const {markTest} = require('./tools/admin');
const AN = require('./analytics');

const TOKEN = 'admin-secret-for-tests-0123456789abcdef';
async function boot(t, {withAdmin = true} = {}) {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tq-beta-')), 'b.db');
  const was = process.env.ADMIN_TOKEN; if (withAdmin) process.env.ADMIN_TOKEN = TOKEN; else delete process.env.ADMIN_TOKEN;
  const server = createServer(file, createMarket(), createMailer({log: () => {}})); await new Promise(r => server.listen(0, r));
  if (was === undefined) delete process.env.ADMIN_TOKEN; else process.env.ADMIN_TOKEN = was;
  t.after(() => new Promise(r => server.close(r)));
  const base = `http://localhost:${server.address().port}`;
  const client = () => { let cookie = ''; return {
    get cookie() { return cookie; },
    post: async (name, body = {}, headers = {}) => { const r = await fetch(`${base}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', ...(cookie ? {cookie} : {}), ...headers}, body: JSON.stringify(body)});
      const c = r.headers.get('set-cookie'); if (c && /^tq=/.test(c)) cookie = c.split(';')[0]; return r; }}; };
  const admin = (name, body = {}, token = TOKEN) => fetch(`${base}/api/admin/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-Admin-Token': token}, body: JSON.stringify(body)});
  return {base, server, file, client, admin};
}
const join = async (c, email) => assert.equal((await c.post('signup', {email, password: 'correct horse battery', birth: '2000-01-01'})).status, 200);

test('admin API: off without ADMIN_TOKEN, refuses learners, visitors and wrong tokens, works with the token', async t => {
  const off = await boot(t, {withAdmin: false});
  assert.equal((await off.admin('summary')).status, 404, 'no token configured: the dashboard does not exist');
  const {client, admin, base} = await boot(t), c = client(); await join(c, 'learner@example.com');
  assert.equal((await c.post('admin/summary')).status, 403, 'a signed-in learner is refused');
  assert.equal((await fetch(base + '/api/admin/summary', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'})).status, 403, 'a visitor is refused');
  assert.equal((await admin('summary', {}, 'wrong-token-wrong-token-wrong')).status, 403);
  const ok = await admin('summary'); assert.equal(ok.status, 200);
  const page = await fetch(base + '/admin'); assert.equal(page.status, 200);
  assert.equal(page.headers.get('cache-control'), 'no-store'); assert.match(page.headers.get('x-robots-tag'), /noindex/);
  assert.match(page.headers.get('content-security-policy'), /default-src 'self'/);
});

test('admin: repeated wrong tokens from one address are rate limited', async t => {
  const {admin} = await boot(t);
  for (let i = 0; i < 20; i++) assert.equal((await admin('summary', {}, 'nope-nope-nope-nope-nope-' + i)).status, 403);
  assert.equal((await admin('summary', {}, 'nope-nope-nope-nope-nope-x')).status, 429);
});

test('analytics count accounts, not people: no IP, device or address is stored; test accounts are left out', async t => {
  const {client, admin, server, file} = await boot(t);
  const a = client(), b = client(), tester = client();
  await join(a, 'a@example.com'); await join(b, 'b@example.com'); await join(tester, 'qa@example.com');
  { const db = new DatabaseSync(file); markTest(db, 'qa@example.com', true); db.close(); }
  await a.post('buy', {k: 'FARM.TQ', qty: 1, oid: 'order-an01'}); await tester.post('buy', {k: 'FARM.TQ', qty: 1, oid: 'order-an02'});
  await a.post('track', {event: 'view_plans'}); await a.post('track', {event: 'view_plans'}); await a.post('track', {event: 'made_up_event'});
  await a.post('lesson', {i: 0});
  const s = (await (await admin('summary')).json()).result;
  assert.equal(s.users.total, 2, 'the test account is excluded'); assert.equal(s.users.testAccounts, 1);
  assert.equal(s.activity.dau, 2); assert.equal(s.trading.trades30d, 1, 'the test account\'s trade is excluded');
  assert.equal(s.premiumInterest.viewedPlans30d, 1, 'an account viewing Plans twice counts once');
  assert.equal(s.features30d.lesson_open, 1);
  assert.ok(!('made_up_event' in s.features30d));
  const names = server.db.prepare('SELECT DISTINCT name FROM seen').all().map(r => r.name);
  assert.ok(!names.includes('made_up_event'), 'unknown browser events are not stored');
  const cols = server.db.prepare('PRAGMA table_info(seen)').all().map(c => c.name);
  assert.deepEqual(cols.sort(), ['day', 'name', 'user_id'], 'seen holds only account, day and event name');
});

test('feedback and bug reports: validated, rate limited, shown to the admin by account number only, exported and deleted with the account', async t => {
  const {client, admin, server} = await boot(t), c = client(); await join(c, 'fb@example.com');
  assert.equal((await c.post('feedback', {kind: 'rant', text: 'hello'})).status, 400);
  assert.equal((await c.post('feedback', {kind: 'bug', text: ''})).status, 400);
  assert.equal((await c.post('feedback', {kind: 'bug', text: 'x'.repeat(2001)})).status, 400);
  const xss = '<img src=x onerror=alert(1)> chart froze';
  assert.equal((await c.post('feedback', {kind: 'bug', text: xss, screen: 'market', ref: 'abcdef012345', rating: 3})).status, 200);
  for (let i = 0; i < 4; i++) await c.post('feedback', {kind: 'idea', text: 'idea ' + i});
  assert.equal((await c.post('feedback', {kind: 'idea', text: 'one too many'})).status, 429);
  const list = (await (await admin('feedback')).json()).result.feedback;
  assert.equal(list.length, 5); const bug = list.find(f => f.kind === 'bug');
  assert.equal(bug.text, xss, 'stored as plain data; the admin page escapes it'); assert.equal(bug.screen, 'market'); assert.equal(bug.ref, 'abcdef012345');
  assert.ok(!JSON.stringify(list).includes('fb@example.com'), 'no email in the admin list');
  assert.equal((await admin('feedbackStatus', {id: bug.id, status: 'fixed'})).status, 200);
  const adminJs = fs.readFileSync(path.join(__dirname, 'admin.js'), 'utf8'); assert.match(adminJs, /esc\(r\.text\)/);
  const ex = (await (await c.post('export')).json()).result; assert.equal(ex.feedback.length, 5);
  assert.equal((await c.post('delete', {password: 'correct horse battery'})).status, 200);
  assert.equal(server.db.prepare('SELECT COUNT(*) n FROM feedback').get().n, 0, 'feedback goes with the account');
  assert.equal(server.db.prepare('SELECT COUNT(*) n FROM seen').get().n, 0, 'activity goes with the account');
});

test('browser error reports: need a session, strip tokens, keep only the screen name, are rate limited', async t => {
  const {client, server, base} = await boot(t), c = client(); await join(c, 'err@example.com');
  const anon = await fetch(base + '/api/clientError', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({msg: 'x'})});
  assert.equal(anon.status, 401);
  const write = process.stderr.write; process.stderr.write = () => true;
  try {
    await c.post('clientError', {msg: 'TypeError at #reset/' + 'a'.repeat(64) + ' for sam.lee@example.com', screen: 'learn'});
    for (let i = 0; i < 25; i++) await c.post('clientError', {msg: 'spam ' + i, screen: 'learn'});
  } finally { process.stderr.write = write; }
  const rows = server.db.prepare("SELECT route, msg FROM errors WHERE source='client'").all();
  assert.equal(rows.length, 20, 'capped at 20 in 10 minutes'); assert.ok(!rows[0].msg.includes('a'.repeat(32)), 'the token is removed'); assert.ok(!rows[0].msg.includes('@') && rows[0].msg.includes('[email]'), 'the email is removed'); assert.equal(rows[0].route, '#learn');
});

test('the summary works on an empty database and has every section the dashboard shows', () => {
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE users(id INTEGER PRIMARY KEY, created INTEGER, state TEXT, is_test INTEGER DEFAULT 0); CREATE TABLE seen(user_id, day, name);
    CREATE TABLE trades(user_id, t); CREATE TABLE feedback(kind); CREATE TABLE errors(id INTEGER PRIMARY KEY, t, route, msg, source, rid);`);
  const s = AN.summary(db, Date.now());
  for (const k of ['users', 'activity', 'retention', 'onboarding', 'learning', 'trading', 'premiumInterest', 'features30d', 'feedback', 'errors']) assert.ok(k in s, k);
  assert.equal(s.retention.day7.rate, null, 'no cohort yet');
});

test('owner stats work on a database from before the beta tables existed, keeping every row', () => {
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE, state TEXT, created INTEGER, verified INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE trades(id INTEGER PRIMARY KEY, user_id INTEGER, t INTEGER);
    INSERT INTO users(email, state, created) VALUES ('old@example.test', '{}', ${Date.now()});`);
  AN.schema(db); AN.schema(db);
  const s = AN.summary(db, Date.now());
  assert.equal(s.users.total, 1, 'the existing account is kept and counted');
  assert.equal(markTest(db, 'old@example.test', true), 'old@example.test');
  assert.equal(AN.summary(db, Date.now()).users.testAccounts, 1);
});
