import { test, expect } from "vitest";
import { add, multiply, subtract, divide } from "./math.js";

test("add lægger to tal sammen", () => {
  expect(add(2, 40)).toBe(42);
});

test("multiply ganger to tal", () => {
  expect(multiply(6, 7)).toBe(42);
  expect(multiply(-3, 4)).toBe(-12);
  expect(multiply(5, 0)).toBe(0);
});

test("subtract trækker b fra a", () => {
  expect(subtract(50, 8)).toBe(42);
  expect(subtract(3, 10)).toBe(-7);
  expect(subtract(-4, -4)).toBe(0);
});

test("divide dividerer a med b", () => {
  expect(divide(84, 2)).toBe(42);
  expect(divide(-9, 3)).toBe(-3);
  expect(divide(1, 4)).toBe(0.25);
});

test("divide med 0 giver en fejl", () => {
  expect(() => divide(5, 0)).toThrow("Kan ikke dividere med 0");
});
