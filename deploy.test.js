/* Deployment checks for the public demo on Render (render.yaml): the Blueprint is safe and complete, and the server
   starts with exactly those settings, the way Render runs it, behind an HTTPS proxy. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), net = require('node:net');
const {spawn} = require('node:child_process');

const yaml = fs.readFileSync(path.join(__dirname, 'render.yaml'), 'utf8');
const envVars = Object.fromEntries([...yaml.matchAll(/- key: (\w+)\n\s+value: "?([^"\n]*)"?/g)].map(m => [m[1], m[2]]));
const field = name => (yaml.match(new RegExp(`^\\s+(?:- )?${name}: (.+)$`, 'm')) || [])[1];

test('render.yaml: one free web service on the reviewed branch, with a health check and the demo settings', () => {
  assert.equal(field('type'), 'web'); assert.equal(field('plan'), 'free'); assert.equal(field('runtime'), 'node');
  assert.ok(field('branch') && field('branch') !== 'main', 'deploys the development branch, never main');
  assert.equal(field('autoDeployTrigger'), '"off"', 'no automatic deploys: the owner deploys by hand');
  assert.equal(field('healthCheckPath'), '/health');
  assert.equal(field('startCommand'), 'node server.js');
  assert.deepEqual({NODE_ENV: envVars.NODE_ENV, DEMO_MODE: envVars.DEMO_MODE, TRUST_PROXY: envVars.TRUST_PROXY, MARKET_PROVIDER: envVars.MARKET_PROVIDER},
    {NODE_ENV: 'production', DEMO_MODE: '1', TRUST_PROXY: '1', MARKET_PROVIDER: 'sim'});
  assert.ok(envVars.DB_FILE, 'DB_FILE is set, or the production server refuses to start');
  assert.match(fs.readFileSync(path.join(__dirname, '.node-version'), 'utf8').trim(), /^22$/);
});

test('render.yaml holds no secrets and leaves the admin dashboard and HOST unset', () => {
  assert.ok(!('ADMIN_TOKEN' in envVars) && !/ADMIN_TOKEN:|key: ADMIN_TOKEN/.test(yaml), 'no admin token');
  assert.ok(!('HOST' in envVars), 'HOST must not be set on Render');
  for (const k of Object.keys(envVars)) assert.doesNotMatch(k, /SECRET|PASSWORD|TOKEN|API_KEY|PRIVATE/, k);
  assert.doesNotMatch(yaml, /generateValue|sync: false/, 'nothing secret is expected');
  assert.doesNotMatch(yaml, /[0-9a-f]{32,}/i, 'no long hex strings');
});

test('the server starts with the Blueprint settings, answers through an HTTPS proxy and shuts down cleanly', async t => {
  const port = await new Promise(r => { const x = net.createServer().listen(0, '127.0.0.1', () => { const p = x.address().port; x.close(() => r(p)); }); });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-render-')); t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const env = {...process.env}; for (const k of ['HOST', 'ADMIN_TOKEN', 'APP_URL']) delete env[k];
  Object.assign(env, envVars, {PORT: String(port), DB_FILE: path.join(dir, 'demo.db')});
  const child = spawn(process.execPath, ['server.js'], {cwd: __dirname, env, stdio: ['ignore', 'pipe', 'pipe']});
  let exited = null; const exit = new Promise(r => child.on('exit', c => { exited = c; r(c); }));
  t.after(() => exited === null && child.kill('SIGKILL'));
  const started = await new Promise((res, rej) => { child.stdout.on('data', d => /TradeQuest started/.test(d) && res(String(d))); exit.then(c => rej(new Error('server exited ' + c))); });
  assert.match(started, /"demo":true/); assert.match(started, /"production":true/);
  const base = `http://127.0.0.1:${port}`, proxy = {'X-Forwarded-Proto': 'https', 'X-Forwarded-For': '203.0.113.9'};
  const health = await fetch(base + '/health', {headers: proxy});
  assert.equal(health.status, 200); assert.deepEqual(await health.json(), {ok: true});
  assert.match(String(health.headers.get('strict-transport-security')), /max-age=/);
  const home = await fetch(base + '/', {headers: proxy});
  assert.equal(home.status, 200); assert.match(String(home.headers.get('content-security-policy')), /default-src 'self'/);
  const start = await fetch(base + '/api/demoStart', {method: 'POST', headers: {...proxy, 'Content-Type': 'application/json'}, body: '{}'});
  assert.equal(start.status, 200);
  const cookie = String(start.headers.get('set-cookie'));
  assert.match(cookie, /HttpOnly/); assert.match(cookie, /Secure/); assert.match(cookie, /SameSite=Lax/);
  /* Nothing about the configuration leaks to the browser. */
  const cfg = await (await fetch(base + '/api/config', {method: 'POST', headers: {...proxy, 'Content-Type': 'application/json'}, body: '{}'})).json();
  assert.deepEqual(Object.keys(cfg.result).sort(), ['demo', 'demoHours']);
  assert.equal((await fetch(base + '/api/admin/summary', {method: 'POST', headers: {...proxy, 'Content-Type': 'application/json'}, body: '{}'})).status, 404, 'admin is off');
  for (const f of ['/.env', '/render.yaml', '/server.js', '/package.json', '/tradequest.db']) assert.equal((await fetch(base + f)).status, 404, f + ' is not served');
  child.kill('SIGTERM');
  assert.equal(await exit, 0, 'graceful shutdown on SIGTERM (what Render sends on deploys)');
});
