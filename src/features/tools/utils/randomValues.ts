import { generateUuidV4 } from "../../vault/utils/generateKey";
import { RandomFill, createRandomInt, getRandomFill } from "../../vault/utils/secureRandom";

export const MAX_UUID_COUNT = 20;

export function generateUuids(count: number, fill: RandomFill = getRandomFill()): string[] {
  const size = Math.min(MAX_UUID_COUNT, Math.max(1, Math.trunc(count) || 1));
  return Array.from({ length: size }, () => generateUuidV4(fill));
}

export type RandomRangeResult =
  | { ok: true; value: number }
  | { ok: false; error: "invalidRange" };

/** Uniform integer in [min, max] (both inclusive). */
export function randomIntInRange(
  min: number,
  max: number,
  fill: RandomFill = getRandomFill(),
): RandomRangeResult {
  if (
    !Number.isSafeInteger(min) ||
    !Number.isSafeInteger(max) ||
    min > max ||
    max - min + 1 > 0xffffffff
  ) {
    return { ok: false, error: "invalidRange" };
  }
  return { ok: true, value: min + createRandomInt(fill)(max - min + 1) };
}
