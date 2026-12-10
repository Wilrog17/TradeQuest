/* Builders for the compact units (6-80). Same shapes as the full units; see curriculum/schema.js.
   q: lesson quiz question, x: exam question with its lesson number, c/xc: calculation questions whose answer the validator
   recomputes from tools/formulas.js, chk: a knowledge check block (correct option first, then one reason per wrong option). */
const gen = require('./gen');
const q = (level, type, text, ok, bad, why) => ({level, type, q: text, o: [ok, ...bad], why});
const x = (l, ...a) => ({l, ...q(...a)});
const c = (level, text, fn, args, fmt, wrong, why) => gen.custom(level, text, {fn, args, fmt}, wrong, why);
const xc = (l, ...a) => ({l, ...c(...a)});
const chk = (text, ok, bad, wrong, why) => ({check: {q: text, o: [ok, ...bad], wrong, why}});
module.exports = {q, x, c, xc, chk};
