import { describe, expect, it } from "vitest";
import generatePassword, {
  DEFAULT_PASSWORD_OPTIONS,
  EXTENDED_SYMBOLS,
  MAX_PASSWORD_LENGTH,
  SAFE_SYMBOLS,
  clampPasswordLength,
  estimateEntropyBits,
  getPasswordStrength,
} from "./generatePassword";

// Deterministic fill so tests do not depend on real randomness.
const sequenceFill = (start = 0) => {
  let counter = start;
  return (array: Uint32Array) => {
    for (let i = 0; i < array.length; i++) {
      counter = (counter * 1664525 + 1013904223) >>> 0;
      array[i] = counter;
    }
  };
};

const FORBIDDEN = `"'\`\\ <>|~`;

describe("generatePassword", () => {
  it("respects the requested length", () => {
    expect(generatePassword({ length: 32 })).toHaveLength(32);
    expect(generatePassword({ length: MAX_PASSWORD_LENGTH })).toHaveLength(
      MAX_PASSWORD_LENGTH,
    );
  });

  it("uses the secure random source by default", () => {
    const a = generatePassword({ length: 40 });
    const b = generatePassword({ length: 40 });
    expect(a).not.toBe(b);
  });

  it("contains every enabled character class at least once", () => {
    for (let seed = 0; seed < 200; seed++) {
      const password = generatePassword({ length: 8 }, sequenceFill(seed));
      expect(password).toMatch(/[a-z]/);
      expect(password).toMatch(/[A-Z]/);
      expect(password).toMatch(/[0-9]/);
      expect(password).toMatch(/[!@#$%&*\-_+=]/);
    }
  });

  it("never emits symbols outside the safe set by default", () => {
    for (let seed = 0; seed < 200; seed++) {
      const password = generatePassword({ length: 64 }, sequenceFill(seed));
      for (const char of password) {
        if (/[a-zA-Z0-9]/.test(char)) continue;
        expect(SAFE_SYMBOLS).toContain(char);
      }
    }
  });

  it("never emits problematic characters, even with the extended set", () => {
    for (let seed = 0; seed < 200; seed++) {
      const password = generatePassword(
        { length: 64, symbolSet: "extended" },
        sequenceFill(seed),
      );
      for (const char of password) {
        expect(FORBIDDEN).not.toContain(char);
        if (/[a-zA-Z0-9]/.test(char)) continue;
        expect(EXTENDED_SYMBOLS).toContain(char);
      }
    }
  });

  it("leaves out classes that are disabled", () => {
    const password = generatePassword({
      length: 50,
      uppercase: false,
      numbers: false,
      symbols: false,
    });
    expect(password).toMatch(/^[a-z]+$/);
  });

  it("can exclude ambiguous characters", () => {
    for (let seed = 0; seed < 100; seed++) {
      const password = generatePassword(
        { length: 100, excludeAmbiguous: true },
        sequenceFill(seed),
      );
      expect(password).not.toMatch(/[0O1lI|]/);
    }
  });

  it("can force a leading letter", () => {
    for (let seed = 0; seed < 200; seed++) {
      const password = generatePassword(
        { length: 12, startWithLetter: true },
        sequenceFill(seed),
      );
      expect(password[0]).toMatch(/[a-zA-Z]/);
    }
  });

  it("falls back to lowercase when every class is disabled", () => {
    const password = generatePassword({
      length: 10,
      lowercase: false,
      uppercase: false,
      numbers: false,
      symbols: false,
    });
    expect(password).toMatch(/^[a-z]{10}$/);
  });

  it("is long enough to fit one character per enabled class", () => {
    expect(generatePassword({ length: 1 }).length).toBeGreaterThanOrEqual(4);
  });
});

describe("password helpers", () => {
  it("clamps the length", () => {
    expect(clampPasswordLength(0)).toBe(4);
    expect(clampPasswordLength(9999)).toBe(MAX_PASSWORD_LENGTH);
    expect(clampPasswordLength(NaN)).toBe(DEFAULT_PASSWORD_OPTIONS.length);
    expect(clampPasswordLength(12.6)).toBe(13);
  });

  it("estimates entropy and strength", () => {
    const weak = estimateEntropyBits({ ...DEFAULT_PASSWORD_OPTIONS, length: 6 });
    const strong = estimateEntropyBits({ ...DEFAULT_PASSWORD_OPTIONS, length: 14 });
    expect(strong).toBeGreaterThan(weak);
    expect(getPasswordStrength(weak)).toBe("weak");
    expect(getPasswordStrength(strong)).toBe("strong");
    expect(getPasswordStrength(130)).toBe("veryStrong");
  });
});
