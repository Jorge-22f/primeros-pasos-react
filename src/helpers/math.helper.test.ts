import { describe, expect, test } from "vitest";
import { add, divide, multiply, subtract } from "./math.helper";

describe("function add", () => {
  test("should add two positives numbers", () => {
    // 1. arrange
    const a = 1;
    const b = 2;

    // 2. act
    const result = add(a, b);

    // 3. assert
    expect(result).toBe(a + b);
  });

  test("should add two negatives numbers", () => {
    const a = -1;
    const b = -4;

    const result = add(a, b);
    console.log({result});

    expect(result).toBe(a + b);
  });
});

describe("function subtract", () => {
  test("should subtract two positive numbers", () => {
    const a = 5;
    const b = 2;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });

  test("should subtract two negatives numbers", () => {
    const a = -1;
    const b = -4;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });

  test("should subtract 1 positive and 1 negative numbers", () => {
    const a = 4;
    const b = -1;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });
});

describe("function multiply", () => {
  test("should multiply two positives numbers", () => {
    const a = 3;
    const b = 2;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });

  test("should multiply two negatives numbers", () => {
    const a = -3;
    const b = -5;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });

  test("should multiply 1 positive and 1 negative numbers", () => {
    const a = 3;
    const b = -5;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });
});

describe("function divide", () => {
  test("should divide two positives numbers", () => {
    const a = 10;
    const b = 2;

    const result = divide(a, b);

    expect(result).toBe(a / b);
  });
});
