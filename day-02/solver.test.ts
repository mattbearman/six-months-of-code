import { test } from "node:test";
import assert from "node:assert/strict";
import { solveForInput } from "./solver.ts";

test("part 1, example 1", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.pt1.1.txt"), 16);
});

test("part 1, example 2", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.pt1.2.txt"), 11);
});

test("part 1, example 3", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.pt1.3.txt"), 30);
});

test("part 1, example 4", () => {
  assert.equal(solveForInput(1, "./day-02/input.example.pt1.4.txt"), 35);
});

test("part 1, real", () => {
  assert.equal(solveForInput(1, "./day-02/input.real.txt"), 3958);
});

test("part 2, example 1", () => {
  assert.equal(solveForInput(2, "./day-02/input.example.pt2.1.txt"), 32);
});

test("part 2, example 2", () => {
  assert.equal(solveForInput(2, "./day-02/input.example.pt2.2.txt"), 33);
});

test("part 2, example 3", () => {
  assert.equal(solveForInput(2, "./day-02/input.example.pt2.3.txt"), 55);
});

test("part 2, example 4", () => {
  assert.equal(solveForInput(2, "./day-02/input.example.pt2.4.txt"), 103);
});
