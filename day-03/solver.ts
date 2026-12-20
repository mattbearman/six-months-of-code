export function solveForInput(part: 1 | 2, input: string): number {
  // console.log("map:");
  // console.log(input);

  const gridAlignedOnly = part === 1;

  // build a 2d array from tree map
  const map: string[][] = input.split("\n").map((line) => line.split(""));

  // log the locations of each tree
  const trees: {x: number, y: number }[] = [];
  let squares = 0;

  for (let y = 0; y < map.length; y++) {
    const row = map[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '#') {
        trees.push({x: x, y: y});
      }
    }
  }

  // for each tree, check the x and y distance to another tree, and see if those
  // can be used to make a non-grid aligned square
  for (let i = 0; i < trees.length; i++) {
    const tree1 = trees[i];

    // can all previous trees be skipped? - j = i + 1
    for (let j = i+1; j < trees.length; j++) {
      // don't check against itself
      if (i === j) continue;

      const tree2 = trees[j];
      const xDist = tree2.x - tree1.x;
      const yDist = tree2.y - tree1.y;

      // don't check backwards or we'll double count
      if (xDist < 1) continue;

      // for grid alignment the y distance must be 0 between the first 2 trees, as that
      // ensures a horizontal line
      if (gridAlignedOnly && yDist !== 0) continue;

      const tree3 = {x: tree2.x - yDist, y: tree2.y + xDist};
      const tree4 = {x: tree1.x - yDist, y: tree1.y + xDist};

      // make sure the rows are in bounds (not beyond the end of the first array dimension)
      if (map[tree3.y] === undefined || map[tree4.y] === undefined) continue;

      // make sure the cols are in bounds (not negative)
      if (tree3.x < 0 || tree4.x < 0) continue;

      if (map[tree3.y][tree3.x] === "#" && map[tree4.y][tree4.x] === "#") {
        // console.log(
        //   "found square: ",
        //   tree1.x, ", ", tree1.y,
        //   " | ",
        //   tree2.x, ", ", tree2.y,
        //   " | ",
        //   tree3.x, ", ", tree3.y,
        //   " | ",
        //   tree4.x, ", ", tree4.y
        // );
        squares += 1;
      }
    }
  }

  return squares;
}
