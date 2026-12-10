/* Provider-independent market data. A provider implements:
     quotes(symbols)        -> [{symbol, price, change, changePct, volume, currency, asOf, provider, status}]
     candles(symbol, range) -> {symbol, provider, status, points:[{t,o,h,l,c,v}]}
   status is LIVE, DELAYED, EOD or DEMO. Failures are reported, never filled in. */
const TQ = require('./core');
const {simProvider} = require('./sim');
const RANGES = {'1D':['5',1], '1M':['D',31], '6M':['D',183], '1Y':['D',365]};

function demoQuote(c) {
  const prev = c.h.at(-2);
  return {symbol:c.k, price:c.p, change:+(c.p-prev).toFixed(2), changePct:+((c.p-prev)/prev*100).toFixed(2), volume:null,
    currency:'USD', asOf:null, provider:'TradeQuest sample data', status:'DEMO'};
}
const demoProvider = {
  async quotes(symbols) { return symbols.map(k => { const c=TQ.COMPANIES.find(x=>x.k===k); return c ? demoQuote(c) : {symbol:k, error:'Unknown symbol.'}; }); },
  async candles(symbol) {
    const c = TQ.COMPANIES.find(x=>x.k===symbol);
    return c ? {symbol, provider:'TradeQuest sample data', status:'DEMO', points:c.h.map((v,i)=>({t:null,o:null,h:null,l:null,c:v,v:null}))} : {symbol, error:'Unknown symbol.'};
  }
};

class ProviderError extends Error {}
const num = x => typeof x==='number' && Number.isFinite(x);

