/**
 * Reading time in whole minutes, calculated the way the original Field Notes
 * build (build.py) did it: strip HTML tags, count word runs with Python's
 * Unicode-aware `\w+`, divide by 200 words per minute, round, minimum 1.
 *
 * Python's round() rounds exact halves to the nearest even number
 * (round(2.5) == 2), unlike Math.round, so that is reproduced here.
 */
const WORDS_PER_MINUTE = 200;

function roundHalfToEven(value: number): number {
  const floor = Math.floor(value);
  const diff = value - floor;
  if (diff > 0.5) return floor + 1;
  if (diff < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}

export function readingTime(body: string | undefined): number {
  const text = (body ?? "").replace(/<[^<]+?>/g, "");
  const words = text.match(/[\p{L}\p{N}\p{Mn}\p{Pc}]+/gu)?.length ?? 0;
  return Math.max(1, roundHalfToEven(words / WORDS_PER_MINUTE));
}
