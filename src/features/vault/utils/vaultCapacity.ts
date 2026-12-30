/**
 * Capacity guard for attachments. The whole vault is stored as one string in
 * AsyncStorage, which is limited per platform:
 *  - Android: the database is capped at 6 MB, and a single value above roughly
 *    2 MB can fail to read back (CursorWindow).
 *  - Web/desktop: localStorage allows about 5 MB per origin.
 * The numbers below are conservative estimates for the *stored* (encrypted,
 * Base64) vault, not measured values. Adjust them here when the storage changes.
 */
const MB = 1024 * 1024;

export type StoragePlatform = "android" | "ios" | "web" | string;

export function getStoredVaultLimitBytes(platform: StoragePlatform): number {
  switch (platform) {
    case "android":
      return 1.5 * MB;
    case "web":
      return 2.4 * MB;
    default:
      return 20 * MB;
  }
}

/** Encrypting and Base64-encoding the JSON grows it by about a third. */
const STORED_GROWTH_FACTOR = 4 / 3;

export function estimateStoredBytes(jsonLength: number): number {
  return Math.ceil(jsonLength * STORED_GROWTH_FACTOR);
}

/** Total Base64 length of the files of one attachment module in saved vault data. */
export function getSavedAttachmentBase64Length(
  data: unknown,
  moduleId: string,
): number {
  let total = 0;
  const visit = (node: unknown, depth: number) => {
    if (!node || typeof node !== "object" || depth > 8) return;
    if (Array.isArray(node)) {
      node.forEach((item) => visit(item, depth + 1));
      return;
    }
    const record = node as Record<string, unknown>;
    if (record.id === moduleId && Array.isArray(record.files)) {
      for (const file of record.files) {
        const base64 = (file as { dataBase64?: unknown })?.dataBase64;
        if (typeof base64 === "string") total += base64.length;
      }
      return;
    }
    Object.values(record).forEach((value) => visit(value, depth + 1));
  };
  visit(data, 0);
  return total;
}

export type CapacityCheck = {
  fits: boolean;
  projectedBytes: number;
  limitBytes: number;
};

/**
 * Whether adding a file keeps the stored vault below the platform limit.
 * `savedJsonLength` is the saved vault; the module's saved files are replaced
 * by its current (possibly unsaved) files plus the new one.
 */
export function checkAttachmentCapacity(params: {
  platform: StoragePlatform;
  savedJsonLength: number;
  savedModuleBase64Length: number;
  currentModuleBase64Length: number;
  newFileBase64Length: number;
}): CapacityCheck {
  const jsonLength =
    params.savedJsonLength -
    params.savedModuleBase64Length +
    params.currentModuleBase64Length +
    params.newFileBase64Length;
  const projectedBytes = estimateStoredBytes(jsonLength);
  const limitBytes = getStoredVaultLimitBytes(params.platform);
  return { fits: projectedBytes <= limitBytes, projectedBytes, limitBytes };
}
