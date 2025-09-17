// app.test.js
import { expect, test } from "vitest";
import { findMaxValue, factorial, areArraysEqual, toTitleCase } from "./app.js";

/* test("if find Max Value works", () => {
  // should be 11 in below
  expect(findMaxValue([10, 2, 5, 6, 8, 11])).toBe(11);
});   */

test("does factorial work", () => {
  expect(factorial(6)).toBe(720);
});

test("does factorial work", () => {
  expect(factorial(0)).toBe(1);
});

test("does factorial work", () => {
  expect(factorial(-2)).toBe(null);
});

test("does toTitleCase work subjective", () => {
  expect(toTitleCase("understanding i")).toBe("Understanding I");
});

test("does toTitleCase work subjective", () => {
  expect(toTitleCase("understanding i: the square root of -1")).toBe(
    "Understanding I: The Square Root Of -1"
  );
});

test("does areArraysEqual work", () => {
  expect(
    areArraysEqual([2, 5, "cheat", 4, true], [2, 5, "cheat", 4, true])
  ).toBe(true);
});

test("does areArraysEqual work", () => {
  expect(
    areArraysEqual([2, 5, "cheat", 4, true], [2, 5, "NOTcheat", 4, true])
  ).toBe(false);
});

test("does findMaxValue work", () => {
  expect(findMaxValue([3, 4, 99])).toBe(99);
});

test("does findMaxValue work", () => {
  expect(findMaxValue([3, 56, 4, 99, 100])).toBe(100);
});
