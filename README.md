# Six(ish) months of code

_One a day? Ain't nobody got time for that_

24 code challenges, one a week, just shy of 6 months. This year I'll get to the end. Probably

## Structure

Each day's puzzle lives in its own directory, in the format `day-DD`, where DD is the day number, zero padded for days before 10.

That directory needs to contain at the very least the puzzle input, called `input.real.txt` (not committed to git), and a `solver.ts` file, which exports a method with the following signature:

```ts
export function solveForInput(part: 1 | 2, inputFile: string): number
```

This allows the root `solve.ts` file to do its thing.

Each day should also have a `solver.test.ts` file, and a `notes.md` file, but I can see myself getting lazy with those as this goes on...

## Testing

`shared/test-helpers.ts` exports a `testTable` helper function, which takes an array of hashes, each hash has keys for `part: 1 | 2`, `input: string` and `answer: number`. Remember the trailing new lines on the input to make it like they've come from a text file.

There's also a `testRealInput` helper. That requires `input.real.txt`, `answer.pt1.txt` and `answer.pt2.txt` files. These files are all git ignored, if the files are missing, that helper just skips.

Tests are run with NPM

```sh
npm test
```

## Running

Call the `solve` script passing in the day, part, and optionally the input string.

 - Days don't need to be zero padding, ie: `npm solve -- 1 1` will run the files in the `day-01` directory
 - Omitting the input file argument will default to the content of the `input.real.txt` input file
 - Input files are read from the same directory as the solver - `day-DD`

```sh
# Run the real input on day 1, part 1
npm run solve -- 1 1

# Run the specified input on day 3, part 2
npm run solve -- 03 2 abc123
```

_To be honest, it's quicker and easier to use `node solve.ts`, I just like not specifying the file extension_

## Clauding

NOPE. AI is only used to ask general questions about TypeScript (I'm new here). This is 100% human slop.
