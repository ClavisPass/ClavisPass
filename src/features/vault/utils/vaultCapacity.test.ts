import { describe, expect, it } from "vitest";

import {
  checkAttachmentCapacity,
  getSavedAttachmentBase64Length,
  getStoredVaultLimitBytes,
} from "./vaultCapacity";

describe("getSavedAttachmentBase64Length", () => {
  const data = {
    entries: [
      {
        modules: [
          { id: "m1", module: "attachment", files: [{ dataBase64: "AAAA" }, { dataBase64: "BB" }] },
          { id: "m2", module: "attachment", files: [{ dataBase64: "CCCCCC" }] },
        ],
      },
    ],
  };

  it("sums the files of the given module only", () => {
    expect(getSavedAttachmentBase64Length(data, "m1")).toBe(6);
    expect(getSavedAttachmentBase64Length(data, "m2")).toBe(6);
    expect(getSavedAttachmentBase64Length(data, "none")).toBe(0);
  });
});

describe("checkAttachmentCapacity", () => {
  it("has lower limits on android than on ios", () => {
    expect(getStoredVaultLimitBytes("android")).toBeLessThan(getStoredVaultLimitBytes("web"));
    expect(getStoredVaultLimitBytes("web")).toBeLessThan(getStoredVaultLimitBytes("ios"));
  });

  it("allows a small file and blocks one that exceeds the limit", () => {
    const base = { platform: "android", savedJsonLength: 100_000, savedModuleBase64Length: 0, currentModuleBase64Length: 0 };
    expect(checkAttachmentCapacity({ ...base, newFileBase64Length: 50_000 }).fits).toBe(true);
    expect(checkAttachmentCapacity({ ...base, newFileBase64Length: 2_000_000 }).fits).toBe(false);
  });

  it("does not count the module's saved files twice", () => {
    const result = checkAttachmentCapacity({
      platform: "android",
      savedJsonLength: 1_000_000,
      savedModuleBase64Length: 900_000,
      currentModuleBase64Length: 900_000,
      newFileBase64Length: 0,
    });
    expect(result.projectedBytes).toBe(Math.ceil((1_000_000 / 1) * (4 / 3)));
  });
});
