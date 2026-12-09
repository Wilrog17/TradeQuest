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
const Charts = {spark, line, shares, multi, bars};
if (typeof module!=='undefined') module.exports = Charts; else root.Charts = Charts;
})(this);
