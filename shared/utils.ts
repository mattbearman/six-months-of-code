export function puzzlePath(day: number | string): string {
  day = day.toString();
  return `./day-${day.padStart(2, "0")}/`;
}
