const day = process.argv[2].padStart(2, "0");
const path = `./day-${day}/`;
const part = parseInt(process.argv[3]);
const inputFile = `${path}${process.argv[4] || "input.real.txt"}`;

const solverFile: string = `${path}/solver.ts`;
const solver = await import(solverFile);

const answer = solver.solveForInput(part, inputFile);
console.log(answer);
