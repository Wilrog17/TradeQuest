const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), zlib = require('node:zlib');
const {promisify} = require('node:util');
const {DatabaseSync} = require('node:sqlite');
const TQ = require('./core');
const AN = require('./analytics');
const {createMarket} = require('./market');
const {createMailer} = require('./mailer');
const {seedDemo} = require('./demo');
const scrypt = promisify(crypto.scrypt);
const WEEK = 7*TQ.DAY;
/* Structured logs: one JSON object per line on stdout or stderr. Never pass request bodies, emails, passwords or tokens. */
const logLine = (level, msg, fields={}) => (level==='error' ? process.stderr : process.stdout).write(JSON.stringify({t:new Date().toISOString(), level, msg, ...fields})+'\n');

function createServer(dbFile = process.env.DB_FILE || path.join(__dirname,'tradequest.db'), market = createMarket(), mailer = createMailer()) {
  const db = new DatabaseSync(dbFile);
  /* WAL lets the backup tool and readers work while the server writes; the busy timeout waits instead of failing. */
  db.exec('PRAGMA busy_timeout=5000;'); if (dbFile!==':memory:') db.exec('PRAGMA journal_mode=WAL;');
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, hash BLOB NOT NULL,
      adult_on TEXT NOT NULL, state TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS trades(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, round INTEGER NOT NULL,
      t INTEGER NOT NULL, k TEXT NOT NULL, side TEXT NOT NULL, qty INTEGER NOT NULL, price REAL NOT NULL, total REAL NOT NULL, realized REAL, cash REAL NOT NULL);
    CREATE INDEX IF NOT EXISTS trades_user ON trades(user_id, round, t);
    CREATE TABLE IF NOT EXISTS tokens(hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, kind TEXT NOT NULL,
      expires INTEGER NOT NULL, email TEXT);`);
  /* Columns added after launch. Adding a column keeps every existing row; older accounts start unverified. */
  const cols = db.prepare('PRAGMA table_info(users)').all().map(c=>c.name);
  if (!cols.includes('verified')) db.exec('ALTER TABLE users ADD COLUMN verified INTEGER NOT NULL DEFAULT 0');
  if (!cols.includes('created')) db.exec('ALTER TABLE users ADD COLUMN created INTEGER');
  /* Beta analytics tables and the test-account flag (see analytics.js). Additive only: existing rows are kept. */
  AN.schema(db);
  /* Public demo sandboxes (DEMO_MODE=1) are marked, so only they are ever cleaned up. Additive, default 0. */
  if (!db.prepare('PRAGMA table_info(users)').all().some(c=>c.name==='demo')) db.exec('ALTER TABLE users ADD COLUMN demo INTEGER NOT NULL DEFAULT 0');
  const markSeen = db.prepare('INSERT OR IGNORE INTO seen(user_id, day, name) VALUES(?,?,?)');
  const seen = (userId, name, t=Date.now()) => { try { markSeen.run(userId, AN.day(t), name); } catch {} };
  /* The admin dashboard is off unless ADMIN_TOKEN is set. The token is compared in constant time and only ever sent
     in a request header, never in an address, so it does not end up in logs or browser history. */
  const ADMIN = process.env.ADMIN_TOKEN && process.env.ADMIN_TOKEN.length >= 24 ? crypto.createHash('sha256').update(process.env.ADMIN_TOKEN).digest() : null;
  const isAdmin = req => !!ADMIN && crypto.timingSafeEqual(crypto.createHash('sha256').update(String(req.headers['x-admin-token']||'')).digest(), ADMIN);
  const APP_URL = (process.env.APP_URL || 'http://localhost:'+(process.env.PORT||3000)).replace(/\/+$/,'');
  const HOUR = 36e5;
  /* Public portfolio demo. Off unless DEMO_MODE=1. Each visitor gets a private sandbox account with demonstration
     data (see demo.js), with no email, password or date of birth asked. Sandboxes are deleted after DEMO_TTL_HOURS
     (default 24), together with their trades, sessions and feedback (ON DELETE CASCADE); real accounts are never touched.
     Email-and-password accounts are turned off while it is on, so the demo collects no personal details. */
  const DEMO = process.env.DEMO_MODE==='1';
  const DEMO_HOURS = Math.min(168, Math.max(1, Number(process.env.DEMO_TTL_HOURS)||24));
  const DEMO_MAX = Math.max(1, Math.floor(Number(process.env.DEMO_MAX_SANDBOXES)||2000));
  const DEMO_OFF = ['signup','login','resetRequest','resetConfirm','verifyConfirm','verifyRequest','changeEmail','changePassword'];
  const purgeDemo = () => db.prepare('DELETE FROM users WHERE demo=1 AND created<=?').run(Date.now()-DEMO_HOURS*HOUR).changes;
  if (DEMO) purgeDemo();
  const demoTimer = DEMO ? setInterval(() => { try { purgeDemo(); } catch {} }, HOUR) : null;
  demoTimer?.unref();
  const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length<=254;
  const validPw = p => p.length>=10 && p.length<=200;
  const checkPw = async (u, pw) => crypto.timingSafeEqual(await scrypt(String(pw||''), u.salt, 64), u.hash);
  /* Simulated trades only. Rows are written in the same transaction as the learner record that they change. */
  const addTrade = db.prepare('INSERT INTO trades(user_id,round,t,k,side,qty,price,total,realized,cash) VALUES(?,?,?,?,?,?,?,?,?,?)');
  const tradeCols = 'round,t,k,side,qty,price,total,realized,cash';
  const sha = t => crypto.createHash('sha256').update(t).digest('hex');
  /* One-time links for password reset and email verification. Only a hash of the token is stored. */
  const issue = (userId, kind, ttl, email=null) => {
    const token = crypto.randomBytes(32).toString('hex');
    db.prepare('DELETE FROM tokens WHERE (user_id=? AND kind=?) OR expires<=?').run(userId, kind, Date.now());
    db.prepare('INSERT INTO tokens VALUES(?,?,?,?,?)').run(sha(token), userId, kind, Date.now()+ttl, email);
    return token;
  };
  const redeem = (token, kind) => {
    const row = typeof token==='string' && token.length<200 && db.prepare('SELECT * FROM tokens WHERE hash=? AND kind=? AND expires>?').get(sha(token), kind, Date.now());
    if (row) db.prepare('DELETE FROM tokens WHERE hash=?').run(row.hash);
    return row || null;
  };
  const sendVerify = (u, email=u.email) => mailer.send(email, 'Confirm your TradeQuest email',
    `Confirm this email address for your TradeQuest account by opening this link within 24 hours:\n${APP_URL}/#verify/${issue(u.id,'verify',24*HOUR,email)}\n\nIf you did not ask for this, you can ignore this message.`);
  /* Rate limits, kept in the database so a restart does not reset them. Each kind of attempt has its own key and
     limit within a 10-minute window, so a class signing up from one address is not blocked by one shared count:
       ip:<address>      every login attempt from an address        100
       fail:<email>      failed logins for one email                 10  (a guesser can lock that email for up to 10 minutes)
       signup:<address>  new accounts from an address                30
       reset:<address>   password-reset requests and confirmations   10
       acct:<user id>    password-checked account changes            10
       feedback:<user>   feedback and bug reports                     5
       cerr:<user>       browser error reports                       20
       admin:<address>   admin requests with a wrong token           20
       demo:<address>    new demo sandboxes (DEMO_MODE only)         20 */
  db.exec('CREATE TABLE IF NOT EXISTS attempts(key TEXT NOT NULL, t INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS attempts_key ON attempts(key, t);');
  const WINDOW = 600000, LIMITS = {ip:100, fail:10, signup:30, reset:10, acct:10, feedback:5, cerr:20, admin:20, demo:20};
  /* Rows older than the window are never needed: clear them at start too, so a quiet server does not keep addresses or emails. */
  db.prepare('DELETE FROM attempts WHERE t<=?').run(Date.now()-WINDOW);
  const count = key => db.prepare('SELECT COUNT(*) n FROM attempts WHERE key=? AND t>?').get(String(key), Date.now()-WINDOW).n;
  const note = key => { const now = Date.now(); db.prepare('DELETE FROM attempts WHERE t<=?').run(now-WINDOW); db.prepare('INSERT INTO attempts VALUES(?,?)').run(String(key), now); };
  /* Records one attempt and says whether the limit for that kind is now exceeded. */
  const limited = (kind, id) => { const key = kind+':'+id; note(key); return count(key) > LIMITS[kind]; };
  /* Behind a reverse proxy (TRUST_PROXY=1), the client address is the last X-Forwarded-For entry, the one the proxy added.
     Without it the header is ignored, because anyone can send it. */
  const TRUST_PROXY = process.env.TRUST_PROXY==='1';
  const clientIp = req => { const xf = TRUST_PROXY && String(req.headers['x-forwarded-for']||'').split(',').map(x=>x.trim()).filter(Boolean).pop(); return xf || req.socket.remoteAddress; };
  const PROD = process.env.NODE_ENV==='production';
  const isHttps = req => req.socket.encrypted || (TRUST_PROXY && req.headers['x-forwarded-proto']==='https');
  const cookieFor = req => (name,val,maxAge) => `${name}=${val}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${PROD||isHttps(req)?'; Secure':''}`;
  /* Sent with every response. HSTS only in production or over HTTPS, so local development over HTTP still works. */
  const baseHeaders = req => ({'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()','Cross-Origin-Opener-Policy':'same-origin',
    ...(PROD||isHttps(req) ? {'Strict-Transport-Security':'max-age=31536000; includeSubDomains'} : {})});
  const files = {'/admin':['admin.html','text/html'], '/admin.js':['admin.js','text/javascript'], '/':['index.html','text/html'], '/app.js':['app.js','text/javascript'], '/theme.js':['theme.js','text/javascript'], '/charts.js':['charts.js','text/javascript'], '/lessons.js':['lessons.js','text/javascript'], '/pages.js':['pages.js','text/javascript'], '/styles.css':['styles.css','text/css'],
    ...Object.fromEntries(fs.readdirSync(path.join(__dirname,'fonts')).filter(f=>f.endsWith('.woff2')).map(f=>['/fonts/'+f,['fonts/'+f,'font/woff2']]))};

  /* Server errors are kept for the admin view: time, route, request id and the error message. No request data. */
  const logError = (route, rid, e, source='server') => { const msg = String(e?.message||e).slice(0,300);
    try { db.prepare('INSERT INTO errors(t,route,rid,msg,source) VALUES(?,?,?,?,?)').run(Date.now(), String(route).slice(0,60), rid, msg, source); db.prepare('DELETE FROM errors WHERE id <= (SELECT MAX(id) FROM errors) - 1000').run(); } catch {}
    logLine('error', source==='server' ? 'request failed' : 'client error', {rid, route, err:msg, ...(source==='server' && e?.stack ? {stack:String(e.stack).split('\n').slice(0,6).join(' | ')} : {})}); };
  /* Text files are read and gzipped once, then served from memory. Fonts are already compressed. */
  const fileCache = new Map();
  const fileBody = f => { if (!fileCache.has(f) || !PROD) { const raw = fs.readFileSync(path.join(__dirname,f)); fileCache.set(f, {raw, gz: f.endsWith('.woff2') ? null : zlib.gzipSync(raw)}); } return fileCache.get(f); };
  const gzipOK = req => /\bgzip\b/.test(String(req.headers['accept-encoding']||''));

  const server = http.createServer(async (req,res) => {
    const cookie = cookieFor(req), rid = crypto.randomBytes(6).toString('hex'), started = Date.now();
    res.setHeader('X-Request-Id', rid);
    const send = (code, body, headers={}) => {
      let out = Buffer.from(JSON.stringify(body)); const extra = {};
      if (out.length > 1024 && gzipOK(req)) { out = zlib.gzipSync(out); extra['Content-Encoding'] = 'gzip'; }
      res.writeHead(code,{...baseHeaders(req),'Content-Type':'application/json','Cache-Control':'no-store',"Content-Security-Policy":"default-src 'none'; frame-ancestors 'none'",'Vary':'Accept-Encoding',...extra,...headers}); res.end(out); };
    res.on('finish', () => { if (res.statusCode>=500 || Date.now()-started>2000) logLine(res.statusCode>=500?'error':'warn', 'slow or failed request', {rid, method:req.method, route:req.url.split('?')[0].slice(0,60), status:res.statusCode, ms:Date.now()-started}); });
    try {
      const url = req.url.split('?')[0];
      if (req.method==='GET' && Object.hasOwn(files,url)) {
        const [f,type] = files[url], font = type==='font/woff2', {raw, gz} = fileBody(f), zip = gz && gzipOK(req);
        res.writeHead(200,{...baseHeaders(req),'Content-Type':font?type:type+'; charset=utf-8', 'Cache-Control':font?'public, max-age=31536000, immutable':f.startsWith('admin')?'no-store':'no-cache', 'Vary':'Accept-Encoding', ...(f.startsWith('admin')?{'X-Robots-Tag':'noindex, nofollow'}:{}), ...(zip?{'Content-Encoding':'gzip'}:{}),
          'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"});
        return res.end(zip ? gz : raw);
      }
      /* Health check for a load balancer or uptime monitor: the process is up and the database answers. */
      if (req.method==='GET' && url==='/health') {
        try { db.prepare('SELECT 1').get(); return send(200,{ok:true}); } catch { return send(503,{ok:false}); }
      }
      if (req.method!=='POST' || !url.startsWith('/api/')) return send(404,{error:'Not found.'});
      // Cross-site forms cannot send a JSON content type.
      if (!String(req.headers['content-type']).startsWith('application/json')) return send(415,{error:'JSON only.'});
      let raw=''; for await (const c of req) { raw+=c; if (raw.length>10000) return send(413,{error:'Too large.'}); }
      let body; try { body = JSON.parse(raw||'{}'); } catch { return send(400,{error:'Bad request.'}); }
      if (!body || typeof body!=='object') return send(400,{error:'Bad request.'});
      const name = url.slice(5), now = Date.now();
      if (name.startsWith('admin/')) {
        if (!ADMIN) return send(404,{error:'Not found.'});
        if (!isAdmin(req)) { limited('admin', clientIp(req)); return send(count('admin:'+clientIp(req)) > LIMITS.admin ? 429 : 403, {error:'Admin token required.'}); }
        if (name==='admin/summary') return send(200,{result:AN.summary(db, now)});
        /* Feedback for review: the account is shown by number only, never by email. */
        if (name==='admin/feedback') return send(200,{result:{feedback: db.prepare(`SELECT f.id, f.t, f.kind, f.text, f.screen, f.ref, f.rating, f.status, f.user_id AS account, u.is_test AS test
          FROM feedback f JOIN users u ON u.id=f.user_id ORDER BY f.id DESC LIMIT 200`).all()}});
        if (name==='admin/feedbackStatus') {
          if (!['new','seen','fixed','wontfix'].includes(body.status) || !Number.isInteger(body.id)) return send(400,{error:'Bad request.'});
          db.prepare('UPDATE feedback SET status=? WHERE id=?').run(body.status, body.id); return send(200,{result:{ok:true}});
        }
        return send(404,{error:'Not found.'});
      }
      body.k = TQ.canon(body.k);
      const cookies = Object.fromEntries((req.headers.cookie||'').split(';').map(c=>c.trim().split('=')));

      const symbols = TQ.COMPANIES.map(c=>c.k);
      const meOf = id => { const u = db.prepare('SELECT email, verified, demo FROM users WHERE id=?').get(id); return u ? {email:u.email, verified:!!u.verified, mail:mailer.available, ...(u.demo?{demo:true, demoHours:DEMO_HOURS}:{})} : null; };
      const viewOf = (state, quotes, id) => ({...TQ.view(state,now,body.tz), quotes, me: id ? meOf(id) : undefined});
      const login = async (id, state) => {
        const quotes = await market.quotes(symbols);
        db.prepare('DELETE FROM sessions WHERE expires<=?').run(now);
        const token = crypto.randomBytes(32).toString('hex');
        db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(sha(token), id, now+WEEK);
        send(200,{view:viewOf(state,quotes,id)},{'Set-Cookie':cookie('tq',token,WEEK/1000)});
      };
      /* What the page needs to know before anyone signs in. */
      if (name==='config') return send(200,{result:{demo:DEMO, ...(DEMO?{demoHours:DEMO_HOURS}:{})}});
      if (name==='demoStart') {
        if (!DEMO) return send(404,{error:'Not found.'});
        if (limited('demo', clientIp(req))) return send(429,{error:'Too many demo sandboxes from this network. Wait a few minutes.'});
        purgeDemo();
        if (db.prepare('SELECT COUNT(*) n FROM users WHERE demo=1').get().n >= DEMO_MAX) return send(503,{error:'The demo is busy right now. Please try again later.'});
        const quotes = await market.quotes(symbols), current = k => { const q = quotes.find(x=>x.symbol===k); return q && !q.error && !q.stale ? q.price : null; };
        const {state, trades} = seedDemo(now, {priceAt: market.priceAt ? (k,t)=>market.priceAt(k,t) : null, current});
        /* No usable password: the hash is random bytes that no password produces, and login is off in demo mode anyway.
           is_test keeps sandboxes out of the beta analytics. */
        const email = `demo-${crypto.randomBytes(9).toString('hex')}@demo.invalid`;
        let id; db.exec('BEGIN');
        try {
          id = db.prepare("INSERT INTO users(email,salt,hash,adult_on,state,created,demo,is_test) VALUES(?,?,?,'',?,?,1,1)").run(email, crypto.randomBytes(16), crypto.randomBytes(64), JSON.stringify(state), now).lastInsertRowid;
          for (const x of trades) addTrade.run(id, x.round, x.t, x.k, x.side, x.qty, x.price, x.total, x.realized, x.cash);
          db.exec('COMMIT');
        } catch (e) { db.exec('ROLLBACK'); throw e; }
        return await login(id, state);
      }
      if (DEMO && DEMO_OFF.includes(name)) return send(403,{error:'Email-and-password accounts are turned off in this public demo. Use “Start the demo” for a private sandbox instead.'});
      if (name==='resetRequest') {
        /* Same answer whether or not the email has an account, so the form cannot be used to find accounts. */
        if (limited('reset', clientIp(req))) return send(429,{error:'Too many tries. Wait a few minutes.'});
        if (!mailer.available) return send(503,{error:'Password reset by email is not available yet. Contact support for help.'});
        const u = db.prepare('SELECT * FROM users WHERE email=?').get(String(body.email||'').trim().toLowerCase());
        if (u) mailer.send(u.email, 'Reset your TradeQuest password',
          `Open this link within one hour to choose a new password:\n${APP_URL}/#reset/${issue(u.id,'reset',HOUR)}\n\nIf you did not ask for this, you can ignore this message. Your password has not changed.`);
        return send(200,{result:{sent:true}});
      }
      if (name==='resetConfirm') {
        if (limited('reset', clientIp(req))) return send(429,{error:'Too many tries. Wait a few minutes.'});
        const pw = String(body.password||'');
        if (!validPw(pw)) return send(400,{error:'Use a password of at least 10 characters.'});
        const row = redeem(body.token,'reset');
        if (!row) return send(400,{error:'This reset link has expired or was already used. Ask for a new one.'});
        const salt = crypto.randomBytes(16), hash = await scrypt(pw,salt,64);
        db.prepare('UPDATE users SET salt=?, hash=? WHERE id=?').run(salt,hash,row.user_id);
        db.prepare('DELETE FROM sessions WHERE user_id=?').run(row.user_id); // every old session ends
        const u = db.prepare('SELECT * FROM users WHERE id=?').get(row.user_id);
        return await login(u.id, TQ.migrate(JSON.parse(u.state)));
      }
      if (name==='verifyConfirm') {
        const row = redeem(body.token,'verify');
        if (!row) return send(400,{error:'This confirmation link has expired or was already used.'});
        const u = db.prepare('SELECT * FROM users WHERE id=?').get(row.user_id);
        if (row.email && row.email!==u.email) {
          try { db.prepare('UPDATE users SET email=?, verified=1 WHERE id=?').run(row.email, u.id); }
          catch { return send(409,{error:'That email already has an account.'}); }
        } else db.prepare('UPDATE users SET verified=1 WHERE id=?').run(u.id);
        return send(200,{result:{verified:true}});
      }
      if (name==='signup' || name==='login') {
        const email = String(body.email||'').trim().toLowerCase(), pw = String(body.password||''), ip = clientIp(req);
        if (name==='login') {
          if (limited('ip', ip) || count('fail:'+email) >= LIMITS.fail) return send(429,{error:'Too many tries. Wait a few minutes.'});
          const u = db.prepare('SELECT * FROM users WHERE email=?').get(email);
          const hash = await scrypt(pw, u ? u.salt : 'none', 64);
          if (!u || !crypto.timingSafeEqual(hash,u.hash)) { note('fail:'+email); return send(401,{error:'Email or password is incorrect.'}); }
          seen(u.id, 'active', now);
          return await login(u.id, TQ.migrate(JSON.parse(u.state)));
        }
        if (limited('signup', ip)) return send(429,{error:'Too many new accounts from this network. Wait a few minutes.'});
        const years = TQ.age(String(body.birth||''), now);
        if (years===null) return send(400,{error:'Enter your date of birth.'});
        // Under 13: store nothing about the child, and remember the answer in this browser for a day.
        if (cookies.tq_age || years<13) return send(403,{error:'TradeQuest is for ages 13 and up.'},{'Set-Cookie':cookie('tq_age','1',86400)});
        if (!validEmail(email)) return send(400,{error:'Enter a valid email address.'});
        if (!validPw(pw)) return send(400,{error:'Use a password of at least 10 characters.'});
        const salt = crypto.randomBytes(16), hash = await scrypt(pw,salt,64), state = TQ.fresh(now);
        /* Only learners under 18 need a date kept: the day they turn 18. Adults keep no birth date at all. */
        const birth = String(body.birth), adultOn = years>=18 ? '' : (Number(birth.slice(0,4))+18)+birth.slice(4,10);
        let id; try { id = db.prepare('INSERT INTO users(email,salt,hash,adult_on,state,created) VALUES(?,?,?,?,?,?)').run(email,salt,hash,adultOn,JSON.stringify(state),now).lastInsertRowid; }
        catch { return send(409,{error:'That email already has an account. Log in instead.'}); }
        sendVerify({id, email}); seen(id, 'signup', now); seen(id, 'active', now);
        return await login(id,state);
      }

      const session = () => cookies.tq && db.prepare('SELECT u.* FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.token=? AND s.expires>?').get(sha(cookies.tq), now);
      const me = session();
      if (!me) return send(401,{error:'Please log in.'});
      seen(me.id, 'active', now);
      if (name==='track') {
        /* Screens and features the browser reports. Only names on the list are kept; anything else is ignored. */
        if (AN.CLIENT_EVENTS.includes(body.event)) seen(me.id, body.event, now);
        return send(200,{result:{ok:true}});
      }
      if (name==='feedback') {
        const kind = ['feedback','bug','idea'].includes(body.kind) ? body.kind : null, text = String(body.text||'').trim();
        if (!kind) return send(400,{error:'Choose feedback, a bug or an idea.'});
        if (text.length < 3) return send(400,{error:'Write a few words, then send.'});
        if (text.length > 2000) return send(400,{error:'Keep it under 2,000 characters.'});
        if (limited('feedback', me.id)) return send(429,{error:'Thanks! You have sent a lot just now. Try again in a few minutes.'});
        const str = v => typeof v==='string' ? v : '', screen = /^[a-z]{1,20}$/.test(str(body.screen)) ? body.screen : null, ref = /^[0-9a-f]{12}$/.test(str(body.ref)) ? body.ref : null;
        const rating = Number.isInteger(body.rating) && body.rating>=1 && body.rating<=5 ? body.rating : null;
        db.prepare('INSERT INTO feedback(user_id,t,kind,text,screen,ref,rating) VALUES(?,?,?,?,?,?,?)').run(me.id, now, kind, text, screen, ref, rating);
        return send(200,{result:{sent:true}});
      }
      if (name==='clientError') {
        /* A browser error: the message and the screen name only (never the full address, which can hold a reset link). */
        if (!limited('cerr', me.id)) logError(typeof body.screen==='string' && /^[a-z]{1,20}$/.test(body.screen) ? '#'+body.screen : '#', 'client', String(body.msg||'unknown').replace(/[0-9a-f]{32,}/g,'[token]').replace(/[^\s@"'<>]+@[^\s@"'<>]+/g,'[email]').slice(0,300), 'client');
        return send(200,{result:{ok:true}});
      }
      /* Account changes that need the current password. Wrong guesses count toward the same limit as logins. */
      if (['delete','changePassword','changeEmail'].includes(name)) {
        const u = session();
        /* A demo sandbox has no password; its owner is whoever holds the session, so ending it needs no password. */
        if (name==='delete' && u.demo) { db.prepare('DELETE FROM users WHERE id=?').run(u.id); return send(200,{},{'Set-Cookie':cookie('tq','',0)}); }
        if (limited('acct', u.id)) return send(429,{error:'Too many tries. Wait a few minutes.'});
        if (!await checkPw(u, name==='changePassword' ? body.current : body.password)) return send(403,{error:'Your current password is not correct.'});
        if (name==='delete') { db.prepare('DELETE FROM users WHERE id=?').run(u.id); return send(200,{},{'Set-Cookie':cookie('tq','',0)}); }
        if (name==='changePassword') {
          const pw = String(body.password||'');
          if (!validPw(pw)) return send(400,{error:'Use a new password of at least 10 characters.'});
          const salt = crypto.randomBytes(16), hash = await scrypt(pw,salt,64);
          db.prepare('UPDATE users SET salt=?, hash=? WHERE id=?').run(salt,hash,u.id);
          db.prepare('DELETE FROM sessions WHERE user_id=? AND token<>?').run(u.id, sha(cookies.tq)); // other devices are signed out
          return send(200,{result:{changed:true}});
        }
        const email = String(body.email||'').trim().toLowerCase();
        if (!validEmail(email)) return send(400,{error:'Enter a valid email address.'});
        if (email===u.email) return send(400,{error:'That is already your email address.'});
        if (db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) return send(409,{error:'That email already has an account.'});
        /* With email available, the change takes effect when the new address is confirmed. Without it, it applies now, unverified. */
        if (mailer.available) { sendVerify(u, email); return send(200,{result:{pending:email}}); }
        db.prepare('UPDATE users SET email=?, verified=0 WHERE id=?').run(email,u.id);
        return send(200,{result:{changed:email}});
      }
      if (name==='logout') {
        /* Leaving a demo sandbox deletes it: without a password nobody could return to it. */
        if (me.demo) db.prepare('DELETE FROM users WHERE id=?').run(me.id);
        else db.prepare('DELETE FROM sessions WHERE token=?').run(sha(cookies.tq));
        return send(200,{},{'Set-Cookie':cookie('tq','',0)});
      }
      if (name==='verifyRequest') {
        const u = session();
        if (u.verified) return send(200,{result:{verified:true}});
        if (!mailer.available) return send(503,{error:'Email confirmation is not available yet.'});
        sendVerify(u); return send(200,{result:{sent:true}});
      }
      if (name==='export') {
        /* Everything stored about the learner, as JSON. Password hashes and session tokens are left out. */
        const u = session();
        const trades = db.prepare(`SELECT ${tradeCols} FROM trades WHERE user_id=? ORDER BY id`).all(u.id);
        return send(200,{result:{exported:new Date(now).toISOString(), account:{email:u.email, verified:!!u.verified, created:u.created?new Date(u.created).toISOString():null, adultOn:u.adult_on||null},
          progress:TQ.migrate(JSON.parse(u.state)), trades, feedback:db.prepare('SELECT t, kind, text, screen, rating, status FROM feedback WHERE user_id=? ORDER BY id').all(u.id),
          activityDays:db.prepare('SELECT day, name FROM seen WHERE user_id=? ORDER BY day').all(u.id)}});
      }
      // No payment provider yet. Only a verified provider webhook may ever write state.sub.
      if (name==='checkout') return send(501,{error:'Payments are not available yet. You have not been charged.'});
      /* Prices only, for the live ticker on market screens: no account record is read or written. */
      if (name==='quotes') return send(200,{result:{quotes:await market.quotes(symbols)}});
      if (name==='candles') {
        if (!symbols.includes(body.k)) return send(400,{error:'Unknown symbol.'});
        return send(200,{result:await market.candles(body.k, body.range)});
      }
      if (name==='news') {
        /* Fictional market news, newest first, never from the future. k adds that company's news to market-wide news. */
        if (body.k!==undefined && !symbols.includes(body.k)) return send(400,{error:'Unknown symbol.'});
        const days = Number.isInteger(body.days) && body.days>0 && body.days<=90 ? body.days : 14;
        return send(200,{result:{news: market.news ? await market.news(body.k ?? null, days) : [], fictional:true}});
      }
      /* Simulated risk profile of every company (beta and typical yearly swing), for Premium portfolio insights. */
      if (name==='profiles') return send(200,{result:{profiles: market.profile ? Object.fromEntries(symbols.map(k=>[k, market.profile(k)])) : null, marketVol: market.marketVol ?? null}});
      if (name==='company') {
        if (!symbols.includes(body.k)) return send(400,{error:'Unknown symbol.'});
        return send(200,{result:{risk: market.profile ? market.profile(body.k) : null}});
      }
      if (name==='trades') {
        /* Trade history, newest first. Defaults to the current round; a symbol narrows it. */
        const u = session(), st = TQ.migrate(JSON.parse(u.state));
        const limit = Number.isInteger(body.limit) && body.limit>0 && body.limit<=(body.k!==undefined?500:200) ? body.limit : 50;
        const since = Number.isFinite(body.since) ? body.since : 0; // chart markers ask only for the visible time window
        const offset = Number.isInteger(body.offset) && body.offset>=0 ? body.offset : 0;
        const round = Number.isInteger(body.round) ? body.round : st.round;
        const rows = body.k!==undefined
          ? (symbols.includes(body.k) ? db.prepare(`SELECT ${tradeCols} FROM trades WHERE user_id=? AND round=? AND k=? AND t>=? ORDER BY id DESC LIMIT ? OFFSET ?`).all(u.id,round,body.k,since,limit+1,offset) : null)
          : db.prepare(`SELECT ${tradeCols} FROM trades WHERE user_id=? AND round=? ORDER BY id DESC LIMIT ? OFFSET ?`).all(u.id,round,limit+1,offset);
        if (!rows) return send(400,{error:'Unknown symbol.'});
        return send(200,{result:{trades:rows.slice(0,limit), more:rows.length>limit, round}});
      }
      if (name==='performance') {
        /* Simulated portfolio value over time, replayed from this round's trades. */
        const range = Object.hasOwn(TQ.PERF_RANGES,body.range) ? body.range : '1M';
        const u = session(), st = TQ.migrate(JSON.parse(u.state));
        const trades = db.prepare(`SELECT ${tradeCols} FROM trades WHERE user_id=? AND round=? ORDER BY id`).all(u.id, st.round);
        const times = TQ.perfTimes(range, now, st.start.t);
        const quotes = await market.quotes(symbols), current = k => (quotes.find(q=>q.symbol===k)||{}).price;
        const priceAt = market.priceAt ? (k,t) => market.priceAt(k,t) : (k) => current(k);
        const grants = st.capital.grants.filter(g => g.round===st.round);
        return send(200,{result:{range, start:TQ.roundCapital(st), points:TQ.performance(st.start, trades, times, priceAt, grants), estimated:!market.priceAt}});
      }

      // Wait for prices BEFORE reading the record: nothing may await between reading and saving it.
      const quotes = await market.quotes(symbols);
      const user = session();
      if (!user) return send(401,{error:'Please log in.'});
      const state = TQ.migrate(JSON.parse(user.state));
      const q = quotes.find(x=>x.symbol===body.k);
      const price = q && !q.error && !q.stale ? q.price : null;
      /* Loading the state also credits any capital milestone already reached (for example, after an update). */
      const result = name==='state' ? (TQ.grantCapital(state, now), {}) : TQ.act(state,name,body,{now,price});
      if (result.error) return send(400,{...result, view:viewOf(state,quotes,user.id)});
      db.exec('BEGIN');
      try {
        db.prepare('UPDATE users SET state=? WHERE id=?').run(JSON.stringify(state), user.id);
        const x = result.duplicate ? null : result.trade; // a repeated order id was already written once
        if (x) addTrade.run(user.id, x.round, x.t, x.k, x.side, x.qty, x.price, x.total, x.realized, x.cash);
        db.exec('COMMIT');
      } catch (e) { db.exec('ROLLBACK'); throw e; }
      if (Object.hasOwn(AN.SERVER_EVENTS, name)) seen(user.id, AN.SERVER_EVENTS[name], now);
      /* The app sends a check one answer at a time; the last answer carries the result as result.final. */
      const quiz = name==='quizSubmit' ? result : name==='quizAnswer' ? result?.final : null;
      if (quiz && name==='quizAnswer') seen(user.id, 'quiz_submit', now);
      if (quiz?.passed) seen(user.id, 'lesson_pass', now);
      send(200,{result, view:viewOf(state,quotes,user.id)});
    } catch (e) { logError(req.url.split('?')[0], rid, e); if (!res.headersSent) send(500,{error:`Something went wrong. Try again. (Reference ${rid})`}); }
  });
  server.db = db;
  server.on('close', () => { if (demoTimer) clearInterval(demoTimer); try { db.close(); } catch {} });
  return server;
}
module.exports = {createServer, logLine};
if (require.main===module) {
  /* In production the database must live on storage that survives deploys, so its path has to be given explicitly. */
  if (process.env.NODE_ENV==='production' && !process.env.DB_FILE) { logLine('error', 'DB_FILE must be set in production to a file on a persistent volume. Refusing to start.'); process.exit(1); }
  const port = process.env.PORT||3000, dbFile = process.env.DB_FILE || path.join(__dirname,'tradequest.db');
  /* HOST=127.0.0.1 keeps the app reachable only through a reverse proxy on the same machine (needed with TRUST_PROXY=1,
     or anyone reaching the port directly could forge X-Forwarded-For). Unset: every interface, as before. */
  const host = process.env.HOST || undefined;
  const server = createServer(dbFile).listen(port, host, ()=>logLine('info', 'TradeQuest started', {url:'http://'+(host||'localhost')+':'+port, host:host||'all interfaces', db:dbFile, market:process.env.MARKET_PROVIDER||'sim', demo:process.env.DEMO_MODE==='1', production:process.env.NODE_ENV==='production'}));
  /* Graceful shutdown: stop taking new connections, let requests in flight finish, close the database, then exit. */
  const stop = sig => { logLine('info', 'shutting down', {signal:sig}); server.close(() => { try { server.db.close(); } catch {} process.exit(0); }); server.closeIdleConnections?.(); setTimeout(() => process.exit(1), 10000).unref(); };
  /* Last line of defence: a stray rejected promise is logged instead of taking every learner's session down. */
  process.on('unhandledRejection', e => logLine('error', 'unhandled rejection', {err:String(e?.message||e).slice(0,300)}));
  process.on('SIGTERM', () => stop('SIGTERM')); process.on('SIGINT', () => stop('SIGINT'));
}
