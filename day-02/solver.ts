import { readFileSync } from "node:fs";
import { countOccurrences } from "../day-01/solver.ts";

const pattern: string[] = "roygbv".split("");
const patternLength = pattern.length;

export function solveForInput(part: 1 | 2, inputFile: string): number {
  const puzzleInput = readFileSync(inputFile, "utf-8");

  switch (part) {
    case 1:
      return distanceTraveled(puzzleInput);

    case 2:
      return maxDistanceTraveled(puzzleInput);
  }
}

function distanceTraveled(puzzleInput: string): number {
  // Always start on Red, the first colour in the pattern
  let pointer = 0;

  for (let waypoint of puzzleInput.split("")) {
    // Skip iteration if the waypoint isn't in the patter
    // mostly this is just to handle a trailing new line
    if (!pattern.includes(waypoint)) {
      continue;
    }

    // no waypoint should ever be more than 6 moves
    // eg: on r moving r = 6
    //     on b moving to b = 6
    for (let steps = 1; steps <= 6; steps++) {
      if (pattern[(pointer + steps) % patternLength] === waypoint) {
        pointer += steps;
        break;
      }
    }
  }

  return pointer;
}

function maxDistanceTraveled(puzzleInput: string): number {
  const waypoints = countOccurrences(puzzleInput.split(""), /[roygbv]/);

  return 0;
}
