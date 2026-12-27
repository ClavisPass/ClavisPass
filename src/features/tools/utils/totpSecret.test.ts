import { describe, expect, it } from "vitest";

import { buildTotpUri, formatSecretInBlocks, generateTotpSecret } from "./totpSecret";

const testFill = (array: Uint32Array) => {
  for (let i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 0x100000000);
};

describe("totpSecret", () => {
  it("creates a 32 character base32 secret", () => {
    expect(generateTotpSecret(testFill)).toMatch(/^[A-Z2-7]{32}$/);
  });

  it("builds an otpauth uri", () => {
    const secret = generateTotpSecret(testFill);
    const uri = buildTotpUri(secret, "Example", "me@example.com");
    expect(uri.startsWith("otpauth://totp/")).toBe(true);
    expect(uri).toContain(`secret=${secret}`);
    expect(uri).toContain("issuer=Example");
  });

  it("groups in blocks of four", () => {
    expect(formatSecretInBlocks("ABCDEFGHIJ")).toBe("ABCD EFGH IJ");
  });
});
