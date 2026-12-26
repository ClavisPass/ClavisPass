import { describe, expect, it, vi } from "vitest";

vi.mock("expo-crypto", () => ({}));

import type CachedAnalysisItem from "../model/CachedAnalysisItem";
import PasswordStrengthLevel from "../model/PasswordStrengthLevel";
import {
  computeSecurityScore,
  computeSecurityStats,
  securityLevelForScore,
} from "./securityScore";

function item(
  strength: PasswordStrengthLevel,
  flags: Partial<CachedAnalysisItem["flags"]> = {},
): CachedAnalysisItem {
  return {
    ref: { valueId: "v", moduleId: "m", type: "PASSWORD" as any },
    title: "t",
    normalizedTitle: "t",
    entropyBits: 80,
    strength,
    flags: {
      isShort: false,
      hasSequential: false,
      hasRepeatedChars: false,
      reuseGroupSize: 1,
      variantGroupSize: 1,
      pwnedCount: null,
      isCompromised: false,
      ...flags,
    },
  };
}

describe("security score", () => {
  it("returns null for an empty vault", () => {
    expect(computeSecurityScore(computeSecurityStats([]))).toBeNull();
  });

  it("scores a clean vault 100", () => {
    const stats = computeSecurityStats([
      item(PasswordStrengthLevel.STRONG),
      item(PasswordStrengthLevel.STRONG),
    ]);
    expect(stats.clean).toBe(2);
    expect(computeSecurityScore(stats)).toBe(100);
  });

  it("counts findings per category", () => {
    const stats = computeSecurityStats([
      item(PasswordStrengthLevel.WEAK, { isShort: true }),
      item(PasswordStrengthLevel.MEDIUM, { reuseGroupSize: 2 }),
      item(PasswordStrengthLevel.STRONG, { variantGroupSize: 2, pwnedCount: 0 }),
      item(PasswordStrengthLevel.STRONG, { isCompromised: true, pwnedCount: 5 }),
    ]);
    expect(stats).toMatchObject({
      total: 4,
      weak: 1,
      medium: 1,
      strong: 2,
      reused: 1,
      similar: 1,
      compromised: 1,
      weakPattern: 1,
      toFix: 4,
      leakCheckKnown: true,
    });
  });

  it("caps the score below excellent when a password is compromised", () => {
    const list = [
      ...Array.from({ length: 99 }, () => item(PasswordStrengthLevel.STRONG)),
      item(PasswordStrengthLevel.STRONG, { isCompromised: true, pwnedCount: 3 }),
    ];
    const score = computeSecurityScore(computeSecurityStats(list));
    expect(score).toBe(89);
    expect(securityLevelForScore(score!)).toBe("good");
  });

  it("maps scores to levels", () => {
    expect(securityLevelForScore(95)).toBe("excellent");
    expect(securityLevelForScore(80)).toBe("good");
    expect(securityLevelForScore(60)).toBe("fair");
    expect(securityLevelForScore(10)).toBe("poor");
  });
});
