import { test } from "node:test";
import assert from "node:assert/strict";
import { solveForInput } from "./solver.ts";

test("part 1", () => {
  assert.equal(solveForInput(1, "./day-01/input.example.txt"), 186276);
});

test("part 2", () => {
  assert.equal(solveForInput(2, "./day-01/input.example.txt"), 193050);
});
