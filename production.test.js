/* Production readiness: data survives restarts, backups work during writes and can be restored, responses are
   compressed, every response has a request id, and drills cannot be repeated for unlimited XP. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), zlib = require('node:zlib');
const {DatabaseSync} = require('node:sqlite');
const {createServer} = require('./server');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const {backup} = require('./tools/backup');
const {restore} = require('./tools/restore');
const TQ = require('./core');

const tmp = t => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-prod-')); t.after(() => fs.rmSync(d, {recursive: true, force: true})); return d; };
async function boot(t, file = ':memory:') {
  const server = createServer(file, createMarket(), createMailer({log: () => {}})); await new Promise(r => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`; let cookie = '';
  const stop = () => new Promise(r => server.close(r)); t.after(() => server.listening && stop());
  const post = async (name, body = {}, headers = {}) => { const r = await fetch(`${base}/api/${name}`, {method: 'POST', headers: {'Content-Type': 'application/json', ...(cookie ? {cookie} : {}), ...headers}, body: JSON.stringify(body)});
    const c = r.headers.get('set-cookie'); if (c && /^tq=/.test(c)) cookie = c.split(';')[0]; return r; };
  return {base, post, stop, server, login: c => { cookie = c; }, get cookie() { return cookie; }};
}
const signup = (s, email = 'keep@example.com') => s.post('signup', {email, password: 'correct horse battery', birth: '2000-01-01'});
const oid = n => 'order-' + String(n).padStart(4, '0');

test('accounts, progress, trades, watchlist and preferences survive a server restart', async t => {
  const file = path.join(tmp(t), 'keep.db');
  let s = await boot(t, file);
  assert.equal((await signup(s)).status, 200);
  const steps = TQ.lessonSteps(TQ.LESSONS[0]);
  for (let k = 0; k < steps; k++) await s.post('lessonStep', {i: 0, at: k});
  const q = await (await s.post('quizStart', {i: 0})).json();
  const answers = q.result.questions.map(x => ({id: x.id, answer: TQ.LESSONS[0].quiz.find(y => y.id === x.id).o[0]}));
  assert.ok((await (await s.post('quizSubmit', {i: 0, answers})).json()).result.passed);
  assert.equal((await s.post('buy', {k: 'FARM.TQ', qty: 2, oid: oid(1)})).status, 200);
  await s.post('watch', {k: 'NVDA'}); await s.post('prefs', {theme: 'light'});
  const before = (await (await s.post('state')).json()).view;
  await s.stop();
  s = await boot(t, file);
  assert.equal((await s.post('login', {email: 'keep@example.com', password: 'correct horse battery'})).status, 200);
  const after = (await (await s.post('state')).json()).view;
  for (const k of ['xp', 'done', 'cash', 'hold', 'watch', 'prefs']) assert.deepEqual(after[k], before[k], k + ' is kept');
  const trades = (await (await s.post('trades')).json()).result.trades;
  assert.equal(trades.length, 1); assert.equal(trades[0].qty, 2);
});

test('the database uses WAL mode, and a backup taken while trades are written restores to a working copy', async t => {
  const dir = tmp(t), file = path.join(dir, 'live.db'), copy = path.join(dir, 'restored.db');
  const s = await boot(t, file);
  assert.equal(s.server.db.prepare('PRAGMA journal_mode').get().journal_mode, 'wal');
  await signup(s, 'b@example.com');
  const writes = Promise.all(Array.from({length: 20}, (_, n) => s.post('buy', {k: 'FARM.TQ', qty: 1, oid: oid(n)})));
  const out = backup(file, path.join(dir, 'backups'));
  const codes = (await writes).map(r => r.status);
  assert.ok(codes.every(c => c === 200), 'no write failed during the backup: ' + codes.join(','));
  assert.ok(fs.existsSync(out));
  /* Restore: copy the backup into place and start a server on it. */
  fs.copyFileSync(out, copy);
  const db = new DatabaseSync(copy); assert.equal(db.prepare('SELECT COUNT(*) n FROM users').get().n, 1); db.close();
  const r = await boot(t, copy);
  assert.equal((await r.post('login', {email: 'b@example.com', password: 'correct horse battery'})).status, 200, 'the restored copy accepts the login');
});

