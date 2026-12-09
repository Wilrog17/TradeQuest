/* Finds unit modules and decides which are published. Adding a unit means adding curriculum/unitNN.js (NN = unit number, 01-80);
   nothing else in the application needs to change. Only units whose status is "complete" are served to learners. */
const fs = require('node:fs'), path = require('node:path');
const map = require('./map');
const pad = n => String(n).padStart(2, '0');
function file(n) { return path.join(__dirname, `unit${pad(n)}.js`); }
function load(n) { return fs.existsSync(file(n)) ? require(file(n)) : null; }
/* Every unit module that exists, with its status. */
function all() {
  return map.units.map(m => { const u = load(m.n); return {map: m, unit: u, status: u ? (u.status || 'complete') : 'planned'}; });
}
/* Published units keyed by zero-based unit number, the shape core.js expects. */
function published() {
  const out = {};
  for (const r of all()) if (r.status === 'complete') out[r.unit.unit] = r.unit;
  return out;
}
module.exports = {all, published, file, pad};
