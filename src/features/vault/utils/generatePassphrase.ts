/**
 * Passphrase generator: random words from a fixed list, drawn with a secure
 * random source (rejection sampling, no modulo bias).
 */

import PASSPHRASE_WORDS from "../../tools/utils/passphraseWords";
import { RandomFill, createRandomInt, getRandomFill } from "./secureRandom";

export const MIN_PASSPHRASE_WORDS = 3;
export const MAX_PASSPHRASE_WORDS = 12;

/** Separators that are accepted by practically every website. */
export const PASSPHRASE_SEPARATORS = ["-", ".", "_", " ", ""] as const;
export type PassphraseSeparator = (typeof PASSPHRASE_SEPARATORS)[number];

export type PassphraseOptions = {
  words: number;
  separator: PassphraseSeparator;
  capitalize: boolean;
  /** Appends one random digit to a random word. */
  includeNumber: boolean;
};

export const DEFAULT_PASSPHRASE_OPTIONS: PassphraseOptions = {
  words: 5,
  separator: "-",
  capitalize: false,
  includeNumber: false,
};

export function clampPassphraseWords(words: number) {
  if (!Number.isFinite(words)) return DEFAULT_PASSPHRASE_OPTIONS.words;
  return Math.min(
    MAX_PASSPHRASE_WORDS,
    Math.max(MIN_PASSPHRASE_WORDS, Math.round(words)),
  );
}

/** Entropy in bits. The digit adds log2(words * 10) because word and digit are both random. */
export function estimatePassphraseEntropyBits(input: Partial<PassphraseOptions>) {
  const options = { ...DEFAULT_PASSPHRASE_OPTIONS, ...input };
  const count = clampPassphraseWords(options.words);
  let bits = count * Math.log2(PASSPHRASE_WORDS.length);
  if (options.includeNumber) bits += Math.log2(count * 10);
  return bits;
}

export function generatePassphrase(
  input: Partial<PassphraseOptions> = {},
  fill: RandomFill = getRandomFill(),
): string {
  const options = { ...DEFAULT_PASSPHRASE_OPTIONS, ...input };
  const randomInt = createRandomInt(fill);
  const count = clampPassphraseWords(options.words);

  const words = Array.from(
    { length: count },
    () => PASSPHRASE_WORDS[randomInt(PASSPHRASE_WORDS.length)],
  ).map((word) =>
    options.capitalize ? word[0].toUpperCase() + word.slice(1) : word,
  );

  if (options.includeNumber) {
    words[randomInt(count)] += String(randomInt(10));
  }

  return words.join(options.separator);
}

export default generatePassphrase;
