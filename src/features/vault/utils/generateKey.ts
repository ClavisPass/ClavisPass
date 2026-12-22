/**
 * Key / token generator.
 *
 * All output comes from a cryptographically secure random source. Byte based
 * formats (hex, base64, base64url, base32) take the number of random BYTES, so
 * the amount of randomness is the same whatever the encoding is.
 */

import {
  RandomFill,
  createRandomInt,
  getRandomFill,
  randomBytes,
} from "./secureRandom";

export type KeyFormat =
  | "hex"
  | "base64"
  | "base64url"
  | "base32"
  | "alphanumeric"
  | "uuid";

export type KeyOptions = {
  format: KeyFormat;
  /** Random bytes for byte based formats, characters for `alphanumeric`. Ignored for `uuid`. */
  length: number;
  /** Text put in front of the key, e.g. `sk_live_`. Does not count towards the length. */
  prefix: string;
  /** Upper case output (hex and base32 only). */
  uppercase: boolean;
};

export const KEY_FORMATS: KeyFormat[] = [
  "hex",
  "base64url",
  "base64",
  "base32",
  "alphanumeric",
  "uuid",
];

export const MIN_KEY_LENGTH = 1;
export const MAX_KEY_LENGTH = 256;

export const DEFAULT_KEY_OPTIONS: KeyOptions = {
  format: "hex",
  length: 32,
  prefix: "",
  uppercase: false,
};

const BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const ALPHANUMERIC =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function clampKeyLength(length: number) {
  if (!Number.isFinite(length)) return DEFAULT_KEY_OPTIONS.length;
  return Math.min(MAX_KEY_LENGTH, Math.max(MIN_KEY_LENGTH, Math.round(length)));
}

export function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function toBase64(bytes: Uint8Array, alphabet = BASE64, pad = true) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = bytes[i + 1];
    const b2 = bytes[i + 2];
    out += alphabet[b0 >> 2];
    out += alphabet[((b0 & 0x03) << 4) | ((b1 ?? 0) >> 4)];
    if (b1 !== undefined) {
      out += alphabet[((b1 & 0x0f) << 2) | ((b2 ?? 0) >> 6)];
    } else if (pad) {
      out += "=";
    }
    if (b2 !== undefined) {
      out += alphabet[b2 & 0x3f];
    } else if (pad) {
      out += "=";
    }
  }
  return out;
}

/** RFC 4648 base32 without padding (the format used for TOTP secrets). */
export function toBase32(bytes: Uint8Array) {
  let out = "";
  let buffer = 0;
  let bits = 0;
  for (const byte of bytes) {
    buffer = (buffer << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32[(buffer >>> (bits - 5)) & 31];
      bits -= 5;
    }
    buffer &= (1 << bits) - 1;
  }
  if (bits > 0) out += BASE32[(buffer << (5 - bits)) & 31];
  return out;
}

export function generateUuidV4(fill: RandomFill = getRandomFill()) {
  const bytes = randomBytes(16, fill);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = toHex(bytes);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Prefixes may only contain characters that are safe in headers, URLs and env files. */
export function sanitizePrefix(prefix: string) {
  return prefix.replace(/[^A-Za-z0-9_\-.]/g, "").slice(0, 32);
}

/** Entropy of the random part in bits. */
export function estimateKeyEntropyBits(input: Partial<KeyOptions>) {
  const options = { ...DEFAULT_KEY_OPTIONS, ...input };
  if (options.format === "uuid") return 122;
  const length = clampKeyLength(options.length);
  if (options.format === "alphanumeric") return length * Math.log2(62);
  return length * 8;
}

export function generateKey(
  input: Partial<KeyOptions> = {},
  fill: RandomFill = getRandomFill(),
): string {
  const options = { ...DEFAULT_KEY_OPTIONS, ...input };
  const length = clampKeyLength(options.length);
  const prefix = sanitizePrefix(options.prefix);
  let body: string;

  switch (options.format) {
    case "hex": {
      body = toHex(randomBytes(length, fill));
      if (options.uppercase) body = body.toUpperCase();
      break;
    }
    case "base64":
      body = toBase64(randomBytes(length, fill));
      break;
    case "base64url":
      body = toBase64(randomBytes(length, fill), BASE64URL, false);
      break;
    case "base32": {
      body = toBase32(randomBytes(length, fill));
      if (!options.uppercase) body = body.toLowerCase();
      break;
    }
    case "alphanumeric": {
      const randomInt = createRandomInt(fill);
      body = Array.from(
        { length },
        () => ALPHANUMERIC[randomInt(ALPHANUMERIC.length)],
      ).join("");
      break;
    }
    case "uuid":
      body = generateUuidV4(fill);
      break;
  }

  return prefix + body;
}

export default generateKey;
