import { describe, expect, it } from "vitest";
import generateKey, {
  KEY_FORMATS,
  clampKeyLength,
  estimateKeyEntropyBits,
  generateUuidV4,
  sanitizePrefix,
  toBase32,
  toBase64,
  toHex,
} from "./generateKey";

const bytes = (text: string) => new TextEncoder().encode(text);

describe("encoders", () => {
  it("encodes base64 like the RFC test vectors", () => {
    expect(toBase64(bytes(""))).toBe("");
    expect(toBase64(bytes("f"))).toBe("Zg==");
    expect(toBase64(bytes("fo"))).toBe("Zm8=");
    expect(toBase64(bytes("foo"))).toBe("Zm9v");
    expect(toBase64(bytes("foobar"))).toBe("Zm9vYmFy");
  });

  it("encodes base32 like the RFC test vectors (without padding)", () => {
    expect(toBase32(bytes("f"))).toBe("MY");
    expect(toBase32(bytes("fo"))).toBe("MZXQ");
    expect(toBase32(bytes("foo"))).toBe("MZXW6");
    expect(toBase32(bytes("foobar"))).toBe("MZXW6YTBOI");
  });

  it("encodes hex", () => {
    expect(toHex(new Uint8Array([0, 15, 255]))).toBe("000fff");
  });
});

describe("generateKey", () => {
  it("creates the expected output length per format", () => {
    expect(generateKey({ format: "hex", length: 16 })).toHaveLength(32);
    expect(generateKey({ format: "base64", length: 32 })).toHaveLength(44);
    expect(generateKey({ format: "base64url", length: 32 })).toHaveLength(43);
    expect(generateKey({ format: "base32", length: 20 })).toHaveLength(32);
    expect(generateKey({ format: "alphanumeric", length: 40 })).toHaveLength(40);
    expect(generateKey({ format: "uuid" })).toHaveLength(36);
  });

  it("only uses the alphabet of the chosen format", () => {
    expect(generateKey({ format: "hex", length: 64 })).toMatch(/^[0-9a-f]+$/);
    expect(generateKey({ format: "hex", length: 64, uppercase: true })).toMatch(/^[0-9A-F]+$/);
    expect(generateKey({ format: "base64url", length: 64 })).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(generateKey({ format: "base32", length: 64 })).toMatch(/^[a-z2-7]+$/);
    expect(generateKey({ format: "alphanumeric", length: 64 })).toMatch(/^[A-Za-z0-9]+$/);
  });

  it("creates valid v4 UUIDs", () => {
    for (let i = 0; i < 50; i++) {
      expect(generateUuidV4()).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      );
    }
  });

  it("adds a sanitized prefix", () => {
    expect(generateKey({ format: "hex", length: 4, prefix: "sk_live_" })).toMatch(
      /^sk_live_[0-9a-f]{8}$/,
    );
    expect(sanitizePrefix('a b"c\\d<e>')).toBe("abcde");
  });

  it("generates different keys each time", () => {
    for (const format of KEY_FORMATS) {
      expect(generateKey({ format, length: 32 })).not.toBe(
        generateKey({ format, length: 32 }),
      );
    }
  });

  it("clamps the length and estimates entropy", () => {
    expect(clampKeyLength(0)).toBe(1);
    expect(clampKeyLength(10000)).toBe(256);
    expect(estimateKeyEntropyBits({ format: "hex", length: 32 })).toBe(256);
    expect(estimateKeyEntropyBits({ format: "uuid" })).toBe(122);
  });
});
