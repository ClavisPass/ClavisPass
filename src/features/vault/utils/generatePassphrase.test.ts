import { describe, expect, it } from "vitest";
import PASSPHRASE_WORDS from "../../tools/utils/passphraseWords";
import generatePassphrase, {
  clampPassphraseWords,
  estimatePassphraseEntropyBits,
} from "./generatePassphrase";

describe("passphrase word list", () => {
  it("has unique, clean words", () => {
    expect(new Set(PASSPHRASE_WORDS).size).toBe(PASSPHRASE_WORDS.length);
    expect(PASSPHRASE_WORDS.length).toBeGreaterThan(900);
    for (const word of PASSPHRASE_WORDS) {
      expect(word).toMatch(/^[a-z]{3,8}$/);
    }
  });
});

describe("generatePassphrase", () => {
  it("creates the requested number of words with the separator", () => {
    const passphrase = generatePassphrase({ words: 6, separator: "-" });
    expect(passphrase.split("-")).toHaveLength(6);
    for (const word of passphrase.split("-")) {
      expect(PASSPHRASE_WORDS).toContain(word);
    }
  });

  it("supports other separators and none", () => {
    expect(generatePassphrase({ words: 4, separator: "." }).split(".")).toHaveLength(4);
    expect(generatePassphrase({ words: 4, separator: " " }).split(" ")).toHaveLength(4);
    expect(generatePassphrase({ words: 3, separator: "" })).toMatch(/^[a-z]+$/);
  });

  it("can capitalize every word", () => {
    const words = generatePassphrase({ words: 8, capitalize: true }).split("-");
    for (const word of words) expect(word).toMatch(/^[A-Z][a-z]+$/);
  });

  it("can add exactly one digit", () => {
    for (let i = 0; i < 50; i++) {
      const passphrase = generatePassphrase({ words: 5, includeNumber: true });
      expect(passphrase.match(/\d/g)).toHaveLength(1);
    }
  });

  it("clamps the word count and estimates entropy", () => {
    expect(clampPassphraseWords(1)).toBe(3);
    expect(clampPassphraseWords(99)).toBe(12);
    const base = estimatePassphraseEntropyBits({ words: 5 });
    expect(base).toBeGreaterThan(48);
    expect(estimatePassphraseEntropyBits({ words: 5, includeNumber: true })).toBeGreaterThan(base);
  });

  it("generates different passphrases each time", () => {
    expect(generatePassphrase()).not.toBe(generatePassphrase());
  });
});
