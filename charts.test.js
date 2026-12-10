/* Interactive price chart: markers, modes and edge cases (pure HTML output, no browser needed). */
const test = require('node:test'), assert = require('node:assert');
const Charts = require('./charts');
const H = 36e5, T0 = Date.UTC(2026, 11, 9, 5);
const bars = [...Array(10)].map((_, i) => ({t: T0 + (i + 1) * H, o: 100 + i, h: 102 + i, l: 99 + i, c: 101 + i, v: 1000 + i}));

test('candles: one body per bar, volume pane, readout defaults to the latest bar', () => {
  const html = Charts.price(bars, {label: 'X'});
  assert.equal((html.match(/<rect /g) || []).length, 20, '10 candle bodies + 10 volume bars');
  assert.match(html, /class="pc-read"[^>]*><b>[^<]+<\/b> <span>O \$109\.00<\/span>/);
  assert.match(html, /Vol 1,009/);
  assert.match(html, /class="pc-focus" tabindex="0" role="img"/);
});

test('line mode draws a polyline and no candle bodies', () => {
  const html = Charts.price(bars, {type: 'line'});
  assert.match(html, /<polyline/);
  assert.equal((html.match(/<rect /g) || []).length, 10, 'only volume bars');
});

test('trade markers: buy and sell look different, carry quantity, price and time, and sit in the right bar', () => {
  const trades = [{t: T0 + 2.5 * H, side: 'buy', qty: 3, price: 102.5, total: 307.5, realized: null},
                  {t: T0 + 7 * H, side: 'sell', qty: 1, price: 107, total: 107, realized: 4.5}];
  const html = Charts.price(bars, {trades});
  const mk = [...html.matchAll(/<button type="button" class="pc-mk (buy|sell)" style="left:([\d.]+)%[^"]*" data-detail="([^"]+)" aria-label="([^"]+)"/g)];
  assert.equal(mk.length, 2);
  assert.deepEqual(mk.map(m => m[1]), ['buy', 'sell']);
  assert.match(mk[0][4], /^Bought 3 shares at \$102\.50 · .+ · total \$307\.50$/);
  assert.match(mk[1][4], /^Sold 1 share at \$107\.00 · .+ realized \+\$4\.50$/);
  assert.equal(+mk[0][2], 25, 'a 2.5h trade is in bar 3 of 10 (centre 25%)');
  assert.equal(+mk[1][2], 65, 'a trade at a bar end belongs to that bar');
  assert.equal(Charts.barIndex(bars, T0 + 2.5 * H), 2);
});

test('a trade newer than the last bar is drawn on the latest bar; one before the chart is left off', () => {
  const html = Charts.price(bars, {trades: [{t: T0 + 20 * H, side: 'buy', qty: 1, price: 110, total: 110}, {t: T0 - H, side: 'buy', qty: 1, price: 99, total: 99}]});
  const lefts = [...html.matchAll(/class="pc-mk buy" style="left:([\d.]+)%/g)].map(m => +m[1]);
  assert.deepEqual(lefts, [95]);
});

test('trades in the same bar share one marker per side, and a buy and a sell sit side by side', () => {
  const trades = [{t: T0 + 2.2 * H, side: 'buy', qty: 1, price: 102, total: 102}, {t: T0 + 2.4 * H, side: 'buy', qty: 2, price: 103, total: 206},
                  {t: T0 + 2.6 * H, side: 'sell', qty: 1, price: 103, total: 103, realized: 0.5}];
  const html = Charts.price(bars, {trades});
  assert.equal((html.match(/class="pc-mk buy"/g) || []).length, 1);
  assert.match(html, /class="pc-mk buy" style="[^"]*translateX\(-12px\)"[^>]*aria-label="2 buys: Bought 1 share at \$102\.00[^"]*; Bought 2 shares at \$103\.00/);
  assert.match(html, /class="pc-mk sell" style="[^"]*translateX\(12px\)"/);
  assert.match(html, /<span aria-hidden="true">2<\/span>/);
});

test('news markers are labelled fictional', () => {
  const html = Charts.price(bars, {news: [{t: T0 + 4 * H, title: 'Fictional: Data center outage', why: 'Shows operational risk', direction: 'down'}]});
  assert.match(html, /class="pc-news down"[^>]*aria-label="Fictional news, [^"]+: Fictional: Data center outage\. Shows operational risk"/);
});

test('too little data shows a message instead of a broken chart', () => {
  assert.match(Charts.price([bars[0]]), /Not enough data/);
  assert.match(Charts.price(null), /Not enough data/);
});

test('labels escape HTML', () => {
  assert.doesNotMatch(Charts.price(bars, {label: '<script>'}), /<script>/);
});
