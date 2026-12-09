/* Question builder. The correct answer is written first and shuffled when a quiz is delivered.
   level: F foundational, A applied, N analytical. type: concept, calc, scenario, data, reasoning. */
module.exports = (level, type, text, ok, bad, why) => ({level, type, q:text, o:[ok, ...bad], why});
