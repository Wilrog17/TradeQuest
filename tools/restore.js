/* Restore the database from a backup made by tools/backup.js, before the server starts.
   Usage: DB_FILE=/var/data/tradequest.db node tools/restore.js /var/data/backups/tradequest-<time>.db && node server.js
   Run it only while the server is stopped (on Render: put it in front of the start command for one deploy).
   - The backup is checked first (it must open as SQLite, pass a quick integrity check and contain the users table).
   - The current database and its -wal/-shm files are moved aside to <DB_FILE>.before-restore-<time>; nothing is deleted.
   - A marker <backup>.restored is written, so running the same command again (for example after a restart, if the
     start command was not changed back) skips the restore instead of overwriting newer data. */
const {DatabaseSync} = require('node:sqlite');
const fs = require('node:fs');

function restore(dbFile, backupFile, now = new Date()) {
  if (!dbFile) throw new Error('Set DB_FILE to the live database path.');
  if (!backupFile || !fs.existsSync(backupFile)) throw new Error('Backup not found: ' + backupFile);
  const marker = backupFile + '.restored';
  if (fs.existsSync(marker)) return {skipped: true, marker};
  const check = new DatabaseSync(backupFile, {readOnly: true});
  try {
    const ok = check.prepare('PRAGMA quick_check').get();
    if (Object.values(ok)[0] !== 'ok') throw new Error('Backup failed its integrity check.');
    if (!check.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='users'").get()) throw new Error('Backup has no users table.');
  } finally { check.close(); }
  const aside = dbFile + '.before-restore-' + now.toISOString().replace(/[:.]/g, '-');
  const moved = [];
  for (const suffix of ['', '-wal', '-shm']) if (fs.existsSync(dbFile + suffix)) { fs.renameSync(dbFile + suffix, aside + suffix); moved.push(aside + suffix); }
  fs.copyFileSync(backupFile, dbFile);
  fs.writeFileSync(marker, 'Restored to ' + dbFile + ' at ' + now.toISOString() + '\n');
  return {skipped: false, aside: moved, marker};
}

if (require.main === module) {
  try {
    const r = restore(process.env.DB_FILE, process.argv[2]);
    console.log(r.skipped ? `Restore skipped: ${r.marker} shows this backup was already restored.` : `Restored. Previous files kept: ${r.aside.join(', ') || 'none'}`);
  } catch (e) { console.error('Restore failed: ' + e.message); process.exit(1); }
}
module.exports = {restore};
