const test = require("node:test");
const assert = require("node:assert");
const { add } = require("./script.js");

test("adds two positive numbers", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("adds two negative numbers", () => {
  assert.strictEqual(add(-4, -6), -10);
});

test("adds a positive and a negative number", () => {
  assert.strictEqual(add(10, -3), 7);
});

test("adding zero changes nothing", () => {
  assert.strictEqual(add(8, 0), 8);
});

test("adds decimal numbers", () => {
  // 0.1 + 0.2 is not exactly 0.3 in JavaScript
  assert.ok(Math.abs(add(0.1, 0.2) - 0.3) < 1e-9);
});

test("adds large numbers", () => {
  assert.strictEqual(add(1000000, 2000000), 3000000);
});