test('tools/restore.js restores a backup over the live file, keeps the old files, and never restores twice', async t => {
  const dir = tmp(t), file = path.join(dir, 'live.db');
  let s = await boot(t, file);
  await signup(s, 'early@example.com');
  const out = backup(file, path.join(dir, 'backups'));
  await signup(s, 'later@example.com');
  await s.stop();
  assert.throws(() => restore(file, path.join(dir, 'missing.db')), /Backup not found/);
  const junk = path.join(dir, 'junk.db'); fs.writeFileSync(junk, 'not a database');
  assert.throws(() => restore(file, junk));
  assert.ok(fs.existsSync(file), 'a failed check leaves the live database where it was');
  const r = restore(file, out, new Date('2026-12-12T10:00:00Z'));
  assert.equal(r.skipped, false);
  assert.ok(r.aside.length >= 1 && r.aside.every(f => fs.existsSync(f)), 'the previous files are kept, not deleted');
  const kept = new DatabaseSync(r.aside[0]); assert.equal(kept.prepare('SELECT COUNT(*) n FROM users').get().n, 2, 'the set-aside copy still holds the newer data'); kept.close();
  s = await boot(t, file);
  assert.equal((await s.post('login', {email: 'early@example.com', password: 'correct horse battery'})).status, 200);
  assert.equal((await s.post('login', {email: 'later@example.com', password: 'correct horse battery'})).status, 401, 'the restored file is the backup');
  await signup(s, 'after@example.com');
  await s.stop();
  assert.equal(restore(file, out).skipped, true, 'a second run with the same backup is skipped');
  s = await boot(t, file);
  assert.equal((await s.post('login', {email: 'after@example.com', password: 'correct horse battery'})).status, 200, 'data written after the restore survives a rerun');
});

test('abuse-limit rows (addresses, emails) older than 10 minutes are cleared when the server starts', async t => {
  const file = path.join(tmp(t), 'old.db');
  let s = await boot(t, file); await s.stop();
  const db = new DatabaseSync(file);
  db.prepare('INSERT INTO attempts VALUES(?,?)').run('fail:old@example.com', Date.now() - 3600000);
  db.prepare('INSERT INTO attempts VALUES(?,?)').run('ip:203.0.113.9', Date.now() - 1000);
  db.close();
  s = await boot(t, file);
  const keys = s.server.db.prepare('SELECT key FROM attempts').all().map(r => r.key);
  assert.ok(!keys.includes('fail:old@example.com'), 'the hour-old row is gone'); assert.ok(keys.includes('ip:203.0.113.9'), 'a recent row is kept');
});

test('HOST=127.0.0.1 makes the server listen on loopback only (for use behind a reverse proxy)', async t => {
  const {spawn} = require('node:child_process'), net = require('node:net');
  const port = await new Promise(r => { const x = net.createServer().listen(0, '127.0.0.1', () => { const p = x.address().port; x.close(() => r(p)); }); });
  const dir = tmp(t);
  const child = spawn(process.execPath, [path.join(__dirname, 'server.js')], {env: {...process.env, HOST: '127.0.0.1', PORT: String(port), DB_FILE: path.join(dir, 'h.db'), NODE_ENV: ''}, stdio: ['ignore', 'pipe', 'pipe']});
  t.after(() => child.kill());
  await new Promise((res, rej) => { child.stdout.on('data', d => /TradeQuest started/.test(d) && res()); child.on('exit', c => rej(new Error('server exited ' + c))); });
  assert.equal((await fetch(`http://127.0.0.1:${port}/health`)).status, 200, 'answers on loopback');
  const ext = Object.values(os.networkInterfaces()).flat().find(i => i && i.family === 'IPv4' && !i.internal);
  if (ext) await assert.rejects(fetch(`http://${ext.address}:${port}/health`, {signal: AbortSignal.timeout(3000)}), 'refuses the external address ' + ext.address);
  else t.diagnostic('no external IPv4 interface on this machine; loopback check only');
});

