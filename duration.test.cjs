const { test } = require('node:test');
const assert = require('node:assert/strict');
const { toMillis, toSeconds, toMinutes } = require('./duration.cjs');

test('converts fractional seconds to milliseconds', () => {
  assert.equal(toMillis(1.25), 1250);
});

test('clamps negative durations to zero', () => {
  assert.equal(toMillis(-1), 0);
});

test('rounds half a millisecond up to the next whole millisecond', () => {
  assert.equal(toMillis(0.0015), 2);
});

test('clamps negative fractional seconds to zero', () => {
  assert.equal(toMillis(-0.001), 0);
});

test('converts milliseconds to fractional seconds', () => {
  assert.equal(toSeconds(1500), 1.5);
});

test('converts seconds to fractional minutes', () => {
  assert.equal(toMinutes(90), 1.5);
});

test('converts negative seconds to zero minutes', () => {
  assert.equal(toMinutes(-30), 0);
});
