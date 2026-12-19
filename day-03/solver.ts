export function solveForInput(part: 1 | 2, input: string): number {
  console.log("map:")
  console.log(input);

  // build a 2d array from tree map
  const map: string[][] = input.split("\n").map((line) => line.split(""));
  let treeCount = 0;

  for (let y = 0; y < map.length; y++) {
    const row = map[y];
    for (let x = 0; x < row.length; x++) {
      const cell = row[x];

      // found a tree
      if (cell === "#") {
        for (let width = 1; width < row.length - x; width++) {
          if (row[x + width] === "#") {
            const bottomY = y + width;

            if (bottomY >= map.length) {
              console.log("bottom of square would be out of bounds (", bottomY, ")");
              continue;
            }

            console.log("looking for trees at ", x, ", ", bottomY, " and ", x + width, ", ", bottomY);

            if (map[bottomY][x] === "#" && map[bottomY][x + width] === "#") {
              console.log("found square, length ", width);
              treeCount += 1;
            }
          }
        }
      }
    }
  }

  return treeCount;
}
