/* Phase 5: account management over the API. Email goes to the in-memory development outbox. */
const test = require('node:test'), assert = require('node:assert');
const {DatabaseSync} = require('node:sqlite');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');

async function boot(t, {production = false, file = ':memory:'} = {}) {
  const mailer = createMailer({log: () => {}, production});
  const server = createServer(file, createMarket(), mailer); await new Promise(r => server.listen(0, r));
  t.after(() => server.close());
  const call = async (name, body = {}, cookie = '') => {
    const r = await fetch(`http://localhost:${server.address().port}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', cookie}, body: JSON.stringify(body)});
    return {status: r.status, cookie: (r.headers.get('set-cookie') || '').split(';')[0], ...await r.json()};
  };
  const linkToken = kind => { const m = mailer.outbox.at(-1); assert.ok(m, 'an email was sent'); return m.text.match(new RegExp(`#${kind}/([0-9a-f]{64})`))[1]; };
  return {call, mailer, linkToken};
}
const who = {email: 'learner@example.com', password: 'long-enough-pw', birth: '2000-01-01'};

test('signup sends a confirmation link; confirming marks the email verified', async t => {
  const {call, linkToken} = await boot(t);
  const a = await call('signup', who);
  assert.deepEqual(a.view.me, {email: who.email, verified: false, mail: true});
  const token = linkToken('verify');
  assert.equal((await call('verifyConfirm', {token})).status, 200);
  assert.equal((await call('verifyConfirm', {token})).status, 400, 'a link works once');
  assert.equal((await call('state', {}, a.cookie)).view.me.verified, true);
});
test('password reset: same answer for unknown emails, one-time link, old sessions end', async t => {
  const {call, mailer, linkToken} = await boot(t);
  const a = await call('signup', who); const sent = mailer.outbox.length;
  assert.equal((await call('resetRequest', {email: 'nobody@example.com'})).status, 200);
  assert.equal(mailer.outbox.length, sent, 'no email for an unknown address');
  assert.equal((await call('resetRequest', {email: who.email})).status, 200);
  const token = linkToken('reset');
  assert.equal((await call('resetConfirm', {token, password: 'short'})).status, 400);
  const r = await call('resetConfirm', {token, password: 'a brand new password'}); assert.equal(r.status, 200);
  assert.equal((await call('state', {}, a.cookie)).status, 401, 'the old session ended');
  assert.equal((await call('resetConfirm', {token, password: 'another new password'})).status, 400, 'the link works once');
  assert.equal((await call('login', who)).status, 401);
  assert.equal((await call('login', {...who, password: 'a brand new password'})).status, 200);
});
test('change password needs the current one and signs out other devices', async t => {
  const {call} = await boot(t);
  const a = await call('signup', who), b = await call('login', who);
  assert.equal((await call('changePassword', {current: 'wrong-password', password: 'a brand new password'}, a.cookie)).status, 403);
  assert.equal((await call('changePassword', {current: who.password, password: 'short'}, a.cookie)).status, 400);
  assert.equal((await call('changePassword', {current: who.password, password: 'a brand new password'}, a.cookie)).status, 200);
  assert.equal((await call('state', {}, a.cookie)).status, 200, 'this device stays signed in');
  assert.equal((await call('state', {}, b.cookie)).status, 401, 'other devices are signed out');
});
test('change email: needs the password, refuses a taken address, applies when the new address is confirmed', async t => {
  const {call, linkToken} = await boot(t);
  const a = await call('signup', who); await call('signup', {...who, email: 'taken@example.com'});
  assert.equal((await call('changeEmail', {password: 'wrong-password', email: 'new@example.com'}, a.cookie)).status, 403);
  assert.equal((await call('changeEmail', {password: who.password, email: 'taken@example.com'}, a.cookie)).status, 409);
  assert.equal((await call('changeEmail', {password: who.password, email: 'not-an-email'}, a.cookie)).status, 400);
  const r = await call('changeEmail', {password: who.password, email: 'New@Example.com'}, a.cookie);
  assert.deepEqual(r.result, {pending: 'new@example.com'});
  assert.equal((await call('state', {}, a.cookie)).view.me.email, who.email, 'unchanged until confirmed');
  assert.equal((await call('verifyConfirm', {token: linkToken('verify')})).status, 200);
  assert.deepEqual((await call('state', {}, a.cookie)).view.me, {email: 'new@example.com', verified: true, mail: true});
});
test('export returns the account, progress and trades, without secrets', async t => {
  const {call} = await boot(t);
  const a = await call('signup', who); await call('buy', {k: 'BYTE.TQ', qty: 2}, a.cookie);
  const r = (await call('export', {}, a.cookie)).result;
  assert.equal(r.account.email, who.email); assert.equal(r.account.adultOn, null, 'adults keep no birth date');
  assert.equal(r.trades.length, 1); assert.equal(r.progress.hold['BYTE.TQ'], 2);
  assert.ok(!/salt|hash|token/i.test(JSON.stringify(r)), 'no password hashes or session tokens');
});
test('minors keep only the date they turn 18; adults keep no birth date; a bad birth value is refused', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-acct-')), file = path.join(dir, 'a.db');
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const {call} = await boot(t, {file});
  const teen = new Date(); teen.setFullYear(teen.getFullYear() - 15); const birth = teen.toISOString().slice(0, 10);
  assert.equal((await call('signup', {...who, email: 'teen@example.com', birth})).status, 200);
  assert.equal((await call('signup', who)).status, 200);
  assert.equal((await call('signup', {...who, email: 'x@example.com', birth: 20000101})).status, 400);
  const db = new DatabaseSync(file), rows = db.prepare('SELECT email, adult_on FROM users ORDER BY id').all(); db.close();
  assert.equal(rows[0].adult_on, (teen.getFullYear() + 18) + birth.slice(4));
  assert.equal(rows[1].adult_on, '');
});
test('in production without an email provider, nothing pretends to send', async t => {
  const {call, mailer} = await boot(t, {production: true});
  const a = await call('signup', who);
  assert.equal(a.view.me.mail, false); assert.equal(mailer.outbox.length, 0);
  assert.equal((await call('resetRequest', {email: who.email})).status, 503);
  assert.equal((await call('verifyRequest', {}, a.cookie)).status, 503);
  assert.deepEqual((await call('changeEmail', {password: who.password, email: 'new@example.com'}, a.cookie)).result, {changed: 'new@example.com'});
});
test('an older database gains the new columns without losing rows', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-old-')), file = path.join(dir, 'old.db');
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const old = new DatabaseSync(file);
  old.exec(`CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, hash BLOB NOT NULL, adult_on TEXT NOT NULL, state TEXT NOT NULL);`);
  old.prepare('INSERT INTO users(email,salt,hash,adult_on,state) VALUES(?,?,?,?,?)').run('old@example.com', Buffer.alloc(16), Buffer.alloc(64), '2018-01-01', '{"xp":40,"done":[0,1]}'); old.close();
  await boot(t, {file});
  const db = new DatabaseSync(file), row = db.prepare('SELECT * FROM users').get(); db.close();
  assert.equal(row.email, 'old@example.com'); assert.equal(row.verified, 0); assert.equal(JSON.parse(row.state).xp, 40);
});
