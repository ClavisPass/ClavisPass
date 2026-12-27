import { RandomFill, createRandomInt, getRandomFill } from "../../vault/utils/secureRandom";

export const MIN_PIN_LENGTH = 4;
export const MAX_PIN_LENGTH = 12;
export const DEFAULT_PIN_LENGTH = 6;

export function clampPinLength(length: number) {
  if (!Number.isFinite(length)) return DEFAULT_PIN_LENGTH;
  return Math.min(MAX_PIN_LENGTH, Math.max(MIN_PIN_LENGTH, Math.trunc(length)));
}

/** True for 1234, 4321, 0000 and for PINs that are only a repeated short block like 1212. */
export function isWeakPin(pin: string): boolean {
  if (/^(\d)\1*$/.test(pin)) return true;

  const digits = Array.from(pin, Number);
  const step = digits[1] - digits[0];
  if ((step === 1 || step === -1) && digits.every((d, i) => i === 0 || d - digits[i - 1] === step)) {
    return true;
  }

  for (let size = 1; size <= pin.length / 2; size++) {
    if (pin.length % size === 0 && pin.slice(0, size).repeat(pin.length / size) === pin) {
      return true;
    }
  }
  // Looks like a year of birth (19xx / 20xx) at the start or the end.
  return /^(19|20)\d{2}/.test(pin) || /(19|20)\d{2}$/.test(pin);
}

export function generatePin(
  length: number = DEFAULT_PIN_LENGTH,
  avoidWeak = true,
  fill: RandomFill = getRandomFill(),
): string {
  const size = clampPinLength(length);
  const randomInt = createRandomInt(fill);
  for (let attempt = 0; attempt < 1000; attempt++) {
    const pin = Array.from({ length: size }, () => randomInt(10)).join("");
    if (!avoidWeak || !isWeakPin(pin)) return pin;
  }
  // Practically unreachable; keeps the function total.
  return Array.from({ length: size }, () => randomInt(10)).join("");
}
