import { countOccurrences } from "../day-01/solver.ts";

export function solveForInput(part: 1 | 2, input: string): number {
  // input is multiple barcodes, new line separated
  const barcodes: string[] = input.split("\n");

  let totalSequenceLength = 0;

  for (let barcode of barcodes) {
    const startSequenceLength = uniqueKnownCharCount(barcode);

    for (let sequenceLength = startSequenceLength; sequenceLength <= barcode.length; sequenceLength++) {
      if(testSequence(barcode, sequenceLength)) {
        totalSequenceLength += sequenceLength
        // console.log(barcode, sequenceLength);
        break;
      }
    }
  }

  return totalSequenceLength;
}

function uniqueKnownCharCount(barcode: string): number {
  // find the unique chars in the barcode - only counts roygbv, so no ? or newline
  // countOccurrences expects an array of chars
  const occurrences = countOccurrences(barcode.split(""), /[roygbv]/);

  // a barcode of only ? would give length 0, make it 1 as 0 length sequence doesn't work
  // and 1 will always work if the barcode is all ?
  return Math.max(occurrences.keys().toArray().length , 1);
}

function testSequence(barcode: string, sequenceLength: number): boolean {
  const slices: string[][] = [];
  let slicePointer = 0;

  while (slicePointer < barcode.length) {
    let slice = barcode.substring(slicePointer, slicePointer + sequenceLength);
    if (slice.length < sequenceLength) {
      slice = slice.padEnd(sequenceLength, "?");
    }
    slices.push(slice.split(""));
    slicePointer += sequenceLength;
  }
  // console.log(slices);
  
  let sequence = slices[0]

  // start comparing the sequence to each of the other slices (so start at 1 instead of 0)
  let sequenceValid = true;

  for (let i = 1; i < slices.length; i++) {
    const slice = slices[i];

    for (let j = 0; j < sequence.length; j++) {
      if (slice[j] === "?") continue;
      if (sequence[j] === "?") {
        sequence[j] = slice[j];
        continue;
      }
      if (slice[j] === sequence[j]) {
        continue;
      }

      sequenceValid = false;
      break;
    }
  }

  // console.log(sequence);

  return sequenceValid;
}
