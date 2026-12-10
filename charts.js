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
}
const Charts = {spark, line, shares, multi, bars, time, fmtTime};
if (typeof module!=='undefined') module.exports = Charts; else root.Charts = Charts;
})(this);
