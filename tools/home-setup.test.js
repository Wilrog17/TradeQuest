const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {setup, checkUrl} = require('./home-setup');

const tmp = t => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tq home ')); t.after(() => fs.rmSync(d, {recursive: true, force: true})); return d; };

test('home setup writes a private settings file once and never overwrites it', t => {
  const home = tmp(t);
  const r = setup({url: 'https://my-laptop.tail1234.ts.net/'}, {home, token: 'a'.repeat(64)});
  assert.equal(r.created, true); assert.equal(r.warning, null);
  const text = fs.readFileSync(r.envFile, 'utf8');
  for (const line of ['NODE_ENV=production', 'HOST=127.0.0.1', 'TRUST_PROXY=1', 'APP_URL=https://my-laptop.tail1234.ts.net', 'MARKET_PROVIDER=sim', 'ADMIN_TOKEN=' + 'a'.repeat(64)]) assert.ok(text.includes(line + '\n'), line);
  assert.ok(fs.existsSync(path.join(home, 'tradequest-data', 'backups')));
  if (process.platform !== 'win32') assert.equal(fs.statSync(r.envFile).mode & 0o777, 0o600);
  const again = setup({url: 'https://other.tail1234.ts.net'}, {home, token: 'b'.repeat(64)});
  assert.equal(again.created, false);
  assert.equal(fs.readFileSync(r.envFile, 'utf8'), text, 'unchanged on a second run');
});

test('home setup refuses plain http, paths and a data folder inside the code folder', t => {
  assert.throws(() => checkUrl('http://my-laptop.tail1234.ts.net'), /https/);
  assert.throws(() => checkUrl('https://my-laptop.tail1234.ts.net/app'), /no path/);
  assert.throws(() => checkUrl('not a url'), /--url/);
  assert.match(checkUrl('https://example.org').warning, /not a ts\.net/);
  assert.throws(() => setup({url: 'https://x.tail1.ts.net', data: path.join(__dirname, '..', 'data')}), /outside the code folder/);
});

test('the server starts from the generated settings file with node --env-file, even with spaces in the path', async t => {
  const {spawn} = require('node:child_process'), net = require('node:net');
  const port = await new Promise(r => { const x = net.createServer().listen(0, '127.0.0.1', () => { const p = x.address().port; x.close(() => r(p)); }); });
  const {envFile, dir} = setup({url: 'https://my-laptop.tail1234.ts.net', data: path.join(tmp(t), 'my data')});
  fs.writeFileSync(envFile, fs.readFileSync(envFile, 'utf8').replace('PORT=3000', 'PORT=' + port));
  const env = {...process.env}; for (const k of ['NODE_ENV', 'HOST', 'PORT', 'TRUST_PROXY', 'APP_URL', 'DB_FILE', 'BACKUP_DIR', 'ADMIN_TOKEN', 'MARKET_PROVIDER']) delete env[k];
  const root = path.join(__dirname, '..');
  const child = spawn(process.execPath, ['--env-file=' + envFile, 'server.js'], {cwd: root, env, stdio: ['ignore', 'pipe', 'pipe']});
  t.after(() => child.kill());
  await new Promise((res, rej) => { child.stdout.on('data', d => /TradeQuest started/.test(d) && res()); child.on('exit', c => rej(new Error('server exited ' + c))); });
  /* What Tailscale Funnel sends: HTTPS was terminated by Tailscale, and X-Forwarded-For is set to the visitor address. */
  const h = {'X-Forwarded-Proto': 'https', 'X-Forwarded-For': '198.51.100.7'};
  const health = await fetch(`http://127.0.0.1:${port}/health`, {headers: h});
  assert.equal(health.status, 200);
  assert.ok(fs.existsSync(path.join(dir, 'tradequest.db')), 'database created in the data folder, path with a space');
  const s = await fetch(`http://127.0.0.1:${port}/api/signup`, {method: 'POST', headers: {...h, 'Content-Type': 'application/json'}, body: JSON.stringify({email: 'home@example.com', password: 'correct horse battery', birth: '2000-01-01'})});
  assert.equal(s.status, 200, await s.clone().text());
  assert.match(String(s.headers.get('set-cookie')), /Secure/, 'production cookies are Secure behind the HTTPS proxy');
  /* The backup tool reads the same settings file. */
  const {execFileSync} = require('node:child_process');
  const out = execFileSync(process.execPath, ['--env-file=' + envFile, 'tools/backup.js'], {cwd: root, env, encoding: 'utf8'});
  assert.match(out, /Backup written: .*my data/);
});
