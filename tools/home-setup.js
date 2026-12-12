/* One-time setup for running TradeQuest on your own computer behind Tailscale Funnel (see docs/DEPLOY_HOME_TAILSCALE.md).
   Usage:  node tools/home-setup.js --url https://<device>.<tailnet>.ts.net [--data <folder>]
   Creates the data folder (default: tradequest-data in your home folder, outside the code folder) and writes
   <data>/tradequest.env with production settings and a random ADMIN_TOKEN. It never overwrites an existing settings
   file, so running it twice cannot replace your admin token or point the app at a new, empty database.
   Then start the app with:  node --env-file=<data>/tradequest.env server.js
   Works the same on macOS, Windows and Linux (paths are written with forward slashes, which Node accepts everywhere). */
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), crypto = require('node:crypto');

const fwd = p => p.split(path.sep).join('/');

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--url' || a === '--data') { out[a.slice(2)] = argv[++i]; }
    else throw new Error('Unknown argument: ' + a);
  }
  return out;
}

function checkUrl(raw) {
  let u;
  try { u = new URL(String(raw || '')); } catch { throw new Error('Give the public address with --url, for example https://my-laptop.tail1234.ts.net'); }
  if (u.protocol !== 'https:') throw new Error('The address must start with https:// (the app sets secure cookies in production, so plain http breaks sign-in).');
  if (u.pathname !== '/' || u.search || u.hash || u.port) throw new Error('Give only the address, with no path, port or query, for example https://my-laptop.tail1234.ts.net');
  return {url: 'https://' + u.hostname, warning: u.hostname.endsWith('.ts.net') ? null : 'This is not a ts.net address. That is fine if you use another HTTPS proxy, but this guide assumes Tailscale Funnel.'};
}

function setup({url, data}, {home = os.homedir(), token = crypto.randomBytes(32).toString('hex')} = {}) {
  const checked = checkUrl(url);
  const dir = path.resolve(data || path.join(home, 'tradequest-data'));
  const codeDir = path.resolve(__dirname, '..');
  if (dir === codeDir || dir.startsWith(codeDir + path.sep)) throw new Error('Keep the data folder outside the code folder, so updating the code can never touch the database.');
  const envFile = path.join(dir, 'tradequest.env');
  if (fs.existsSync(envFile)) return {envFile, created: false, dir, warning: checked.warning};
  fs.mkdirSync(path.join(dir, 'backups'), {recursive: true, mode: 0o700});
  const lines = [
    '# TradeQuest settings for running on this computer behind Tailscale Funnel. Written by tools/home-setup.js.',
    '# Private: contains the admin token. Never commit, share or upload this file.',
    'NODE_ENV=production',
    '# Listen on this computer only; Tailscale Funnel forwards public HTTPS traffic to 127.0.0.1:PORT.',
    'HOST=127.0.0.1',
    'PORT=3000',
    '# Funnel replaces X-Forwarded-For with the real visitor address, so the abuse limits see each visitor.',
    'TRUST_PROXY=1',
    'APP_URL=' + checked.url,
    'DB_FILE=' + fwd(path.join(dir, 'tradequest.db')),
    'BACKUP_DIR=' + fwd(path.join(dir, 'backups')),
    'MARKET_PROVIDER=sim',
    'ADMIN_TOKEN=' + token,
    ''
  ];
  fs.writeFileSync(envFile, lines.join('\n'), {mode: 0o600, flag: 'wx'});
  return {envFile, created: true, dir, warning: checked.warning};
}

if (require.main === module) {
  try {
    const r = setup(parseArgs(process.argv.slice(2)));
    if (r.warning) console.log('Note: ' + r.warning);
    if (!r.created) console.log('Settings file already exists, left unchanged: ' + r.envFile);
    else {
      console.log('Data folder:    ' + r.dir);
      console.log('Settings file:  ' + r.envFile + '  (private; it holds your admin token)');
    }
    console.log('\nStart TradeQuest from the code folder with:\n  node --env-file="' + fwd(r.envFile) + '" server.js');
  } catch (e) { console.error(e.message); process.exit(1); }
}
module.exports = {setup, checkUrl, parseArgs};
