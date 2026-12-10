/* Shared definitions for what a unit must contain. Used by the validator, the scaffold tool and the tests. */
module.exports = {
  LESSONS_PER_UNIT: 10,
  QUIZ_MIN: 16,            // questions in each lesson's quiz bank
  EXAM_SIZE: 40,           // questions in each unit's exam bank
  MIN_WORDS: 450,          // teaching content per lesson (words of section text)
  MIN_EXPLANATION: 40,     // characters in an answer explanation
  LEVELS: ['F', 'A', 'N'], // Foundational, Applied, Analytical
  LEVEL_NAMES: {F: 'Foundational', A: 'Applied', N: 'Analytical'},
  TYPES: ['concept', 'calc', 'scenario', 'data', 'reasoning'],
  BLOCKS: ['p', 'list', 'callout', 'calc', 'table', 'check', 'classify', 'think', 'tool'],
  STATUSES: ['complete', 'sample', 'draft'], // only "complete" units are served to learners
  /* Compact tier (Units 6-80): same shape and same accuracy rules, shorter lessons and smaller banks, so the whole map
     can be taught. A unit opts in with tier: 'compact'. A knowledge check draws 5 questions and an exam 20, as in core.js. */
  COMPACT: {QUIZ_MIN: 8, EXAM_SIZE: 20, MIN_WORDS: 220, MIN_SECTIONS: 2, MIN_TERMS: 3, MIN_SOURCES: 1, MIN_LEVEL_QUIZ: 2, MIN_LEVEL_EXAM: 4},
  /* Plain language (docs/UNIT_STANDARD.md): a question reads in one go, options are short and easy to compare, and
     explanations are brief. Errors for Units 25-80 and for any unit marked plain: true (reviewed); a count to review
     for the rest. */
  PLAIN: {Q_MAX: 110, OPT_MAX: 60, WHY_MAX: 220, REASON_MAX: 160, FROM_UNIT: 24},
  FULL: {QUIZ_MIN: 16, EXAM_SIZE: 40, MIN_WORDS: 450, MIN_SECTIONS: 3, MIN_TERMS: 4, MIN_SOURCES: 2, MIN_LEVEL_QUIZ: 2, MIN_LEVEL_EXAM: 6},
  /* A unit module exports: {unit (0-79), title, status, lessons:[10], exam:[40], sources:{key:[publisher,title,url]}}.
     A lesson: {title, level, minutes, objectives[>=3], intro, sections[>=3 of {h, blocks[]}], terms[>=4 of [term, definition]],
                recap[>=3], sources[>=2 entries from unit.sources], quiz[>=16]}.
     A question: {level, type, q, o:[correct, wrong, wrong, wrong], why, calc?}.
       calc (optional, for numeric questions): {fn, args} so tools can recompute the answer from FORMULAS in tools/formulas.js.
     An exam question also has l: the lesson number 1-10 it covers, or 0 for integrative questions.
     A knowledge check block: {check:{q, o:[correct, wrong, wrong, wrong], wrong:[why wrong 1, why wrong 2, why wrong 3], why}}.
       Learners get two attempts; wrong[] explains each distractor in the order listed after the correct answer. */
};
