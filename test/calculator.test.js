const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const Calculator = require('../src/calculator');

describe('Addition', () => {
  test('2 + 3 = 5', () => assert.equal(Calculator.add(2, 3), 5));
  test('negative numbers: -4 + 10 = 6', () => assert.equal(Calculator.add(-4, 10), 6));
  test('decimals: 0.1 + 0.2 = 0.3', () => assert.equal(Calculator.add(0.1, 0.2), 0.3));
});

describe('Subtraction', () => {
  test('10 - 4 = 6', () => assert.equal(Calculator.subtract(10, 4), 6));
  test('result below zero: 3 - 8 = -5', () => assert.equal(Calculator.subtract(3, 8), -5));
});

describe('Multiplication', () => {
  test('6 * 7 = 42', () => assert.equal(Calculator.multiply(6, 7), 42));
  test('by zero: 99 * 0 = 0', () => assert.equal(Calculator.multiply(99, 0), 0));
  test('negative: -3 * 4 = -12', () => assert.equal(Calculator.multiply(-3, 4), -12));
});

describe('Division', () => {
  test('20 / 4 = 5', () => assert.equal(Calculator.divide(20, 4), 5));
  test('fraction: 1 / 4 = 0.25', () => assert.equal(Calculator.divide(1, 4), 0.25));
  test('divide by zero throws', () => assert.throws(() => Calculator.divide(5, 0), /divide by zero/i));
});

describe('Validation and dispatch', () => {
  test('non-number input throws', () => assert.throws(() => Calculator.add('a', 1), TypeError));
  test('calculate() routes operators', () => assert.equal(Calculator.calculate('*', 3, 3), 9));
  test('unknown operator throws', () => assert.throws(() => Calculator.calculate('%', 1, 1)));
});