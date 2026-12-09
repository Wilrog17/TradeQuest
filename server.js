const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const {promisify} = require('node:util');
const {DatabaseSync} = require('node:sqlite');
const TQ = require('./core');
const {createMarket} = require('./market');
const scrypt = promisify(crypto.scrypt);
const WEEK = 7*TQ.DAY;

function createServer(dbFile = process.env.DB_FILE || path.join(__dirname,'tradequest.db'), market = createMarket()) {
  const db = new DatabaseSync(dbFile);
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, hash BLOB NOT NULL,
      adult_on TEXT NOT NULL, state TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL);`);
  const sha = t => crypto.createHash('sha256').update(t).digest('hex');
  const hits = new Map();
  const limited = ip => { const now=Date.now(), h=(hits.get(ip)||[]).filter(t=>now-t<600000); h.push(now); hits.set(ip,h); return h.length>20; };
  const secure = process.env.NODE_ENV==='production' ? '; Secure' : '';
  const cookie = (name,val,maxAge) => `${name}=${val}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure}`;
  const files = {'/':['index.html','text/html'], '/app.js':['app.js','text/javascript'], '/charts.js':['charts.js','text/javascript'], '/lessons.js':['lessons.js','text/javascript'], '/styles.css':['styles.css','text/css']};

  return http.createServer(async (req,res) => {
    const send = (code, body, headers={}) => { res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}); res.end(JSON.stringify(body)); };
    try {
      const url = req.url.split('?')[0];
      if (req.method==='GET' && Object.hasOwn(files,url)) {
        const [f,type] = files[url];
        res.writeHead(200,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer',
          'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"});
        return res.end(fs.readFileSync(path.join(__dirname,f)));
      }
      if (req.method!=='POST' || !url.startsWith('/api/')) return send(404,{error:'Not found.'});
      // Cross-site forms cannot send a JSON content type.
      if (!String(req.headers['content-type']).startsWith('application/json')) return send(415,{error:'JSON only.'});
      let raw=''; for await (const c of req) { raw+=c; if (raw.length>10000) return send(413,{error:'Too large.'}); }
      let body; try { body = JSON.parse(raw||'{}'); } catch { return send(400,{error:'Bad request.'}); }
      if (!body || typeof body!=='object') return send(400,{error:'Bad request.'});
      const name = url.slice(5), now = Date.now();
      const cookies = Object.fromEntries((req.headers.cookie||'').split(';').map(c=>c.trim().split('=')));

      const symbols = TQ.COMPANIES.map(c=>c.k);
      const viewOf = (state, quotes) => ({...TQ.view(state,now,body.tz), quotes});
      const login = async (id, state) => {
        const quotes = await market.quotes(symbols);
        db.prepare('DELETE FROM sessions WHERE expires<=?').run(now);
        const token = crypto.randomBytes(32).toString('hex');
        db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(sha(token), id, now+WEEK);
        send(200,{view:viewOf(state,quotes)},{'Set-Cookie':cookie('tq',token,WEEK/1000)});
      };
      if (name==='signup' || name==='login') {
        if (limited(req.socket.remoteAddress)) return send(429,{error:'Too many tries. Wait a few minutes.'});
        const email = String(body.email||'').trim().toLowerCase(), pw = String(body.password||'');
        if (name==='login') {
          const u = db.prepare('SELECT * FROM users WHERE email=?').get(email);
          const hash = await scrypt(pw, u ? u.salt : 'none', 64);
          if (!u || !crypto.timingSafeEqual(hash,u.hash)) return send(401,{error:'Email or password is incorrect.'});
          return login(u.id, TQ.migrate(JSON.parse(u.state)));
        }
        const years = TQ.age(String(body.birth||''), now);
        if (years===null) return send(400,{error:'Enter your date of birth.'});
        // Under 13: store nothing about the child, and remember the answer in this browser for a day.
        if (cookies.tq_age || years<13) return send(403,{error:'TradeQuest is for ages 13 and up.'},{'Set-Cookie':cookie('tq_age','1',86400)});
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254) return send(400,{error:'Enter a valid email address.'});
        if (pw.length<10 || pw.length>200) return send(400,{error:'Use a password of at least 10 characters.'});
        const salt = crypto.randomBytes(16), hash = await scrypt(pw,salt,64), state = TQ.fresh();
        const adultOn = (Number(body.birth.slice(0,4))+18)+body.birth.slice(4);
        let id; try { id = db.prepare('INSERT INTO users(email,salt,hash,adult_on,state) VALUES(?,?,?,?,?)').run(email,salt,hash,adultOn,JSON.stringify(state)).lastInsertRowid; }
        catch { return send(409,{error:'That email already has an account. Log in instead.'}); }
        return login(id,state);
      }

      const session = () => cookies.tq && db.prepare('SELECT u.* FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.token=? AND s.expires>?').get(sha(cookies.tq), now);
      if (!session()) return send(401,{error:'Please log in.'});
      if (name==='logout' || name==='delete') {
        if (name==='logout') db.prepare('DELETE FROM sessions WHERE token=?').run(sha(cookies.tq));
        else db.prepare('DELETE FROM users WHERE id=?').run(session().id);
        return send(200,{},{'Set-Cookie':cookie('tq','',0)});
      }
      // No payment provider yet. Only a verified provider webhook may ever write state.sub.
      if (name==='checkout') return send(501,{error:'Payments are not available yet. You have not been charged.'});
      if (name==='candles') {
        if (!symbols.includes(body.k)) return send(400,{error:'Unknown symbol.'});
        return send(200,{result:await market.candles(body.k, body.range)});
      }

      // Wait for prices BEFORE reading the record: nothing may await between reading and saving it.
      const quotes = await market.quotes(symbols);
      const user = session();
      if (!user) return send(401,{error:'Please log in.'});
      const state = TQ.migrate(JSON.parse(user.state));
      const q = quotes.find(x=>x.symbol===body.k);
      const price = q && !q.error && !q.stale ? q.price : null;
      const result = name==='state' ? {} : TQ.act(state,name,body,{now,price});
      if (result.error) return send(400,{...result, view:viewOf(state,quotes)});
      db.prepare('UPDATE users SET state=? WHERE id=?').run(JSON.stringify(state), user.id);
      send(200,{result, view:viewOf(state,quotes)});
    } catch (e) { console.error(e); if (!res.headersSent) send(500,{error:'Something went wrong. Try again.'}); }
  });
}
module.exports = {createServer};
if (require.main===module) { const port = process.env.PORT||3000; createServer().listen(port, ()=>console.log('TradeQuest on http://localhost:'+port)); }
