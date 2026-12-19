import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { puzzlePath } from "./utils.ts";

type solver = (part: 1 | 2, input: string) => number;

export function testTable(solver: solver, table: {part: 1 | 2, input: string, answer: number}[]) {
  for (let i = 0; i < table.length; i++) {
    const testCase = table[i];
  
    test(`part ${testCase.part}, example ${i}`, () => {
      assert.equal(solver(testCase.part, testCase.input), testCase.answer);
    });
  }
}

export function testRealInput(solver: solver, day: number, part: 1 | 2) {
  const path = puzzlePath(day);
  const input = readFileSync(`${path}input.real.txt`, "utf-8");
  const answer = parseInt(readFileSync(`${path}answer.pt${part}.txt`, "utf-8"));

  if (input && answer) {
    test(`day ${day}, part ${part} real input`, () => {
      assert.equal(solver(part, input), answer);
    });
  }
}
