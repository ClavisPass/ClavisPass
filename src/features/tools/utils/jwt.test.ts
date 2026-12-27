import { describe, expect, it } from "vitest";

import { decodeJwt } from "./jwt";

// {"alg":"HS256","typ":"JWT"}.{"sub":"123","name":"Ä","exp":1700000000}
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
  "eyJzdWIiOiIxMjMiLCJuYW1lIjoiw4QiLCJleHAiOjE3MDAwMDAwMDB9." +
  "c2ln";

describe("decodeJwt", () => {
  it("decodes header and payload including UTF-8", () => {
    const result = decodeJwt(TOKEN, 1_600_000_000_000);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.algorithm).toBe("HS256");
    expect(result.payload.name).toBe("Ä");
    expect(result.expiresAt).toBe(1_700_000_000_000);
    expect(result.expired).toBe(false);
    expect(result.hasSignature).toBe(true);
  });

  it("marks an expired token", () => {
    const result = decodeJwt(`Bearer ${TOKEN}`, 1_800_000_000_000);
    expect(result.ok && result.expired).toBe(true);
  });

  it("rejects garbage", () => {
    expect(decodeJwt("")).toEqual({ ok: false, error: "empty" });
    expect(decodeJwt("a.b")).toEqual({ ok: false, error: "invalid" });
    expect(decodeJwt("a.b.c")).toEqual({ ok: false, error: "invalid" });
  });
});
