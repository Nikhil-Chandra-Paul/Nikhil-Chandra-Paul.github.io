'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../assets/js/interaction-model.js');

test('maps page scroll to bounded rotation and respects reduced motion', () => {
  assert.equal(model.scrollAngle(0, 1000, false), 0);
  assert.equal(model.scrollAngle(500, 1000, false), 270);
  assert.equal(model.scrollAngle(1000, 1000, false), 540);
  assert.equal(model.scrollAngle(-100, 1000, false), 0);
  assert.equal(model.scrollAngle(2000, 1000, false), 540);
  assert.equal(model.scrollAngle(100, 0, false), 0);
  assert.equal(model.scrollAngle(500, 1000, true), 0);
});

test('steps the request model through four phases and resets', () => {
  let step = 0;
  for (const expected of [1, 2, 3, 0]) {
    step = model.nextTraceStep(step);
    assert.equal(step, expected);
  }
});
