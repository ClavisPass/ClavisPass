import { describe, expect, it } from "vitest";

import {
  addTool,
  getAvailableTools,
  normalizeEnabledTools,
  removeTool,
} from "./toolLayout";
import { TOOL_KEYS } from "./toolRegistry";

describe("toolLayout", () => {
  it("drops unknown and duplicate keys", () => {
    expect(
      normalizeEnabledTools(["Converter", "Nope", "Converter", "TotpTester"]),
    ).toEqual(["Converter", "TotpTester"]);
    expect(normalizeEnabledTools("Converter")).toBeNull();
  });

  it("lists the tools that are not enabled", () => {
    const available = getAvailableTools(["Converter"]);
    expect(available).not.toContain("Converter");
    expect(available).toHaveLength(TOOL_KEYS.length - 1);
  });

  it("adds and removes tools", () => {
    expect(addTool(["Converter"], "TotpTester")).toEqual(["Converter", "TotpTester"]);
    expect(addTool(["Converter"], "Converter")).toEqual(["Converter"]);
    expect(removeTool(["Converter", "TotpTester"], "Converter")).toEqual(["TotpTester"]);
  });
});
