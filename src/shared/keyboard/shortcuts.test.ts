import { afterEach, describe, expect, it, vi } from "vitest";

import {
  findShortcut,
  formatCombo,
  getHelpEntries,
  matchesCombo,
  registerShortcut,
} from "./shortcuts";

const key = (
  k: string,
  mods: Partial<{ ctrlKey: boolean; metaKey: boolean; altKey: boolean; shiftKey: boolean }> = {},
) => ({ key: k, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...mods });

describe("matchesCombo", () => {
  it("matches ctrl and meta for Ctrl combos, case-insensitive", () => {
    expect(matchesCombo(key("s", { ctrlKey: true }), "Ctrl+S")).toBe(true);
    expect(matchesCombo(key("S", { metaKey: true }), "Ctrl+S")).toBe(true);
    expect(matchesCombo(key("s"), "Ctrl+S")).toBe(false);
  });

  it("requires exact modifiers", () => {
    expect(matchesCombo(key("c", { ctrlKey: true, shiftKey: true }), "Ctrl+C")).toBe(false);
    expect(matchesCombo(key("c", { ctrlKey: true, shiftKey: true }), "Ctrl+Shift+C")).toBe(true);
    expect(matchesCombo(key("ArrowUp", { altKey: true }), "Alt+ArrowUp")).toBe(true);
  });

  it("ignores shift for ?", () => {
    expect(matchesCombo(key("?", { shiftKey: true }), "?")).toBe(true);
  });
});

describe("registry", () => {
  const disposers: Array<() => void> = [];
  afterEach(() => {
    disposers.splice(0).forEach((dispose) => dispose());
  });

  it("prefers the newest registration", () => {
    const first = vi.fn();
    const second = vi.fn();
    disposers.push(
      registerShortcut({ combo: "Ctrl+S", labelKey: "a", group: "g", handler: first }),
      registerShortcut({ combo: "Ctrl+S", labelKey: "b", group: "g", handler: second }),
    );
    const entry = findShortcut(key("s", { ctrlKey: true }), false);
    entry?.handler({} as KeyboardEvent);
    expect(second).toHaveBeenCalled();
    expect(first).not.toHaveBeenCalled();
    expect(getHelpEntries().filter((item) => item.combo === "Ctrl+S")).toHaveLength(1);
  });

  it("prefers higher priority over newer registrations", () => {
    const dialog = vi.fn();
    const screen = vi.fn();
    disposers.push(
      registerShortcut({ combo: "Escape", labelKey: "a", group: "g", handler: dialog, priority: 100 }),
      registerShortcut({ combo: "Escape", labelKey: "b", group: "g", handler: screen }),
    );
    findShortcut(key("Escape"), false)?.handler({} as KeyboardEvent);
    expect(dialog).toHaveBeenCalled();
    expect(screen).not.toHaveBeenCalled();
  });

  it("skips unmodified shortcuts inside text inputs", () => {
    disposers.push(
      registerShortcut({ combo: "?", labelKey: "a", group: "g", handler: () => {} }),
    );
    expect(findShortcut(key("?", { shiftKey: true }), true)).toBeNull();
    expect(findShortcut(key("?", { shiftKey: true }), false)).not.toBeNull();
  });

  it("skips disabled shortcuts", () => {
    disposers.push(
      registerShortcut({
        combo: "Ctrl+G",
        labelKey: "a",
        group: "g",
        handler: () => {},
        enabled: () => false,
      }),
    );
    expect(findShortcut(key("g", { ctrlKey: true }), false)).toBeNull();
  });
});

describe("formatCombo", () => {
  it("formats for windows and mac", () => {
    expect(formatCombo("Ctrl+Shift+C", false)).toBe("Ctrl+Shift+C");
    expect(formatCombo("Ctrl+ArrowUp", false)).toBe("Ctrl+↑");
    expect(formatCombo("Ctrl+S", true)).toBe("⌘S");
  });
});
