import { testTable, testRealInput } from "../shared/test-helpers.ts";
import { solveForInput } from "./solver.ts";

testTable(solveForInput, [
  { part: 1, input: "obbvb\n", answer: 16 },
  { part: 1, input: "roygbv\n", answer: 11 },
  { part: 1, input: "vbgyor\n", answer: 30 },
  { part: 1, input: "vvvvvv\n", answer: 35 },
  { part: 2, input: "rybryb\n", answer: 32 },
  { part: 2, input: "vrvbvg\n", answer: 33 },
  { part: 2, input: "groovyyoyo\n", answer: 55 },
  { part: 2, input: "roygbvroygbvroygbv\n", answer: 103 },
])

testRealInput(solveForInput, 2, 1);
testRealInput(solveForInput, 2, 2);