/* Market Data (marketdata.app). Their commercial plan is the one that allows showing data to app users. */
function marketDataProvider({token, mode='delayed', fetch=globalThis.fetch, now=Date.now, wait=ms=>new Promise(r=>setTimeout(r,ms)), maxPerMinute=100, timeout=5000}) {
  const status = mode==='live' ? 'LIVE' : 'DELAYED';
  const cache = new Map(), pending = new Map(), calls = [];
  let blockedUntil = 0;

  async function get(path, query) {
    const url = `https://api.marketdata.app/v1/stocks/${path}?${new URLSearchParams({...query, ...(path.startsWith('quotes') ? {mode} : {})})}`;
    for (let attempt=0; ; attempt++) {
      if (now() < blockedUntil) throw new ProviderError('Rate limit reached. Try again shortly.');
      while (calls.length && now()-calls[0] > 60000) calls.shift();
      if (calls.length >= maxPerMinute) throw new ProviderError('Rate limit reached. Try again shortly.');
      calls.push(now());
      let res;
      try { res = await fetch(url, {headers:{Authorization:'Bearer '+token}, signal:AbortSignal.timeout(timeout)}); }
      catch { res = null; }
      if (res?.status===429) { blockedUntil = now() + (Number(res.headers.get('retry-after'))||60)*1000; throw new ProviderError('Rate limit reached. Try again shortly.'); }
      if (res?.ok && res.status!==204) {
        const body = await res.json().catch(()=>null);
        if (body?.s!=='ok') throw new ProviderError('The data provider returned no data.');
        return body;
      }
      if (res && res.status<500) throw new ProviderError('The data provider refused the request.');
      if (attempt>=2) throw new ProviderError('The data provider is not responding.');
      await wait(250 * 2**attempt);
    }
  }
  /* Fresh cache, else fetch. On failure return the old copy marked stale, or the error. */
  async function cached(key, ttl, load) {
    const hit = cache.get(key);
    if (hit && now()-hit.at < ttl) return {value:hit.value};
    if (!pending.has(key)) pending.set(key, load().then(value => { cache.set(key,{at:now(),value}); return {value}; },
      e => ({value:cache.get(key)?.value, error: e instanceof ProviderError ? e.message : 'Market data is unavailable.'})).finally(()=>pending.delete(key)));
    return pending.get(key);
  }
  return {
    async quotes(symbols) {
      const {value, error} = await cached('q:'+symbols.join(), mode==='live'?15000:60000, async () => {
        const b = await get('quotes/', {symbols:symbols.join()});
        if (!Array.isArray(b.symbol)) throw new ProviderError('The data provider sent an unexpected format.');
        return b;
      });
      return symbols.map(symbol => {
        const i = value ? value.symbol.indexOf(symbol) : -1;
        const price = i<0 ? null : value.last?.[i], updated = i<0 ? null : value.updated?.[i];
        if (!num(price) || price<=0 || !num(updated)) return {symbol, error: error || 'No valid quote for this symbol.'};
        const asOf = updated*1000;
        return {symbol, price, change: num(value.change?.[i]) ? value.change[i] : undefined,
          changePct: num(value.changepct?.[i]) ? value.changepct[i]*100 : undefined,
          volume: num(value.volume?.[i]) ? value.volume[i] : null, currency:'USD', asOf, provider:'Market Data (derived prices)',
          // An old price is never called live.
          status: status==='LIVE' && now()-asOf<90000 ? 'LIVE' : 'DELAYED',
          ...(error ? {stale:true, error} : {})};
      });
    },
    async candles(symbol, range='1M') {
      if (!/^[A-Z][A-Z.]{0,9}$/.test(symbol) || !Object.hasOwn(RANGES,range)) return {symbol, error:'Unknown symbol or range.'};
      const [resolution, days] = RANGES[range];
      const {value, error} = await cached(`c:${symbol}:${range}`, range==='1D'?60000:3600000, async () => {
        const b = await get(`candles/${resolution}/${symbol}/`, {from:new Date(now()-(days===1?4:days)*TQ.DAY).toISOString().slice(0,10)});
        const ok = Array.isArray(b.t) && ['o','h','l','c','v'].every(k => Array.isArray(b[k]) && b[k].length===b.t.length && b[k].every(num)) && b.t.every(num);
        if (!ok) throw new ProviderError('The data provider sent an unexpected format.');
        let points = b.t.map((t,i) => ({t:t*1000, o:b.o[i], h:b.h[i], l:b.l[i], c:b.c[i], v:b.v[i]}));
        // For one day, keep only the latest trading date.
        if (range==='1D' && points.length) { const last=new Date(points.at(-1).t).toDateString(); points=points.filter(p=>new Date(p.t).toDateString()===last); }
        return points;
      });
      if (!value) return {symbol, error};
      return {symbol, provider:'Market Data (derived prices)', status: range==='1D' ? status==='LIVE'?'DELAYED':status : 'EOD', points:value, ...(error ? {stale:true, error} : {})};
    }
  };
}

/* Chooses the provider from environment variables. The simulated market unless another is explicitly chosen:
   sim (default, moving simulated prices), demo (fixed sample prices), or marketdata (licensed, real symbols only). */
function createMarket(env=process.env, options={}) {
  const name = env.MARKET_PROVIDER || 'sim';
  if (name==='sim') return simProvider(TQ.COMPANIES, options.now);
  if (name==='demo') return demoProvider;
  if (name!=='marketdata') throw new Error('Unknown MARKET_PROVIDER: '+name);
  if (env.MARKET_LICENSE_CONFIRMED!=='yes') throw new Error('Set MARKET_LICENSE_CONFIRMED=yes only once your plan permits showing this data to the users of a public app.');
  if (!env.MARKETDATA_TOKEN) throw new Error('MARKETDATA_TOKEN is missing.');
  /* Real quotes must never be shown against made-up companies. */
  if (TQ.COMPANIES.some(c=>c.fictional)) throw new Error('The licensed provider cannot be used while the practice companies are fictional. Use MARKET_PROVIDER=sim.');
  const mode = env.MARKET_DATA_MODE || 'delayed';
  if (!['delayed','live'].includes(mode)) throw new Error('MARKET_DATA_MODE must be delayed or live.');
  return marketDataProvider({token:env.MARKETDATA_TOKEN, mode, ...options});
}
if (typeof module!=='undefined') module.exports = {createMarket, marketDataProvider, demoQuote};
