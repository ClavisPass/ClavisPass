import { describe, expect, it } from "vitest";

import { normalizeSearchText, searchTools } from "./toolSearch";

const TOOLS = [
  { key: "PasswordGenerator", title: "Passwort-Generator", description: "Zufällige Passwörter erzeugen" },
  { key: "HashCalculator", title: "Hash-Rechner", description: "SHA-256, SHA-512 und mehr" },
  { key: "TotpTester", title: "TOTP-Tester", description: "Secret prüfen und aktuellen Code sehen" },
  { key: "RandomGenerator", title: "Zufall", description: "UUIDs und Zufallszahlen" },
  { key: "FileHash", title: "Datei-Hash", description: "Prüfsumme einer Datei berechnen" },
] as const;

const keys = (query: string) => searchTools(TOOLS, query).map((tool) => tool.key);

describe("searchTools", () => {
  it("returns everything for an empty query", () => {
    expect(keys("  ")).toHaveLength(TOOLS.length);
  });

  it("ignores case and umlauts", () => {
    expect(keys("PRÜFSUMME")).toEqual(["HashCalculator", "FileHash"]);
    expect(keys("pruefsumme")).toEqual(["HashCalculator", "FileHash"]);
    expect(normalizeSearchText("Größe")).toBe("groesse");
  });

  it("finds tools by keyword", () => {
    expect(keys("uuid")).toContain("RandomGenerator");
    expect(keys("2fa")).toEqual(["TotpTester"]);
  });

  it("requires every term to match", () => {
    expect(keys("hash datei")).toEqual(["FileHash"]);
    expect(keys("hash xyz")).toEqual([]);
  });

  it("ranks title matches before keyword and description matches", () => {
    expect(keys("hash")).toEqual(["HashCalculator", "FileHash"]);
    expect(keys("zufall")[0]).toBe("RandomGenerator");
  });
});
