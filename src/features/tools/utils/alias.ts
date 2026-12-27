import PASSPHRASE_WORDS from "./passphraseWords";
import { RandomFill, createRandomInt, getRandomFill } from "../../vault/utils/secureRandom";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

export type UsernameStyle = "words" | "random";

export function generateUsername(
  style: UsernameStyle = "words",
  fill: RandomFill = getRandomFill(),
): string {
  const randomInt = createRandomInt(fill);
  if (style === "random") {
    return Array.from({ length: 12 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  }
  const word = () => PASSPHRASE_WORDS[randomInt(PASSPHRASE_WORDS.length)];
  return `${word()}${word()}${randomInt(100)}`;
}

/** Random tag for plus addressing, e.g. `shop-k3j9x2`. */
export function generateAliasTag(label: string, fill: RandomFill = getRandomFill()): string {
  const randomInt = createRandomInt(fill);
  const clean = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 20);
  const suffix = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return clean ? `${clean}-${suffix}` : suffix;
}

export type PlusAddressResult =
  | { ok: true; value: string }
  | { ok: false; error: "invalidEmail" };

/** `me@example.com` + `shop` -> `me+shop@example.com`. */
export function buildPlusAddress(email: string, tag: string): PlusAddressResult {
  const match = /^([^\s@+]+)(?:\+[^\s@]*)?@([^\s@]+\.[^\s@]+)$/.exec(email.trim());
  if (!match) return { ok: false, error: "invalidEmail" };
  return { ok: true, value: tag ? `${match[1]}+${tag}@${match[2]}` : `${match[1]}@${match[2]}` };
}
