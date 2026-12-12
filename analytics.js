/* Beta analytics, built to need as little personal data as possible.
   What is stored: seen(user_id, day, name), meaning "this account did <name> at least once on <day>". Nothing else: no IP
   address, no device or browser details, no page addresses, no timings, no content. Rows are deleted with the account.
   Everything else (lessons passed, trades) is read from the records the app already keeps.
   Accounts flagged as test accounts (users.is_test) are left out of every number. */
const TQ = require('./core');

/* The tables this module reads, created if missing. Used by the server at start and by the owner tools, so an older
   database works with both. Only adds: a column with a default, and tables that do not exist yet. */
function schema(db) {
  const cols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
  if (!cols.includes('is_test')) db.exec('ALTER TABLE users ADD COLUMN is_test INTEGER NOT NULL DEFAULT 0');
  /* Which accounts did what, per day; feedback and bug reports. Both are deleted with the account. */
  db.exec(`CREATE TABLE IF NOT EXISTS seen(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL, name TEXT NOT NULL, PRIMARY KEY(user_id, day, name)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS seen_name ON seen(name, day);
    CREATE TABLE IF NOT EXISTS feedback(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, t INTEGER NOT NULL,
      kind TEXT NOT NULL, text TEXT NOT NULL, screen TEXT, ref TEXT, rating INTEGER, status TEXT NOT NULL DEFAULT 'new');
    CREATE TABLE IF NOT EXISTS errors(id INTEGER PRIMARY KEY, t INTEGER NOT NULL, route TEXT NOT NULL, rid TEXT NOT NULL, msg TEXT NOT NULL, source TEXT NOT NULL DEFAULT 'server');`);
}

/* Feature events. The server records most of them itself when the action happens; the browser may report only
   the ones listed in CLIENT_EVENTS (screens opened and the like), and anything else is refused. */
const SERVER_EVENTS = {lesson:'lesson_open', quizSubmit:'quiz_submit', examSubmit:'exam_submit', lessonSkip:'lesson_skip', buy:'trade', sell:'trade',
  watch:'watchlist', drillSubmit:'drill', claimMission:'mission_claim', claimWeekly:'weekly_claim', motdAnswer:'motd', prefs:'settings', previewStart:'premium_preview',
  portfolioReset:'portfolio_reset'};
const CLIENT_EVENTS = ['view_home','view_learn','view_markets','view_stock','view_portfolio','view_profile','view_plans','premium_locked','onboarding_done','onboarding_skip','market_search','lesson_search','view_beta','view_legal'];

const day = t => new Date(t).toISOString().slice(0,10);
const ago = (now, n) => day(now - n*TQ.DAY);

function summary(db, now) {
  const real = 'u.is_test=0';
  const one = (sql, ...p) => db.prepare(sql).get(...p);
  const all = (sql, ...p) => db.prepare(sql).all(...p);
  const users = all(`SELECT u.id, u.created, u.state FROM users u WHERE ${real}`);
  const states = users.map(u => { try { return JSON.parse(u.state); } catch { return {}; } });
  const passed = states.map(s => (s.done||[]).length), today = day(now);
  const active = since => one(`SELECT COUNT(DISTINCT s.user_id) n FROM seen s JOIN users u ON u.id=s.user_id WHERE ${real} AND s.name='active' AND s.day>=?`, since).n;
  const usersDid = (name, since) => one(`SELECT COUNT(DISTINCT s.user_id) n FROM seen s JOIN users u ON u.id=s.user_id WHERE ${real} AND s.name=? AND s.day>=?`, name, since).n;
  /* Returning learners: of the accounts at least N days old, how many were active on some day after the day they signed up. */
  const retention = n => { const cohort = users.filter(u => u.created && u.created <= now - n*TQ.DAY);
    if (!cohort.length) return {cohort:0, returned:0, rate:null};
    const back = cohort.filter(u => one(`SELECT 1 x FROM seen WHERE user_id=? AND name='active' AND day>? AND day<=? LIMIT 1`, u.id, day(u.created), day(u.created + n*TQ.DAY))).length;
    return {cohort:cohort.length, returned:back, rate:+(back/cohort.length).toFixed(3)}; };
  const features = Object.fromEntries([...new Set([...Object.values(SERVER_EVENTS), ...CLIENT_EVENTS])].sort().map(n => [n, usersDid(n, ago(now, 29))]));
  const trades30 = one(`SELECT COUNT(*) n, COUNT(DISTINCT t.user_id) traders FROM trades t JOIN users u ON u.id=t.user_id WHERE ${real} AND t.t>=?`, now - 30*TQ.DAY);
  const signups = since => users.filter(u => u.created && u.created >= since).length;
  return {
    asOf: new Date(now).toISOString(),
    note: 'Test accounts are excluded. Counts are accounts, not visits.',
    users: {total: users.length, testAccounts: one('SELECT COUNT(*) n FROM users WHERE is_test=1').n, signups7d: signups(now - 7*TQ.DAY), signups30d: signups(now - 30*TQ.DAY)},
    activity: {dau: active(today), wau: active(ago(now, 6)), mau: active(ago(now, 29))},
    retention: {day1: retention(1), day7: retention(7)},
    onboarding: {completed: usersDid('onboarding_done', '0000'), skipped: usersDid('onboarding_skip', '0000'), of: users.length},
    learning: {
      learnersStarted: states.filter(s => Object.keys(s.lsteps||{}).length || (s.done||[]).length).length,
      learnersPassedOne: passed.filter(n => n > 0).length,
      lessonsPassedTotal: passed.reduce((a, b) => a + b, 0),
      lessonsSkippedTotal: states.reduce((a, s) => a + (s.lskip||[]).length, 0),
      examsPassedTotal: states.reduce((a, s) => a + (s.exams||[]).length, 0),
      quizTakers30d: usersDid('quiz_submit', ago(now, 29)),
      averageCompletion: users.length ? +(passed.reduce((a, b) => a + b, 0) / users.length / 800).toFixed(4) : 0,
      completedUnit1: states.filter(s => [...Array(10).keys()].every(i => (s.done||[]).includes(i))).length,
    },
    trading: {trades30d: trades30.n, traders30d: trades30.traders},
    premiumInterest: {viewedPlans30d: usersDid('view_plans', ago(now, 29)), hitLockedFeature30d: usersDid('premium_locked', ago(now, 29)), startedPreview30d: usersDid('premium_preview', ago(now, 29))},
    features30d: features,
    feedback: Object.fromEntries(all('SELECT kind, COUNT(*) n FROM feedback GROUP BY kind').map(r => [r.kind, r.n])),
    errors: {server7d: one(`SELECT COUNT(*) n FROM errors WHERE source='server' AND t>=?`, now - 7*TQ.DAY).n, client7d: one(`SELECT COUNT(*) n FROM errors WHERE source='client' AND t>=?`, now - 7*TQ.DAY).n,
      latest: all('SELECT t, route, msg, source, rid FROM errors ORDER BY id DESC LIMIT 20')},
  };
}
module.exports = {schema, summary, SERVER_EVENTS, CLIENT_EVENTS, day};
