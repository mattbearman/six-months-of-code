import { testTable, testRealInput } from "../shared/test-helpers.ts";
import { solveForInput } from "./solver.ts";

testTable(solveForInput, [
  {
    part: 1,
    input: `#...#\n.....\n.....\n.....\n#...#`,
    answer: 1
  },
  {
    part: 1,
    input: `.#..#
.....
.....
.#..#
.....`,
    answer: 1
  },
  {
    part: 1,
    input: `.....
.....
.##..
.##..
.....
`,
    answer: 1
  },
  {
    part: 1,
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    answer: 1
  },
  {
    part: 1,
    input: `#..#
.##.
.##.
#..#`,
    answer: 2
  },
  {
    part: 1,
    input: `#...#
.....
..#.#
.....
#.#.#`,
    answer: 2
  },
  {
    part: 1,
    input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
    answer: 2
  },
  {
    part: 1,
    input: `.##..
.##.#
.....
#.##.
..##.`,
    answer: 2
  },
  {
    part: 1,
    input: `#.#.#
.....
#.#.#
.....
#.#.#`,
    answer: 5
  },
  {
    part: 1,
    input: `#####
#####
#####
#####
#####`,
    answer: 30
  },
  {
    part: 2,
    input: `.#...
....#
.....
#....
...#.
`,
    answer: 1
  },
  {
    part: 2,
    input: `..#..
.....
#...#
.....
..#..
`,
    answer: 1
  },
  {
    part: 2,
    input: `....#..
.......
#......
.......
......#
.......
..#....
`,
    answer: 1
  },
  {
    part: 2,
    input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
    answer: 6
  },
  {
    part: 2,
    input: `#.###
.##.#
##.##
.#.#.
.##.#
`,
    answer: 5
  },
]);

testRealInput(solveForInput, 3, 1);
testRealInput(solveForInput, 3, 2);
