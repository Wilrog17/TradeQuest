/* Regenerates START in catalog.js: the 2023 starting price for each real company chosen so that its simulated price on
   the first day of model v2 (sim EPOCH, 2026-12-10) equals its synthetic level from core.js anchor(). Prices scale
   exactly with the starting price, so one run per ticker at a reference start of 100 finds the factor.
   Run: node tools/catalog-starts.js  (prints the object to paste; catalog.test.js checks it). */
const {createSim, EPOCH} = require('../sim');
const {REAL, SIM_SECTOR} = require('../catalog');
const {anchorLevel} = require('../core');
const out = {};
for (const [k,,,sec] of REAL) {
  const sim = createSim([{k, n:k, sec, p:100, sim:SIM_SECTOR[sec]}]);
  out[k] = +(100 * anchorLevel(k) / sim.priceAt(k, EPOCH)).toFixed(4);
}
console.log(JSON.stringify(out));
