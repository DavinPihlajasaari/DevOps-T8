import { add, subtract, multiply, divide } from '../src/math/basicMathUtils.js';

describe('add', () => {
  test('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('adds zero', () => {
    expect(add(5, 0)).toBe(5);
  });
});

describe('subtract', () => {
  test('subtracts two positive numbers', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('returns a negative result when b > a', () => {
    expect(subtract(3, 5)).toBe(-2);
  });

  test('subtracts zero', () => {
    expect(subtract(5, 0)).toBe(5);
  });
});

describe('multiply', () => {
  test('multiplies two positive numbers', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('multiplying by zero returns zero', () => {
    expect(multiply(7, 0)).toBe(0);
  });

  test('multiplies negative numbers', () => {
    expect(multiply(-4, 3)).toBe(-12);
  });
});

describe('divide', () => {
  test('divides two positive numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('returns a decimal result', () => {
    expect(divide(1, 4)).toBe(0.25);
  });

  test('dividing by zero returns Infinity', () => {
    expect(divide(5, 0)).toBe(Infinity);
  });
});