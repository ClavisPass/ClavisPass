import { describe, expect, it } from "vitest";
import { hashBytes, hashText } from "./hashText";

describe("hashText", () => {
  it("matches known digests", () => {
    expect(hashText("", "MD5").hex).toBe("d41d8cd98f00b204e9800998ecf8427e");
    expect(hashText("abc", "SHA1").hex).toBe(
      "a9993e364706816aba3e25717850c26c9cd0d89d",
    );
    expect(hashText("abc", "SHA256").hex).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
    expect(hashText("abc", "SHA512").hex).toBe(
      "ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f",
    );
  });

  it("hashes UTF-8 text as UTF-8 bytes", () => {
    // SHA-256 of the two bytes C3 A4 ("ä" in UTF-8)
    expect(hashText("ä", "SHA256").hex).toBe(
      "33e6d73fee82904c8d7afb78de1154d1e8dc2a0edb08120e63df5b9385c2d9cc",
    );
  });

  it("calculates HMACs", () => {
    expect(
      hashText("The quick brown fox jumps over the lazy dog", "SHA256", "key").hex,
    ).toBe("f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8");
  });

  it("also returns base64", () => {
    expect(hashText("abc", "MD5").base64).toBe("kAFQmDzST7DWlj99KOF/cg==");
  });
});

describe("hashBytes", () => {
  it("matches the text hash for the same bytes", () => {
    const bytes = new TextEncoder().encode("abc");
    expect(hashBytes(bytes, "SHA256").hex).toBe(hashText("abc", "SHA256").hex);
    expect(hashBytes(new Uint8Array(0), "MD5").hex).toBe(
      "d41d8cd98f00b204e9800998ecf8427e",
    );
  });
});
