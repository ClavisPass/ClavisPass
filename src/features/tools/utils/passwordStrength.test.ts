import { describe, expect, it, vi } from "vitest";

vi.mock("expo-crypto", () => ({}));

import PasswordStrengthLevel from "../../analysis/model/PasswordStrengthLevel";
import { analyzePassword, estimateCrackTime } from "./passwordStrength";

describe("analyzePassword", () => {
  it("flags a common password as weak and instantly crackable", () => {
    const result = analyzePassword("password");
    expect(result.level).toBe(PasswordStrengthLevel.WEAK);
    expect(result.issues).toContain("common");
    expect(result.crackTime.unit).toBe("instant");
  });

  it("detects sequences, repeats and short length", () => {
    const result = analyzePassword("abc111");
    expect(result.issues).toEqual(expect.arrayContaining(["short", "sequential", "repeated"]));
  });

  it("rates a long random password as strong", () => {
    const result = analyzePassword("t7#Qm9$vLx2!pRz8Wd4^");
    expect(result.level).toBe(PasswordStrengthLevel.STRONG);
    expect(result.issues).toEqual([]);
    expect(result.crackTime.unit).toBe("centuries");
  });

  it("handles the empty password", () => {
    expect(analyzePassword("").issues).toEqual([]);
  });
});

describe("estimateCrackTime", () => {
  it("grows with entropy", () => {
    expect(estimateCrackTime(20).unit).toBe("instant");
    expect(estimateCrackTime(50).unit).not.toBe("instant");
  });
});
