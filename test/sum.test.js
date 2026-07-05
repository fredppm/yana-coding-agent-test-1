const assert = require('node:assert/strict');
const { sum } = require('../src/sum');

assert.equal(sum(), 0);
assert.equal(sum(2, 3), 5);
assert.equal(sum(-1, 1, 10), 10);
assert.throws(() => sum(1, 'two'), TypeError);

console.log('all sum() tests passed');
