import { testTable, testRealInput } from "../shared/test-helpers.ts";
import { solveForInput } from "./solver.ts";

testTable(solveForInput, [
  {
    part: 1,
    input: ``,
    answer: 0
  }
]);

// replace 0 with the day number
testRealInput(solveForInput, 0, 1);
testRealInput(solveForInput, 0, 2);
