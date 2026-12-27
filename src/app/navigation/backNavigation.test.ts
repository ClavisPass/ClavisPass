import { describe, expect, it } from "vitest";

import { findStackBackTarget } from "./backNavigation";

const tabs = (stack: any) => ({
  key: "tab",
  type: "tab",
  index: 1,
  routes: [
    { key: "h", name: "HomeStack" },
    { key: "t", name: "ToolsStack", state: stack },
  ],
});

describe("findStackBackTarget", () => {
  it("returns null when every stack is at its root", () => {
    const state = tabs({
      key: "s",
      type: "stack",
      index: 0,
      routes: [{ key: "a", name: "Tools" }],
    });
    expect(findStackBackTarget(state)).toBeNull();
  });

  it("targets the focused stack when it can go back", () => {
    const state = tabs({
      key: "s",
      type: "stack",
      index: 1,
      routes: [
        { key: "a", name: "Tools" },
        { key: "b", name: "KeyGenerator" },
      ],
    });
    expect(findStackBackTarget(state)).toEqual({ stackKey: "s", returnTo: undefined });
  });

  it("reports the origin tab of a screen opened from another tab", () => {
    const state = tabs({
      key: "s",
      type: "stack",
      index: 1,
      routes: [
        { key: "a", name: "Home" },
        { key: "b", name: "Edit", params: { returnTo: "WalletStack" } },
      ],
    });
    expect(findStackBackTarget(state)?.returnTo).toBe("WalletStack");
  });

  it("handles missing state", () => {
    expect(findStackBackTarget(undefined)).toBeNull();
  });
});
