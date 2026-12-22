/**
 * Password generator.
 *
 * - Randomness comes from a cryptographically secure source only (never Math.random).
 * - Characters are drawn with rejection sampling, so there is no modulo bias.
 * - Every enabled character class appears at least once, which satisfies the
 *   "must contain upper/lower/number/symbol" rules of most websites.
 * - The default symbol set only contains symbols that practically all websites
 *   accept. Quotes, backslash, backtick, spaces, angle brackets and similar
 *   characters are never generated.
 */

import { RandomFill, createRandomInt, getRandomFill } from "./secureRandom";

export const MIN_PASSWORD_LENGTH = 4;
export const MAX_PASSWORD_LENGTH = 128;

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";

/** Accepted by virtually every website. */
export const SAFE_SYMBOLS = "!@#$%&*-_+=";
/** Wider set for sites that allow it. Still free of quotes, backslash, backtick, space, <>, | and ~. */
export const EXTENDED_SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?/";
/** Characters that are easy to mix up when read or typed by hand. */
const AMBIGUOUS = new Set("0O1lI|".split(""));

export type SymbolSet = "safe" | "extended";

export type PasswordOptions = {
  length: number;
  lowercase: boolean;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
  symbolSet: SymbolSet;
  excludeAmbiguous: boolean;
  startWithLetter: boolean;
};

export const DEFAULT_PASSWORD_OPTIONS: PasswordOptions = {
  length: 20,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  symbolSet: "safe",
  excludeAmbiguous: false,
  startWithLetter: false,
};

function filterAmbiguous(chars: string, exclude: boolean) {
  if (!exclude) return chars;
  return chars
    .split("")
    .filter((char) => !AMBIGUOUS.has(char))
    .join("");
}

export function getSymbols(symbolSet: SymbolSet) {
  return symbolSet === "extended" ? EXTENDED_SYMBOLS : SAFE_SYMBOLS;
}

/** Character pools of the enabled classes, in a fixed order. */
export function getCharacterPools(options: PasswordOptions) {
  const pools: { kind: "lowercase" | "uppercase" | "numbers" | "symbols"; chars: string }[] = [];
  const add = (
    enabled: boolean,
    kind: "lowercase" | "uppercase" | "numbers" | "symbols",
    chars: string,
  ) => {
    if (!enabled) return;
    const filtered = filterAmbiguous(chars, options.excludeAmbiguous);
    if (filtered.length > 0) pools.push({ kind, chars: filtered });
  };
  add(options.lowercase, "lowercase", LOWERCASE);
  add(options.uppercase, "uppercase", UPPERCASE);
  add(options.numbers, "numbers", NUMBERS);
  add(options.symbols, "symbols", getSymbols(options.symbolSet));
  return pools;
}

export function clampPasswordLength(length: number) {
  if (!Number.isFinite(length)) return DEFAULT_PASSWORD_OPTIONS.length;
  return Math.min(
    MAX_PASSWORD_LENGTH,
    Math.max(MIN_PASSWORD_LENGTH, Math.round(length)),
  );
}

/** Size of the pool the password is drawn from. */
export function getPoolSize(options: PasswordOptions) {
  return getCharacterPools(options).reduce(
    (sum, pool) => sum + pool.chars.length,
    0,
  );
}

/** Rough entropy estimate in bits. */
export function estimateEntropyBits(options: PasswordOptions) {
  const poolSize = getPoolSize(options);
  if (poolSize <= 1) return 0;
  return clampPasswordLength(options.length) * Math.log2(poolSize);
}

export type PasswordStrength = "weak" | "fair" | "strong" | "veryStrong";

export function getPasswordStrength(bits: number): PasswordStrength {
  if (bits < 50) return "weak";
  if (bits < 75) return "fair";
  if (bits < 110) return "strong";
  return "veryStrong";
}

export function generatePassword(
  input: Partial<PasswordOptions> = {},
  fill: RandomFill = getRandomFill(),
): string {
  const options: PasswordOptions = { ...DEFAULT_PASSWORD_OPTIONS, ...input };
  let pools = getCharacterPools(options);
  // Never return an empty password: fall back to lowercase letters.
  if (pools.length === 0) {
    pools = [{ kind: "lowercase", chars: filterAmbiguous(LOWERCASE, options.excludeAmbiguous) }];
  }

  const randomInt = createRandomInt(fill);
  const length = Math.max(clampPasswordLength(options.length), pools.length);
  const allChars = pools.map((pool) => pool.chars).join("");

  // One guaranteed character per enabled class, the rest from the combined pool.
  const characters: string[] = pools.map(
    (pool) => pool.chars[randomInt(pool.chars.length)],
  );
  while (characters.length < length) {
    characters.push(allChars[randomInt(allChars.length)]);
  }

  // Fisher-Yates shuffle so the guaranteed characters are not always up front.
  for (let i = characters.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [characters[i], characters[j]] = [characters[j], characters[i]];
  }

  if (options.startWithLetter) {
    const letters = pools
      .filter((pool) => pool.kind === "lowercase" || pool.kind === "uppercase")
      .map((pool) => pool.chars)
      .join("");
    if (letters.length > 0) {
      const isLetter = (char: string) => letters.includes(char);
      if (!isLetter(characters[0])) {
        const index = characters.findIndex(isLetter);
        if (index > 0) {
          [characters[0], characters[index]] = [characters[index], characters[0]];
        } else {
          characters[0] = letters[randomInt(letters.length)];
        }
      }
    }
  }

  return characters.join("");
}

export default generatePassword;
