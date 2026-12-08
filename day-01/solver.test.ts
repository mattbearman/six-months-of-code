import { test } from "node:test";
import assert from "node:assert/strict";
import { solveForInput } from "./solver.ts";

test("part 1 example", () => {
  assert.equal(solveForInput(1, "./day-01/input.example.txt"), 186276);
});

test("part 1 real", () => {
  assert.equal(solveForInput(1, "./day-01/input.real.txt"), 65837772);
});

test("part 2 example", () => {
  assert.equal(solveForInput(2, "./day-01/input.example.txt"), 193050);
});

test("part 2 real", () => {
  assert.equal(solveForInput(2, "./day-01/input.real.txt"), 49776384);
});
