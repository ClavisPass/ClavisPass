import { describe, expect, it } from "vitest";

import { webSodiumProvider } from "../../../infrastructure/crypto/provider/webSodiumProvider";
import { decryptText, encryptText } from "./textCrypto";

describe("textCrypto", () => {
  it("round-trips text including unicode", async () => {
    const token = await encryptText(webSodiumProvider, "Geheimnis ✓", "pw-1");
    expect(token.startsWith("cp1.")).toBe(true);
    expect(await decryptText(webSodiumProvider, token, "pw-1")).toEqual({
      ok: true,
      text: "Geheimnis ✓",
    });
  });

  it("uses a fresh salt and nonce each time", async () => {
    const a = await encryptText(webSodiumProvider, "x", "pw");
    const b = await encryptText(webSodiumProvider, "x", "pw");
    expect(a).not.toBe(b);
  });

  it("rejects the wrong password and broken tokens", async () => {
    const token = await encryptText(webSodiumProvider, "secret", "right");
    expect(await decryptText(webSodiumProvider, token, "wrong")).toEqual({
      ok: false,
      error: "wrongPassword",
    });
    expect(await decryptText(webSodiumProvider, "hello", "x")).toEqual({
      ok: false,
      error: "invalidToken",
    });
    expect(await decryptText(webSodiumProvider, "cp1.AAAA", "x")).toEqual({
      ok: false,
      error: "invalidToken",
    });
  });
});
