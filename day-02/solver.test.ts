import { test } from "node:test";
import assert from "node:assert/strict";
import { solveForInput } from "./solver.ts";

test("part 1, example 1", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.1.txt"), 16);
});

test("part 1, example 2", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.2.txt"), 11);
});

test("part 1, example 3", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.3.txt"), 30);
});

test("part 1, example 4", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.4.txt"), 35);
});

test("part 1, real", () => {
  assert.equal(solveForInput(1, "./day-02/input.real.txt"), 3958);
});
