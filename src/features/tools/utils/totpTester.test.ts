import { describe, expect, it } from "vitest";
import { computeTotp, formatTotpCode } from "./totpTester";

// RFC 6238 test secret "12345678901234567890" in base32.
const RFC_SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";

describe("computeTotp", () => {
  it("matches the RFC 6238 SHA1 vector", () => {
    const result = computeTotp(
      { secret: RFC_SECRET, digits: 8, period: 30, algorithm: "SHA1" },
      59_000,
    );
    expect(result).toMatchObject({ ok: true, code: "94287082" });
  });

  it("reports the remaining seconds in the period", () => {
    const result = computeTotp(
      { secret: RFC_SECRET, digits: 6, period: 30, algorithm: "SHA1" },
      59_000,
    );
    expect(result.ok && result.remaining).toBe(1);
  });

  it("accepts spaces, lowercase and otpauth URIs", () => {
    const spaced = computeTotp(
      { secret: "gezd gnbv gy3t qojq gezd gnbv gy3t qojq", digits: 8, period: 30, algorithm: "SHA1" },
      59_000,
    );
    expect(spaced).toMatchObject({ ok: true, code: "94287082" });

    const uri = computeTotp(
      {
        secret: `otpauth://totp/Test:me?secret=${RFC_SECRET}&digits=8&period=30`,
        digits: 6,
        period: 30,
        algorithm: "SHA1",
      },
      59_000,
    );
    expect(uri).toMatchObject({ ok: true, code: "94287082" });
  });

  it("returns errors instead of throwing", () => {
    const base = { digits: 6, period: 30, algorithm: "SHA1" as const };
    expect(computeTotp({ ...base, secret: "" })).toEqual({ ok: false, error: "empty" });
    expect(computeTotp({ ...base, secret: "not base32 !" })).toEqual({
      ok: false,
      error: "invalidSecret",
    });
    expect(computeTotp({ ...base, secret: "otpauth://hotp/x?secret=ABC&counter=1" }).ok).toBe(false);
  });

  it("formats codes in two groups", () => {
    expect(formatTotpCode("123456")).toBe("123 456");
    expect(formatTotpCode("1234567")).toBe("1234 567");
    expect(formatTotpCode("12345678")).toBe("1234 5678");
  });
});
