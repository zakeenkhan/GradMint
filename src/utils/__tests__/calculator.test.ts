import { add, subtract, multiply, divide } from '../calculator';

// Question 1: Basic arithmetic operations
// Ensure add, subtract, multiply, divide work for common cases

describe('Calculator - Question 1', () => {
  test('add: positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('add: negatives and decimals', () => {
    expect(add(-1.5, 2.5)).toBe(1);
  });

  test('subtract: positive numbers', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('subtract: mixed signs', () => {
    expect(subtract(-5, 3)).toBe(-8);
  });

  test('multiply: integers', () => {
    expect(multiply(4, 6)).toBe(24);
  });

  test('multiply: by zero', () => {
    expect(multiply(10, 0)).toBe(0);
  });

  test('divide: integers', () => {
    expect(divide(20, 4)).toBe(5);
  });

  test('divide: decimals', () => {
    expect(divide(2.5, 0.5)).toBe(5);
  });

  test('divide: by zero throws', () => {
    expect(() => divide(1, 0)).toThrow('Division by zero');
  });

  test('input validation: non-finite throws', () => {
    expect(() => add(NaN, 1)).toThrow('Inputs must be finite numbers');
    expect(() => subtract(1, Infinity)).toThrow('Inputs must be finite numbers');
  });
});
