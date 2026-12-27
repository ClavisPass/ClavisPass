import { describe, expect, it } from "vitest";

import { DEFAULT_POLICY, checkPolicy, longestRun } from "./passwordPolicy";

describe("checkPolicy", () => {
  it("passes a compliant password", () => {
    const results = checkPolicy("Abcdefgh1234", DEFAULT_POLICY);
    expect(results.every((r) => r.passed)).toBe(true);
  });

  it("reports each failing rule", () => {
    const results = checkPolicy("abc", DEFAULT_POLICY);
    const failed = results.filter((r) => !r.passed).map((r) => r.id);
    expect(failed).toEqual(["minLength", "upper", "digit"]);
  });

  it("only checks enabled rules", () => {
    const results = checkPolicy("aaaa", {
      ...DEFAULT_POLICY,
      minLength: 1,
      requireLower: false,
      requireUpper: false,
      requireDigit: false,
      maxRepeat: 3,
    });
    expect(results.map((r) => r.id)).toEqual(["minLength", "maxRepeat"]);
    expect(results[1].passed).toBe(false);
  });

  it("finds the longest run", () => {
    expect(longestRun("aabbbc")).toBe(3);
    expect(longestRun("")).toBe(0);
  });
});
