const { test } = require('node:test');
const assert = require('node:assert/strict');
const { toMillis, toSeconds, toHours, toDays } = require('./duration.cjs');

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

test('converts seconds to fractional hours', () => {
  assert.equal(toHours(5400), 1.5);
});

test('converts zero seconds to zero hours', () => {
  assert.equal(toHours(0), 0);
});

test('converts 86400 seconds to one day', () => {
  assert.equal(toDays(86400), 1);
});

test('converts 43200 seconds to half a day', () => {
  assert.equal(toDays(43200), 0.5);
});

test('converts 172800 seconds to two days', () => {
  assert.equal(toDays(172800), 2);
});
