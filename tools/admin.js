/* Owner tools that run on the server machine, against the database file. Nothing here is reachable over HTTP.
   Usage:  npm run admin -- <command> [args]
     reset-link <email>     Print a one-hour password-reset link to send to the learner yourself (no email provider yet).
     mark-test <email>      Flag an account as a test account, so it is left out of the beta analytics.
     unmark-test <email>    Remove that flag.
     stats                  Print the same totals as the admin dashboard (test accounts excluded).
   Uses DB_FILE (default ./tradequest.db) and APP_URL (default http://localhost:3000). */
const {DatabaseSync} = require('node:sqlite');
const crypto = require('node:crypto'), fs = require('node:fs'), path = require('node:path');

function open(file) {
  if (!fs.existsSync(file)) throw new Error('No database at ' + file);
  const db = new DatabaseSync(file); db.exec('PRAGMA busy_timeout=5000;'); return db;
}
const user = (db, email) => { const u = db.prepare('SELECT id, email FROM users WHERE email=?').get(String(email || '').trim().toLowerCase()); if (!u) throw new Error('No account with that email.'); return u; };

/* Same token scheme as the server: only a SHA-256 hash is stored, the link holds the token, and it works once. */
function resetLink(db, email, appUrl) {
  const u = user(db, email), token = crypto.randomBytes(32).toString('hex'), now = Date.now();
  db.prepare("DELETE FROM tokens WHERE (user_id=? AND kind='reset') OR expires<=?").run(u.id, now);
  db.prepare("INSERT INTO tokens VALUES(?,?,'reset',?,NULL)").run(crypto.createHash('sha256').update(token).digest('hex'), u.id, now + 36e5);
  return `${appUrl.replace(/\/+$/, '')}/#reset/${token}`;
}
function markTest(db, email, on) {
  const u = user(db, email);
  const cols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
  if (!cols.includes('is_test')) db.exec('ALTER TABLE users ADD COLUMN is_test INTEGER NOT NULL DEFAULT 0');
  db.prepare('UPDATE users SET is_test=? WHERE id=?').run(on ? 1 : 0, u.id);
  return u.email;
}

if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2), file = process.env.DB_FILE || path.join(__dirname, '..', 'tradequest.db');
  try {
    const db = open(file);
    if (cmd === 'reset-link') console.log(`Reset link for ${arg} (works once, for one hour). Send it to them privately:\n${resetLink(db, arg, process.env.APP_URL || 'http://localhost:' + (process.env.PORT || 3000))}`);
    else if (cmd === 'mark-test' || cmd === 'unmark-test') console.log(`${markTest(db, arg, cmd === 'mark-test')} is ${cmd === 'mark-test' ? 'now' : 'no longer'} a test account.`);
    else if (cmd === 'stats') console.log(JSON.stringify(require('../analytics').summary(db, Date.now()), null, 2));
    else { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exitCode = cmd ? 1 : 0; }
    db.close();
  } catch (e) { console.error(e.message); process.exit(1); }
}
module.exports = {resetLink, markTest};
