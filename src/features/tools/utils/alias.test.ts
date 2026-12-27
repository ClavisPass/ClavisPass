import { describe, expect, it } from "vitest";

import { buildPlusAddress, generateAliasTag, generateUsername } from "./alias";

const testFill = (array: Uint32Array) => {
  for (let i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 0x100000000);
};

describe("alias", () => {
  it("builds plus addresses", () => {
    expect(buildPlusAddress("me@example.com", "shop")).toEqual({
      ok: true,
      value: "me+shop@example.com",
    });
    expect(buildPlusAddress("me+old@example.com", "shop")).toEqual({
      ok: true,
      value: "me+shop@example.com",
    });
    expect(buildPlusAddress("nope", "shop")).toEqual({ ok: false, error: "invalidEmail" });
  });

  it("creates usernames and tags", () => {
    expect(generateUsername("random", testFill)).toMatch(/^[a-z0-9]{12}$/);
    expect(generateUsername("words", testFill)).toMatch(/^[a-z]+\d{1,2}$/);
    expect(generateAliasTag("My Shop!", testFill)).toMatch(/^my-shop-[a-z0-9]{6}$/);
    expect(generateAliasTag("", testFill)).toMatch(/^[a-z0-9]{6}$/);
  });
});
