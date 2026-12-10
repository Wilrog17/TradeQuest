/* Consistent copy of the live database, safe to run while the server is up (SQLite VACUUM INTO).
   Usage: node tools/backup.js [backup directory]   (default: ./backups, or BACKUP_DIR)
   Keeps the newest 14 backups. Copy the directory somewhere off this machine as well: a backup on the same disk
   does not survive losing the disk. */
const {DatabaseSync} = require('node:sqlite');
const fs = require('node:fs'), path = require('node:path');
function backup(dbFile, dir, keep = 14) {
  fs.mkdirSync(dir, {recursive: true});
  const out = path.join(dir, `tradequest-${new Date().toISOString().replace(/[:.]/g, '-')}.db`);
  const db = new DatabaseSync(dbFile, {readOnly: true});
  try { db.prepare('VACUUM INTO ?').run(out); } finally { db.close(); }
  const old = fs.readdirSync(dir).filter(f => /^tradequest-.*\.db$/.test(f)).sort().slice(0, -keep);
  for (const f of old) fs.rmSync(path.join(dir, f));
  return out;
}
if (require.main === module) {
  const dbFile = process.env.DB_FILE || path.join(__dirname, '..', 'tradequest.db');
  if (!fs.existsSync(dbFile)) { console.error('No database at ' + dbFile); process.exit(1); }
  console.log('Backup written: ' + backup(dbFile, process.argv[2] || process.env.BACKUP_DIR || path.join(__dirname, '..', 'backups')));
}
module.exports = {backup};
