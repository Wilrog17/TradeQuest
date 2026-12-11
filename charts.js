/* Small SVG and HTML chart helpers. No dependencies. */
(function (root) {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const points = (v, w, h, pad) => { const lo=Math.min(...v), hi=Math.max(...v); return v.map((y,i) => `${(i*w/Math.max(1,v.length-1)).toFixed(1)},${(h-pad-(y-lo)/(hi-lo||1)*(h-pad*2)).toFixed(1)}`).join(' '); };
const colour = v => v.at(-1)>=v[0] ? '#2fd48f' : '#ff7d7d';
const usable = v => Array.isArray(v) && v.length>1 && v.every(Number.isFinite);
function spark(v) {
  if (!usable(v)) return '';
  return `<svg viewBox="0 0 120 32" width="120" height="32" aria-hidden="true"><polyline fill="none" stroke="${colour(v)}" stroke-width="1.5" points="${points(v,120,32,2)}"/></svg>`;
}
function line(v, {label='Price history'}={}) {
  if (!usable(v)) return '<p class="mut">No chart data.</p>';
  const w=300, h=100, p=points(v,w,h,8), c=colour(v);
  return `<svg class="chart" viewBox="0 0 ${w} ${h+4}" role="img" aria-label="${esc(label)}">${[8,50,92].map(y=>`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="#243557" stroke-width=".6"/>`).join('')}<polygon fill="${c}" fill-opacity=".12" points="0,${h} ${p} ${w},${h}"/><polyline fill="none" stroke="${c}" stroke-width="1.8" points="${p}"/><text x="0" y="6">${Math.max(...v).toFixed(2)}</text><text x="0" y="102">${Math.min(...v).toFixed(2)}</text></svg>`;
}
/* Share of total, as labelled bars. */
function shares(rows) {
  const total = rows.reduce((a,[,v]) => a+v, 0);
  if (!(total>0)) return '<p class="mut">Nothing to show.</p>';
  return `<ul class="shares">${rows.map(([n,v]) => `<li><div class="row sp"><span>${esc(n)}</span><span>${(v/total*100).toFixed(1)}%</span></div><div class="bar"><i style="width:${v/total*100}%"></i></div></li>`).join('')}</ul>`;
}
/* Several lines on one shared scale, with a legend. series: [{name, values, color}] */
function multi(series, {label='Chart', fmt=v=>v.toFixed(0)}={}) {
  const ok = series.filter(x => usable(x.values));
  if (!ok.length) return '<p class="mut">No chart data.</p>';
  const all = ok.flatMap(x=>x.values), lo=Math.min(...all), hi=Math.max(...all), w=300, h=110, pad=10;
  const pts = v => v.map((y,i) => `${(i*w/Math.max(1,v.length-1)).toFixed(1)},${(h-pad-(y-lo)/(hi-lo||1)*(h-pad*2)).toFixed(1)}`).join(' ');
  return `<svg class="chart" viewBox="0 0 ${w} ${h+4}" role="img" aria-label="${esc(label)}">${[pad,h/2,h-pad].map(y=>`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="#243557" stroke-width=".6"/>`).join('')}${ok.map(x=>`<polyline fill="none" stroke="${x.color}" stroke-width="${x.width||1.8}" points="${pts(x.values)}"/>`).join('')}<text x="0" y="8">${esc(fmt(hi))}</text><text x="0" y="${h}">${esc(fmt(lo))}</text></svg><div class="legend">${ok.map(x=>`<span><i style="background:${x.color}"></i>${esc(x.name)}</span>`).join('')}</div>`;
}
/* Labelled bars where each value is already a percent from 0 to 100. */
function bars(rows) {
  return `<ul class="shares">${rows.map(([n,v]) => `<li><div class="row sp"><span>${esc(n)}</span><span>${v.toFixed(1)}%</span></div><div class="bar"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></div></li>`).join('')}</ul>`;
}
/* Price or value over time, with readable axis labels (HTML, so they keep their size on any screen),
   an optional dashed baseline (for example the $10,000 starting value), and a pointer readout.
   points: [{t, v}]. axis/tip: how to format times on the axis and in the readout: time, datetime, date or month. */
const fmtTime = (t, kind) => { const d = new Date(t);
  if (kind==='time') return d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  if (kind==='datetime') return d.toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  if (kind==='month') return d.toLocaleDateString('en-US',{month:'short',year:'numeric'});
  return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); };
const shortDate = (t, kind) => kind==='date' ? new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'}) : fmtTime(t, kind);
const fmtMoney = (v, whole) => '$'+v.toLocaleString('en-US',{minimumFractionDigits:whole?0:2, maximumFractionDigits:whole?0:2});
function time(points, {label='Price chart', base=null, axis='date', tip='date'}={}) {
  const pts = (points||[]).filter(p => Number.isFinite(p.v) && Number.isFinite(p.t));
  if (pts.length < 2) return '<p class="mut">Not enough data for a chart yet.</p>';
  const v = pts.map(p=>p.v), first = v[0], last = v.at(-1);
  let lo = Math.min(...v, base ?? Infinity), hi = Math.max(...v, base ?? -Infinity);
  const pad = (hi-lo)*0.12 || Math.abs(hi)*0.01 || 1; lo -= pad; hi += pad;
  const W = 1000, H = 300, X = i => (i/(pts.length-1)*W).toFixed(1), Y = x => ((hi-x)/(hi-lo)*H).toFixed(1);
  const up = last >= (base ?? first), c = up ? '#2fd48f' : '#ff7d7d', whole = hi >= 1000;
  const line = pts.map((p,i) => X(i)+','+Y(p.v)).join(' ');
  const ticks = [0.5,1.5,2.5,3.5].map(j => hi-(hi-lo)*j/4), xt = [0,1,2,3].map(j => Math.round(j/3*(pts.length-1)));
  const summary = `${label}. From ${fmtMoney(first)} on ${fmtTime(pts[0].t,tip)} to ${fmtMoney(last)} on ${fmtTime(pts.at(-1).t,tip)}. High ${fmtMoney(Math.max(...v))}, low ${fmtMoney(Math.min(...v))}.`;
  return `<figure class="tchart" data-pts="${pts.map(p=>p.t+'_'+p.v).join(' ')}" data-lo="${lo}" data-hi="${hi}" data-tip="${tip}">`
    + `<div class="tc-plot" role="img" aria-label="${esc(summary)}"><div class="tc-area"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`
    + ticks.map(t => `<line x1="0" x2="${W}" y1="${Y(t)}" y2="${Y(t)}" class="tc-grid" vector-effect="non-scaling-stroke"/>`).join('')
    + (base!=null ? `<line x1="0" x2="${W}" y1="${Y(base)}" y2="${Y(base)}" class="tc-base" vector-effect="non-scaling-stroke"/>` : '')
    + `<polygon fill="${c}" fill-opacity=".13" points="0,${H} ${line} ${W},${H}"/><polyline fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="${line}"/></svg>`
    + `<i class="tc-cross" hidden></i><b class="tc-dot" hidden style="background:${c}"></b><span class="tc-tip" hidden></span></div>`
    + ticks.map(t => `<span class="tc-yl" style="top:${((hi-t)/(hi-lo)*100).toFixed(2)}%">${fmtMoney(t, whole)}</span>`).join('') + `</div>`
    + `<div class="tc-x" aria-hidden="true">${xt.map(i => shortDate(pts[i].t, axis)).map((l,j,all) => `<span>${j && l===all[j-1] ? '' : esc(l)}</span>`).join('')}</div></figure>`;
}
/* Interactive price chart: candlesticks or a line, a volume pane, an OHLC readout that follows the pointer (or the
   arrow keys), and markers for the learner's trades and for fictional news, each a button with details.
   bars: [{t (end of bar), o, h, l, c, v}] from the simulator. trades: [{t, side, qty, price, total}]. news: [{t, title, why, direction}]. */
const fmtNum = n => n.toLocaleString('en-US');
const barIndex = (bars, t) => { // the bar whose interval (previous end, own end] contains t
  for (let i = 0; i < bars.length; i++) if (t <= bars[i].t) return i;
  return bars.length - 1;
};
function readout(b, tip) { return `<b>${fmtTime(b.t, tip)}</b> <span>O ${fmtMoney(b.o)}</span> <span>H ${fmtMoney(b.h)}</span> <span>L ${fmtMoney(b.l)}</span> <span>C ${fmtMoney(b.c)}</span> <span>Vol ${fmtNum(b.v)}</span>`; }
function price(bars, {label='Price chart', type='candle', axis='date', tip='date', trades=[], news=[], ma=0}={}) {
  bars = (bars||[]).filter(b => [b.t,b.o,b.h,b.l,b.c].every(Number.isFinite));
  if (bars.length < 2) return '<p class="mut">Not enough data for a chart yet.</p>';
  const first = bars[0], start = bars.length > 1 ? first.t - (bars[1].t - first.t) : first.t, last = bars.at(-1);
  /* A trade newer than the last bar (prices are cached for a short time) belongs to that latest, still-forming bar. */
  trades = trades.filter(x => x.t > start); news = news.filter(x => x.t > start);
  let lo = Math.min(...bars.map(b => type==='line' ? b.c : b.l), ...trades.map(x=>x.price)), hi = Math.max(...bars.map(b => type==='line' ? b.c : b.h), ...trades.map(x=>x.price));
  const pad = (hi-lo)*0.1 || hi*0.01 || 1; lo -= pad; hi += pad;
  const n = bars.length, W = 1000, H = 300, VH = 70, cx = i => (i+0.5)/n*W, Y = x => (hi-x)/(hi-lo)*H, up = last.c >= first.o, col = up ? '#2fd48f' : '#ff7d7d';
  const vmax = Math.max(...bars.map(b => b.v), 1), bw = Math.max(1, W/n*0.62);
  const body = type==='line'
    ? `<polygon fill="${col}" fill-opacity=".12" points="${cx(0)},${H} ${bars.map((b,i)=>cx(i).toFixed(1)+','+Y(b.c).toFixed(1)).join(' ')} ${cx(n-1)},${H}"/><polyline fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="${bars.map((b,i)=>cx(i).toFixed(1)+','+Y(b.c).toFixed(1)).join(' ')}"/>`
    : bars.map((b,i) => { const g = b.c >= b.o, c = g ? '#2fd48f' : '#ff7d7d', top = Y(Math.max(b.o,b.c)), h = Math.max(1, Math.abs(Y(b.o)-Y(b.c)));
        return `<line x1="${cx(i).toFixed(1)}" x2="${cx(i).toFixed(1)}" y1="${Y(b.h).toFixed(1)}" y2="${Y(b.l).toFixed(1)}" stroke="${c}" vector-effect="non-scaling-stroke"/><rect x="${(cx(i)-bw/2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="${c}"${g?' fill-opacity=".85"':''}/>`; }).join('');
  /* Simple moving average of closes over ma bars (Premium chart overlay); starts once there are enough bars. */
  const maPts = ma>1 && bars.length>ma ? bars.map((b,i) => i<ma-1 ? null : bars.slice(i-ma+1, i+1).reduce((a,x)=>a+x.c,0)/ma) : [];
  const maLine = maPts.length ? `<polyline class="pc-ma" data-ma="${ma}" fill="none" stroke="#f2c35b" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="${maPts.map((v,i)=>v===null?'':cx(i).toFixed(1)+','+Y(v).toFixed(1)).filter(Boolean).join(' ')}"/>` : '';
  const vol = bars.map((b,i) => `<rect x="${(cx(i)-bw/2).toFixed(1)}" y="${(VH - b.v/vmax*VH).toFixed(1)}" width="${bw.toFixed(1)}" height="${(b.v/vmax*VH).toFixed(1)}" fill="${b.c>=b.o?'#2fd48f':'#ff7d7d'}" fill-opacity=".45"/>`).join('');
  const ticks = [0.5,1.5,2.5,3.5].map(j => hi-(hi-lo)*j/4), xt = [0,1,2,3].map(j => Math.round(j/3*(n-1))), whole = hi >= 1000;
  const pct = x => (x*100).toFixed(2)+'%';
  /* One marker per bar and side (several trades in one bar list together); a buy and a sell in the same bar sit side by side. */
  const tradeText = x => `${x.side==='buy'?'Bought':'Sold'} ${fmtNum(x.qty)} share${x.qty===1?'':'s'} at ${fmtMoney(x.price)} · ${fmtTime(x.t,'datetime')} · total ${fmtMoney(x.total)}${x.realized!=null?` · realized ${x.realized<0?'−':'+'}${fmtMoney(Math.abs(x.realized))}`:''}`;
  const groups = new Map(); trades.forEach(x => { const key = barIndex(bars, x.t)+x.side; groups.set(key, [...(groups.get(key)||[]), x]); });
  const mk = [...groups.values()].map(g => { const i = barIndex(bars, g[0].t), side = g[0].side, both = groups.has(i+(side==='buy'?'sell':'buy'));
    const y = g.reduce((a,x) => a+x.price, 0)/g.length, detail = g.sort((a,b) => a.t-b.t).map(tradeText).join('\n');
    const aria = g.length > 1 ? `${g.length} ${side==='buy'?'buys':'sells'}: ${detail.replace(/\n/g,'; ')}` : detail;
    return `<button type="button" class="pc-mk ${side}" style="left:${pct((i+0.5)/n)};top:${pct(Math.min(1,Math.max(0,(hi-y)/(hi-lo))))}${both?`;transform:translateX(${side==='buy'?-12:12}px)`:''}" data-detail="${esc(detail)}" aria-label="${esc(aria)}" data-row="tr-${g[0].t}-${side}"><span aria-hidden="true">${g.length>1?g.length:side==='buy'?'B':'S'}</span></button>`; }).join('');
  const nm = news.map(e => { const i = barIndex(bars, e.t), detail = `Fictional news, ${fmtTime(e.t,'datetime')}: ${e.title}. ${e.why}`;
    return `<button type="button" class="pc-news ${e.direction}" style="left:${pct((i+0.5)/n)}" data-detail="${esc(detail)}" aria-label="${esc(detail)}"><span aria-hidden="true">N</span></button>`; }).join('');
  const summary = `${label}. ${bars.length} ${type==='line'?'points':'candles'} from ${fmtTime(first.t,tip)} to ${fmtTime(last.t,tip)}. Opened ${fmtMoney(first.o)}, now ${fmtMoney(last.c)}, high ${fmtMoney(Math.max(...bars.map(b=>b.h)))}, low ${fmtMoney(Math.min(...bars.map(b=>b.l)))}.${trades.length?` ${trades.length} of your trades are marked.`:''} Use the left and right arrow keys to read each ${type==='line'?'point':'candle'}.`;
  return `<figure class="pchart" data-type="${type}" data-vmax="${vmax}" data-bars="${bars.map(b=>[b.t,b.o,b.h,b.l,b.c,b.v].join('_')).join(' ')}" data-tip="${tip}" data-lo="${lo}" data-hi="${hi}">`
    + `<div class="pc-read" aria-live="polite">${readout(last, tip)}</div>`
    + `<div class="pc-plot"><div class="pc-focus" tabindex="0" role="img" aria-label="${esc(summary)}"></div><div class="pc-area"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`
    + ticks.map(t => `<line x1="0" x2="${W}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="tc-grid" vector-effect="non-scaling-stroke"/>`).join('') + body + maLine + `</svg>`
    + `<i class="pc-cross" hidden></i>${mk}${nm}</div>` + ticks.map(t => `<span class="tc-yl" style="top:${((hi-t)/(hi-lo)*100).toFixed(2)}%">${fmtMoney(t, whole)}</span>`).join('') + `</div>`
    + `<div class="pc-vol" aria-hidden="true"><svg viewBox="0 0 ${W} ${VH}" preserveAspectRatio="none">${vol}</svg><span class="pc-vl">Volume</span></div>`
    + `<div class="tc-x" aria-hidden="true">${xt.map(i => shortDate(bars[i].t, axis)).map((l,j,all) => `<span>${j && l===all[j-1] ? '' : esc(l)}</span>`).join('')}</div>`
    + `<div class="pc-pop" role="status" hidden></div></figure>`;
}

/* Live price: redraws the newest bar of a price chart in place (its body, wick, line point and volume), so a forming
   candle grows tick by tick without redrawing the chart. Returns false when it cannot (a new bar, or a price outside
   the drawn range): the caller then draws the chart again. */
let liveBar = () => false;
/* Pointer readout: move a finger or the mouse across a chart to read a value. */
if (typeof document !== 'undefined') {
  const parsed = new WeakMap();
  let shown = null;
  const hide = () => { if (shown) { shown.querySelectorAll('.tc-cross,.tc-dot,.tc-tip').forEach(x => x.hidden = true); shown = null; } };
  const show = (plot, x) => {
    const fig = plot.parentElement, area = plot.querySelector('.tc-area');
    let pts = parsed.get(fig); if (!pts) { pts = fig.dataset.pts.split(' ').map(s => s.split('_').map(Number)); parsed.set(fig, pts); }
    /* Measure against the drawing area itself, not the label gutter, so the readout is the point under the pointer. */
    const r = area.getBoundingClientRect(), f = Math.min(1, Math.max(0, (x-r.left)/r.width)), i = Math.round(f*(pts.length-1)), [t,v] = pts[i];
    const lo = +fig.dataset.lo, hi = +fig.dataset.hi, left = i/(pts.length-1)*100;
    if (shown && shown!==plot) hide();
    const [cross, dot, tip] = ['.tc-cross','.tc-dot','.tc-tip'].map(q => plot.querySelector(q));
    cross.style.left = dot.style.left = left+'%'; dot.style.top = ((hi-v)/(hi-lo)*100)+'%';
    tip.textContent = `${fmtMoney(v)} · ${fmtTime(t, fig.dataset.tip)}`; tip.style.left = Math.min(80, Math.max(20, left))+'%';
    cross.hidden = dot.hidden = tip.hidden = false; shown = plot;
  };
  document.addEventListener('pointermove', e => { const p = e.target.closest && e.target.closest('.tc-plot'); if (p) show(p, e.clientX); else hide(); });
  document.addEventListener('pointerdown', e => { const p = e.target.closest && e.target.closest('.tc-plot'); if (p) show(p, e.clientX); });
  document.addEventListener('scroll', hide, {passive:true});
  /* Price chart: the readout follows the pointer or the arrow keys; a marker opens its details. */
  const pbars = new WeakMap();
  const barsOf = fig => { let b = pbars.get(fig); if (!b) { b = fig.dataset.bars.split(' ').map(s => { const [t,o,h,l,c,v] = s.split('_').map(Number); return {t,o,h,l,c,v}; }); pbars.set(fig, b); } return b; };
  const point = (fig, i) => { const bars = barsOf(fig); i = Math.max(0, Math.min(bars.length-1, i)); fig.dataset.i = i;
    fig.querySelector('.pc-read').innerHTML = readout(bars[i], fig.dataset.tip);
    const cr = fig.querySelector('.pc-cross'); cr.style.left = ((i+0.5)/bars.length*100)+'%'; cr.hidden = false; };
  liveBar = (fig, b) => {
    const bars = barsOf(fig), n = bars.length, last = bars[n-1], lo = +fig.dataset.lo, hi = +fig.dataset.hi;
    if (!fig.isConnected || b.h > hi || b.l < lo) return false;
    Object.assign(last, b); bars[n-1] = last;
    fig.dataset.bars = bars.map(x=>[x.t,x.o,x.h,x.l,x.c,x.v].join('_')).join(' ');
    const W = 1000, H = 300, VH = 70, cx = (n-0.5)/n*W, Y = x => ((hi-x)/(hi-lo)*H).toFixed(1), svg = fig.querySelector('.pc-area svg');
    const g = last.c >= last.o, col = g ? '#2fd48f' : '#ff7d7d';
    if (fig.dataset.type === 'line') {
      const pl = svg.querySelector('polyline:not(.pc-ma)'), pg = svg.querySelector('polygon'); if (!pl || !pg) return false;
      const set = (el, k) => { const pts = el.getAttribute('points').trim().split(' '); pts[pts.length-1-k] = cx.toFixed(1)+','+Y(last.c); el.setAttribute('points', pts.join(' ')); };
      set(pl, 0); set(pg, 1);
    } else {
      const rects = svg.querySelectorAll(':scope > rect'), rect = rects[rects.length-1], wick = rect && rect.previousElementSibling; if (!rect || !wick || wick.tagName!=='line') return false;
      wick.setAttribute('y1', Y(last.h)); wick.setAttribute('y2', Y(last.l)); wick.setAttribute('stroke', col);
      const top = Math.min(+Y(last.o), +Y(last.c)); rect.setAttribute('y', top.toFixed(1)); rect.setAttribute('height', Math.max(1, Math.abs(Y(last.o)-Y(last.c))).toFixed(1));
      rect.setAttribute('fill', col); g ? rect.setAttribute('fill-opacity', '.85') : rect.removeAttribute('fill-opacity');
    }
    /* The moving average's newest point follows the newest close too. */
    const mal = svg.querySelector('polyline.pc-ma'), man = mal && +mal.dataset.ma;
    if (mal && man > 1 && n >= man) {
      const avg = bars.slice(n-man).reduce((a,x)=>a+x.c,0)/man; if (avg > hi || avg < lo) return false;
      const pts = mal.getAttribute('points').trim().split(' '); pts[pts.length-1] = cx.toFixed(1)+','+Y(avg); mal.setAttribute('points', pts.join(' '));
    }
    const vr = fig.querySelector('.pc-vol svg')?.lastElementChild, vmax = Math.max(+fig.dataset.vmax || 1, last.v);
    if (vr) { const hgt = last.v/vmax*VH; vr.setAttribute('y', (VH-hgt).toFixed(1)); vr.setAttribute('height', hgt.toFixed(1)); vr.setAttribute('fill', col); }
    if (fig.dataset.i === undefined || +fig.dataset.i === n-1) fig.querySelector('.pc-read').innerHTML = readout(last, fig.dataset.tip);
    return true;
  };
  const follow = e => { const a = e.target.closest && e.target.closest('.pc-area'); if (!a || e.target.closest('.pc-mk,.pc-news')) return;
    const fig = a.closest('.pchart'), r = a.getBoundingClientRect(), n = barsOf(fig).length; point(fig, Math.floor((e.clientX-r.left)/r.width*n)); };
  document.addEventListener('pointermove', follow); document.addEventListener('pointerdown', follow); // pointerdown: a tap on a phone
  document.addEventListener('keydown', e => { const p = e.target.closest && e.target.closest('.pc-focus'); if (!p || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault(); const fig = p.closest('.pchart'), n = barsOf(fig).length, i = fig.dataset.i === undefined ? n-1 : +fig.dataset.i;
    point(fig, e.key==='Home' ? 0 : e.key==='End' ? n-1 : i + (e.key==='ArrowLeft' ? -1 : 1)); });
  document.addEventListener('click', e => { const go = e.target.closest && e.target.closest('.pc-go');
    if (go) { e.preventDefault(); const row = document.getElementById(go.dataset.row); if (row) { row.scrollIntoView({block:'center', behavior:'smooth'}); row.classList.remove('hl'); void row.offsetWidth; row.classList.add('hl'); row.focus({preventScroll:true}); } return; }
    const m = e.target.closest && e.target.closest('.pc-mk,.pc-news'); const figs = document.querySelectorAll('.pc-pop:not([hidden])');
    if (!m) { if (!e.target.closest('.pc-pop')) figs.forEach(p => p.hidden = true); return; }
    const pop = m.closest('.pchart').querySelector('.pc-pop'), same = !pop.hidden && pop.dataset.from === m.dataset.detail;
    figs.forEach(p => p.hidden = true); if (same) return;
    pop.textContent = m.dataset.detail; pop.dataset.from = m.dataset.detail;
    if (m.dataset.row) { const has = document.getElementById(m.dataset.row), a = document.createElement(has ? 'a' : 'span');
      a.className = has ? 'pc-go' : 'pc-go-none'; a.textContent = has ? 'See it in your trade history' : 'Older than the trades listed below: use Show more to find it.';
      if (has) { a.href = '#'+m.dataset.row; a.dataset.row = m.dataset.row; } pop.append(document.createElement('br'), a); } pop.className = 'pc-pop ' + (m.classList.contains('buy') ? 'buy' : m.classList.contains('sell') ? 'sell' : 'news'); pop.hidden = false; });
}
const Charts = {spark, line, shares, multi, bars, time, price, fmtTime, barIndex, live: (fig, bar) => liveBar(fig, bar)};
if (typeof module!=='undefined') module.exports = Charts; else root.Charts = Charts;
})(this);
