const { test } = require('node:test');
const assert = require('node:assert/strict');
const { toMillis } = require('./duration.cjs');

test('converts fractional seconds to milliseconds', () => {
  assert.equal(toMillis(1.25), 1250);
});

test('clamps negative durations to zero', () => {
  assert.equal(toMillis(-1), 0);
});
