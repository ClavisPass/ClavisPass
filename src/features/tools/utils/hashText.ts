import CryptoJS from "crypto-js";

export type HashAlgorithm = "MD5" | "SHA1" | "SHA256" | "SHA384" | "SHA512";

export const HASH_ALGORITHMS: HashAlgorithm[] = [
  "SHA256",
  "SHA512",
  "SHA384",
  "SHA1",
  "MD5",
];

/** MD5 and SHA-1 are broken for security purposes; they are only useful to compare checksums. */
export const WEAK_HASH_ALGORITHMS: HashAlgorithm[] = ["MD5", "SHA1"];

const HASHERS = {
  MD5: CryptoJS.MD5,
  SHA1: CryptoJS.SHA1,
  SHA256: CryptoJS.SHA256,
  SHA384: CryptoJS.SHA384,
  SHA512: CryptoJS.SHA512,
};

const HMACS = {
  MD5: CryptoJS.HmacMD5,
  SHA1: CryptoJS.HmacSHA1,
  SHA256: CryptoJS.HmacSHA256,
  SHA384: CryptoJS.HmacSHA384,
  SHA512: CryptoJS.HmacSHA512,
};

export type HashResult = { hex: string; base64: string };

/** Hashes UTF-8 text. With `hmacKey` a keyed HMAC is calculated instead. */
export function hashText(
  text: string,
  algorithm: HashAlgorithm,
  hmacKey?: string,
): HashResult {
  const digest = hmacKey
    ? HMACS[algorithm](text, hmacKey)
    : HASHERS[algorithm](text);
  return {
    hex: digest.toString(CryptoJS.enc.Hex),
    base64: digest.toString(CryptoJS.enc.Base64),
  };
}

/** Hashes raw bytes, e.g. the content of a file. */
export function hashBytes(bytes: Uint8Array, algorithm: HashAlgorithm): HashResult {
  const words: number[] = [];
  for (let i = 0; i < bytes.length; i++) {
    words[i >>> 2] |= bytes[i] << (24 - (i % 4) * 8);
  }
  const digest = HASHERS[algorithm](CryptoJS.lib.WordArray.create(words, bytes.length));
  return {
    hex: digest.toString(CryptoJS.enc.Hex),
    base64: digest.toString(CryptoJS.enc.Base64),
  };
}
