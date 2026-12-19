import { readFileSync } from "node:fs";
import { puzzlePath } from "./shared/utils.ts";

const path = puzzlePath(process.argv[2]);
const part = parseInt(process.argv[3]);
const input = process.argv[4] || readFileSync(`${path}${"input.real.txt"}`, "utf-8");;

const solverFile: string = `${path}/solver.ts`;
const solver = await import(solverFile);

const answer = solver.solveForInput(part, input);
console.log(answer);