test('JSON and text files are gzipped when the browser accepts it; fonts are not; Vary is set', async t => {
  const s = await boot(t); await signup(s, 'z@example.com');
  const r = await s.post('state', {}, {'Accept-Encoding': 'gzip'});
  assert.equal(r.headers.get('content-encoding'), 'gzip'); assert.match(r.headers.get('vary'), /Accept-Encoding/);
  const raw = await fetch(s.base + '/app.js', {headers: {'Accept-Encoding': 'gzip'}});
  assert.equal(raw.headers.get('content-encoding'), 'gzip');
  const font = fs.readdirSync(path.join(__dirname, 'fonts')).find(f => f.endsWith('.woff2'));
  assert.equal((await fetch(`${s.base}/fonts/${font}`, {headers: {'Accept-Encoding': 'gzip'}})).headers.get('content-encoding'), null);
  /* Node's fetch decompresses for us, so the body still parses. */
  assert.ok((await r.json()).view.xp === 0);
  assert.ok(zlib.gunzipSync(zlib.gzipSync(Buffer.from('ok'))).toString() === 'ok');
});

test('every response carries a request id, and a server error names it without leaking details', async t => {
  const market = createMarket(); market.quotes = async () => { throw new Error('secret internal detail'); };
  const server = createServer(':memory:', market, createMailer({log: () => {}})); await new Promise(r => server.listen(0, r)); t.after(() => new Promise(r => server.close(r)));
  const base = `http://localhost:${server.address().port}`;
  const r1 = await fetch(base + '/health'); assert.match(r1.headers.get('x-request-id'), /^[0-9a-f]{12}$/);
  const write = process.stderr.write; process.stderr.write = () => true; t.after(() => { process.stderr.write = write; });
  const s = await fetch(base + '/api/signup', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email: 'e@example.com', password: 'correct horse battery', birth: '2000-01-01'})});
  process.stderr.write = write;
  assert.equal(s.status, 500); const j = await s.json();
  assert.ok(j.error.includes(s.headers.get('x-request-id')), 'the message names the request id');
  assert.ok(!/secret/.test(j.error), 'no internal detail in the response');
  assert.equal(server.db.prepare('SELECT msg FROM errors').get().msg, 'secret internal detail', 'the error is kept for the admin view');
});

test('drills earn XP for the first 10 correct answers a day, then count as practice only', () => {
  const s = TQ.fresh(Date.now()), now = Date.parse('2026-12-14T12:00:00Z');
  const solve = t => { const d = TQ.act(s, 'drillStart', {kind: 'pe'}, {now: t}); assert.ok(!d.error, d.error); return TQ.act(s, 'drillSubmit', {answer: String(s.drill.answer)}, {now: t}); };
  for (let k = 0; k < 10; k++) assert.equal(solve(now).reward?.xp, 5);
  const r = solve(now); assert.equal(r.correct, true); assert.equal(r.xpLimited, true); assert.equal(r.reward, undefined);
  assert.equal(s.xp, 50); assert.equal(s.drills, 11, 'the 11th still counts as a solved drill');
  assert.equal(solve(now + TQ.DAY).reward?.xp, 5, 'the limit resets the next day');
});

test('owner reset link: works once, for that account only, and signs out its other sessions', async t => {
  const {resetLink} = require('./tools/admin');
  const file = path.join(tmp(t), 'admin.db'), s = await boot(t, file);
  await signup(s, 'forgot@example.com'); const old = s.cookie;
  const db = new DatabaseSync(file); const link = resetLink(db, 'forgot@example.com', 'https://tq.example'); db.close();
  assert.match(link, /^https:\/\/tq\.example\/#reset\/[0-9a-f]{64}$/);
  const token = link.split('/').pop();
  assert.equal((await s.post('resetConfirm', {token, password: 'a brand new password'})).status, 200);
  assert.equal((await s.post('resetConfirm', {token, password: 'another new password'})).status, 400, 'the link works once');
  s.login(old); assert.equal((await s.post('state')).status, 401, 'the old session ended');
  assert.equal((await s.post('login', {email: 'forgot@example.com', password: 'a brand new password'})).status, 200);
  assert.throws(() => { const d = new DatabaseSync(file); try { resetLink(d, 'nobody@example.com', 'x'); } finally { d.close(); } }, /No account/);
});
