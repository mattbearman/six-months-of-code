import { readFileSync } from "node:fs";

export function solveForInput(part: 1 | 2, inputFile: string): number {
  const puzzleInput = readFileSync(inputFile, "utf-8");
  const idCounts = countOccurrences(puzzleInput.split("\n"), /\d+/);

  let idCountsArray = sortOccurrences(idCounts, part === 1 ? "desc" : "asc");

  // take only the first three ids as integers
  const firstThreeIds = idCountsArray.slice(0, 3).map((tuple) => parseInt(tuple[0]));

  // multiple their IDs together
  const answer = firstThreeIds.reduce((accumulator, currentValue) => accumulator * currentValue);

  return answer;
}

export function countOccurrences(input: string[], validChars: RegExp): Map<string, number> {
  const occurrences = new Map<string, number>;

  for(let char of input) {
    if (!char.match(validChars)) {
      continue;
    }

    const charCount = occurrences.get(char) || 0;
    occurrences.set(char, charCount + 1);
  }

  return occurrences;
}

export function sortOccurrences(occurrences: Map<string, number>, direction: "asc" | "desc"): Array<[string, number]> {
  // Spread the map into a 2d array, eg: [[ '57', 6 ], [ '55', 1 ]]
  let occurrencesArray = [...occurrences];

  switch (direction) {
    case "desc":
      // sort the 2d array so those with the highest count come first
      return occurrencesArray.sort((a, b) => b[1] - a[1]);

    case "asc":
      // sort the 2d array so those with the lowest count come first
      return occurrencesArray.sort((a, b) => a[1] - b[1]);
  }
}