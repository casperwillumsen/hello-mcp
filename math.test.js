import { test, expect } from "vitest";
import { add, multiply } from "./math.js";

test("add lægger to tal sammen", () => {
  expect(add(2, 40)).toBe(42);
});

test("multiply ganger to tal", () => {
  expect(multiply(6, 7)).toBe(42);
  expect(multiply(-3, 4)).toBe(-12);
  expect(multiply(5, 0)).toBe(0);
});
