import { testRealInput, testTable } from "../shared/test-helpers.ts";
import { solveForInput } from "./solver.ts";

const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

testTable(solveForInput, [
  {
    part: 1,
    input: input,
    answer: 186276
  },
  {
    part: 2,
    input: input,
    answer: 193050
  }
]);

testRealInput(solveForInput, 1, 1);
testRealInput(solveForInput, 1, 2);
