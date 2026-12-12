/* Phase 6: release readiness. Headers, fonts, health check, persistent rate limits and backups. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const {backup} = require('./tools/backup');

const tmp = t => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-rel-')); t.after(() => fs.rmSync(d, {recursive: true, force: true})); return d; };
async function boot(t, file = ':memory:') {
  const server = createServer(file, createMarket(), createMailer({log: () => {}})); await new Promise(r => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  const stop = () => new Promise(r => server.close(r)); t.after(stop);
  const post = (name, body = {}, headers = {}) => fetch(`${base}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', ...headers}, body: JSON.stringify(body)});
  return {base, post, stop};
}

test('security headers on pages, API responses and errors; no third-party font hosts', async t => {
  const {base, post} = await boot(t);
  for (const r of [await fetch(base + '/'), await post('state'), await fetch(base + '/nope')]) {
    assert.equal(r.headers.get('x-frame-options'), 'DENY'); assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(r.headers.get('referrer-policy'), 'no-referrer'); assert.ok(r.headers.get('content-security-policy'));
    assert.equal(r.headers.get('strict-transport-security'), null, 'no HSTS over plain HTTP in development');
  }
  const html = await (await fetch(base + '/')).text(), css = await (await fetch(base + '/styles.css')).text();
  assert.ok(!/googleapis|gstatic/.test(html + css), 'fonts are self-hosted');
  const csp = (await fetch(base + '/')).headers.get('content-security-policy');
  assert.match(csp, /font-src 'self'/); assert.ok(!/googleapis|gstatic/.test(csp));
});
test('fonts are served with long caching and their licenses are in the repository', async t => {
  const {base} = await boot(t);
  const urls = [...fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8').matchAll(/url\((\/fonts\/[^)]+)\)/g)].map(m => m[1]);
  assert.ok(urls.length >= 6);
  for (const u of urls) { const r = await fetch(base + u); assert.equal(r.status, 200, u); assert.equal(r.headers.get('content-type'), 'font/woff2'); assert.match(r.headers.get('cache-control'), /immutable/); }
  assert.ok(fs.existsSync(path.join(__dirname, 'fonts/LICENSE-Inter.txt')) && fs.existsSync(path.join(__dirname, 'fonts/LICENSE-SpaceGrotesk.txt')));
  assert.equal((await fetch(base + '/fonts/../server.js')).status, 404);
});
test('health check answers GET /health', async t => {
  const {base} = await boot(t);
  const r = await fetch(base + '/health'); assert.equal(r.status, 200); assert.deepEqual(await r.json(), {ok: true});
});
test('failed-login limit per email survives a restart, and X-Forwarded-For is ignored unless TRUST_PROXY=1', async t => {
  const file = path.join(tmp(t), 'rl.db'), bad = {email: 'x@example.com', password: 'wrong-password'};
  let s = await boot(t, file);
  for (let i = 0; i < 10; i++) assert.equal((await s.post('login', bad, {'X-Forwarded-For': '10.0.0.' + i})).status, 401);
  assert.equal((await s.post('login', bad, {'X-Forwarded-For': '10.9.9.9'})).status, 429, 'an 11th wrong password for the same email is refused, whatever the header says');
  assert.equal((await s.post('login', {...bad, email: 'other@example.com'})).status, 401, 'another email is not locked');
  await s.stop();
  s = await boot(t, file);
  assert.equal((await s.post('login', bad)).status, 429, 'still limited after a restart');
  await s.stop();
});
test('all logins from one address are capped at 100 per 10 minutes; behind a trusted proxy each client has its own count', async t => {
  const file = path.join(tmp(t), 'ip.db');
  let s = await boot(t, file);
  for (let i = 0; i < 100; i++) assert.equal((await s.post('login', {email: `u${i}@example.com`, password: 'wrong-password'})).status, 401);
  assert.equal((await s.post('login', {email: 'new@example.com', password: 'wrong-password'})).status, 429);
  await s.stop();
  process.env.TRUST_PROXY = '1'; t.after(() => { delete process.env.TRUST_PROXY; });
  s = await boot(t, file);
  assert.equal((await s.post('login', {email: 'new@example.com', password: 'wrong-password'}, {'X-Forwarded-For': '203.0.113.7'})).status, 401, 'a different client behind the proxy is not limited');
});
test('a class can sign up from one address: 30 accounts per 10 minutes, then a clear message', async t => {
  const s = await boot(t);
  for (let i = 0; i < 30; i++) assert.equal((await s.post('signup', {email: `kid${i}@example.com`, password: 'correct horse battery', birth: '2000-01-01'})).status, 200, 'signup ' + (i + 1));
  const r = await s.post('signup', {email: 'kid31@example.com', password: 'correct horse battery', birth: '2000-01-01'});
  assert.equal(r.status, 429); assert.match((await r.json()).error, /new accounts/);
});
test('Secure cookies and HSTS behind an HTTPS proxy when TRUST_PROXY=1', async t => {
  process.env.TRUST_PROXY = '1'; t.after(() => { delete process.env.TRUST_PROXY; });
  const {post} = await boot(t);
  const r = await post('signup', {email: 'p@example.com', password: 'long-enough-pw', birth: '2000-01-01'}, {'X-Forwarded-Proto': 'https'});
  assert.match(r.headers.get('set-cookie'), /; Secure/); assert.match(r.headers.get('strict-transport-security'), /max-age=31536000/);
});
test('backup makes a readable copy and keeps only the newest ones', async t => {
  const d = tmp(t), file = path.join(d, 'live.db');
  const {post, stop} = await boot(t, file);
  await post('signup', {email: 'b@example.com', password: 'long-enough-pw', birth: '2000-01-01'});
  const out = backup(file, path.join(d, 'backups'));
  const copy = new DatabaseSync(out); assert.equal(copy.prepare('SELECT email FROM users').get().email, 'b@example.com'); copy.close();
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 5)); backup(file, path.join(d, 'backups'), 2); }
  assert.equal(fs.readdirSync(path.join(d, 'backups')).length, 2);
  await stop();
});
test('no archives are committed in the repository root', () => {
  assert.deepEqual(fs.readdirSync(__dirname).filter(f => f.endsWith('.zip')), []);
});
