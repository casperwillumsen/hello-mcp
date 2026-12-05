import { test, expect } from "vitest";
import { add } from "./math.js";

test("add lægger to tal sammen", () => {
  expect(add(2, 40)).toBe(42);
});