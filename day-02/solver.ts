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
  let distanceTraveled = 0;
  const waypoints = countOccurrences(puzzleInput.split(""), /[roygbv]/);
  let rearrangedPattern = "";

  // starts on red
  let patternPosition = 0;
  let currentWaypoint = pattern[patternPosition];

  // Find the best waypoint to move to, starting with the current colour (six moves)
  // and working backwards
  // sum the total waypoints left
  while (waypoints.values().reduce((accumulator, currentValue) => accumulator + currentValue)) {
    let offset = patternLength;

    for (offset; offset > 0; offset--) {
      console.log("Offset: ", offset);

      const movingTo = pattern[(patternPosition + offset) % patternLength];
      console.log(`moving from ${currentWaypoint} to ${movingTo}`);

      const waypointsLeftOfType = waypoints.get(movingTo) || 0;
      if (waypointsLeftOfType > 0) {
        // the offset = the distance traveled, eg: 6 for r to r, 1 for r to o 
        distanceTraveled += offset;
        console.log(`found waypoint, added distance: `, offset);
        console.log(`- total distance: `, distanceTraveled);
        rearrangedPattern += movingTo.repeat(waypointsLeftOfType);

        waypoints.set(movingTo, waypointsLeftOfType - 1);

        patternPosition = (patternPosition + offset) % patternLength;
        currentWaypoint = pattern[patternPosition % patternLength];

        break;
      }
    }
  }

  console.log(rearrangedPattern);
  console.log(distanceTraveled);

  return distanceTraveled;
}
