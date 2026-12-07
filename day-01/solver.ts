import { readFileSync } from "node:fs";

export function solveForInput(part: 1 | 2, inputFile: string): number {
  const puzzleInput = readFileSync(inputFile, "utf-8");
  const idCounts = new Map<string, number>;

  for(let id of puzzleInput.split("\n")) {
    if (id === "") {
      continue;
    }

    const idCount = idCounts.get(id) || 0;
    idCounts.set(id, idCount + 1);
  }

  // Spread the map into a 2d array, eg: [[ '57', 6 ], [ '55', 1 ]]
  let idCountsArray = [...idCounts];

  if (part === 1) {
    // sort the 2d array so those with the highest count come first
    idCountsArray.sort((a, b) => b[1] - a[1]);
  }
  if (part === 2) {
    // sort the 2d array so those with the lowest count come first
    idCountsArray.sort((a, b) => a[1] - b[1]);
  }

  // take only the first three ids as integers
  const firstThreeIds = idCountsArray.slice(0, 3).map((tuple) => parseInt(tuple[0]));

  // multiple their IDs together
  const answer = firstThreeIds.reduce((accumulator, currentValue) => accumulator * currentValue);

  return answer;
}
