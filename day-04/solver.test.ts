import { testTable, testRealInput } from "../shared/test-helpers.ts";
import { solveForInput } from "./solver.ts";

testTable(solveForInput, [
  {
    part: 1,
    input: `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`,
    answer: 16
  }
]);

testRealInput(solveForInput, 4, 1);
testRealInput(solveForInput, 4, 2);
