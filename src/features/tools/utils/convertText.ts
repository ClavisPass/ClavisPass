import { toBase64, toHex } from "../../vault/utils/generateKey";

export type ConvertFormat = "base64" | "base64url" | "hex" | "url";
export type ConvertDirection = "encode" | "decode";

export const CONVERT_FORMATS: ConvertFormat[] = [
  "base64",
  "base64url",
  "hex",
  "url",
];

export type ConvertResult =
  | { ok: true; value: string }
  | { ok: false; error: "invalidInput" };

const BASE64_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64URL_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

const utf8Encode = (text: string) => new TextEncoder().encode(text);
const utf8Decode = (bytes: Uint8Array) =>
  new TextDecoder("utf-8", { fatal: true }).decode(bytes);

function fromBase64(input: string, alphabet: string): Uint8Array | null {
  const clean = input.replace(/\s+/g, "").replace(/=+$/, "");
  if (clean.length % 4 === 1) return null;
  const bytes: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value < 0) return null;
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((buffer >>> bits) & 0xff);
      buffer &= (1 << bits) - 1;
    }
  }
  return new Uint8Array(bytes);
}

function fromHex(input: string): Uint8Array | null {
  const clean = input.replace(/[\s:]+/g, "").replace(/^0x/i, "");
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) return null;
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

/** Encodes or decodes UTF-8 text. Never throws. */
export function convertText(
  input: string,
  format: ConvertFormat,
  direction: ConvertDirection,
): ConvertResult {
  const invalid: ConvertResult = { ok: false, error: "invalidInput" };
  try {
    if (direction === "encode") {
      switch (format) {
        case "base64":
          return { ok: true, value: toBase64(utf8Encode(input)) };
        case "base64url":
          return {
            ok: true,
            value: toBase64(utf8Encode(input), BASE64URL_ALPHABET, false),
          };
        case "hex":
          return { ok: true, value: toHex(utf8Encode(input)) };
        case "url":
          return { ok: true, value: encodeURIComponent(input) };
      }
    }

    switch (format) {
      case "base64":
      case "base64url": {
        // Accept both alphabets when decoding.
        const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
        const bytes = fromBase64(normalized, BASE64_ALPHABET);
        return bytes ? { ok: true, value: utf8Decode(bytes) } : invalid;
      }
      case "hex": {
        const bytes = fromHex(input);
        return bytes ? { ok: true, value: utf8Decode(bytes) } : invalid;
      }
      case "url":
        return { ok: true, value: decodeURIComponent(input) };
    }
  } catch {
    return invalid;
  }
}
