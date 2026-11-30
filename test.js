const assert = require("assert");
const { calculateScore } = require("./script.js");

const correctAnswers = [1, 2, 3, 0];

// 1. All correct answers
const allCorrect = [1, 2, 3, 0];
assert.strictEqual(calculateScore(allCorrect, correctAnswers), 4, "Expected 4 for all correct answers");

// 2. All incorrect answers (none match [1, 2, 3, 0])
const allIncorrect = [0, 0, 0, 1];
assert.strictEqual(calculateScore(allIncorrect, correctAnswers), 0, "Expected 0 for all incorrect answers");

// 3. Mixed answers (some right, some wrong)
const mixedAnswers = [1, 0, 3, 2];
assert.strictEqual(calculateScore(mixedAnswers, correctAnswers), 2, "Expected 2 for mixed answers");

// 4. Empty / unanswered answers
const emptyArray = [];
assert.strictEqual(calculateScore(emptyArray, correctAnswers), 0, "Expected 0 for empty answers array");

const sparseAnswers = [1, undefined, 3, undefined];
assert.strictEqual(calculateScore(sparseAnswers, correctAnswers), 2, "Expected 2 for partially answered quiz");

// 5. Invalid non-array inputs
assert.strictEqual(calculateScore(null, correctAnswers), 0, "Expected 0 when userAnswers is null");
assert.strictEqual(calculateScore(allCorrect, null), 0, "Expected 0 when correctAnswers is null");

console.log("All QuizSphere scoring tests passed!");