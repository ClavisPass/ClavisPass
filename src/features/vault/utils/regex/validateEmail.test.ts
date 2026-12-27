import { describe, expect, it } from "vitest";

import validateEmail from "./validateEmail";

describe("validateEmail", () => {
  it("accepts plus addresses", () => {
    expect(validateEmail("me+shop@example.com")).toBe(true);
  });

  it("accepts the empty value and normal addresses", () => {
    expect(validateEmail("")).toBe(true);
    expect(validateEmail("a.b-c_d@example.co")).toBe(true);
  });

  it("rejects broken addresses", () => {
    expect(validateEmail("nope")).toBe(false);
    expect(validateEmail("a@b")).toBe(false);
    expect(validateEmail("a b@example.com")).toBe(false);
  });
});
