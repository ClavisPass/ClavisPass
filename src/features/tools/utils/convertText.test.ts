import { describe, expect, it } from "vitest";
import { convertText } from "./convertText";

const value = (r: ReturnType<typeof convertText>) =>
  r.ok ? r.value : `ERR:${r.error}`;

describe("convertText", () => {
  it("encodes and decodes base64", () => {
    expect(value(convertText("foobar", "base64", "encode"))).toBe("Zm9vYmFy");
    expect(value(convertText("Zm9vYmE=", "base64", "decode"))).toBe("fooba");
    expect(value(convertText("Zm9vYmE", "base64", "decode"))).toBe("fooba");
  });

  it("handles UTF-8 round trips", () => {
    const text = "Grüße 🔐 äöü";
    for (const format of ["base64", "base64url", "hex", "url"] as const) {
      const encoded = convertText(text, format, "encode");
      expect(encoded.ok).toBe(true);
      if (encoded.ok) {
        expect(value(convertText(encoded.value, format, "decode"))).toBe(text);
      }
    }
  });

  it("uses the url safe alphabet without padding for base64url", () => {
    expect(value(convertText("??>>", "base64url", "encode"))).toBe("Pz8-Pg");
    expect(value(convertText("Pz8-Pg", "base64url", "decode"))).toBe("??>>");
  });

  it("encodes and decodes hex", () => {
    expect(value(convertText("abc", "hex", "encode"))).toBe("616263");
    expect(value(convertText("61 62:63", "hex", "decode"))).toBe("abc");
  });

  it("encodes and decodes URL components", () => {
    expect(value(convertText("a b&c=d", "url", "encode"))).toBe("a%20b%26c%3Dd");
    expect(value(convertText("a%20b%26c", "url", "decode"))).toBe("a b&c");
  });

  it("reports invalid input instead of throwing", () => {
    expect(value(convertText("not base64!", "base64", "decode"))).toBe("ERR:invalidInput");
    expect(value(convertText("abc", "hex", "decode"))).toBe("ERR:invalidInput");
    expect(value(convertText("%E0%A4%A", "url", "decode"))).toBe("ERR:invalidInput");
    expect(value(convertText("//8=", "base64", "decode"))).toBe("ERR:invalidInput");
  });
});
