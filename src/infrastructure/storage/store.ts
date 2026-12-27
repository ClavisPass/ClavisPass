import AsyncStorage from "@react-native-async-storage/async-storage";
import ModulesEnum from "../../features/vault/model/ModulesEnum";
import {
  getDefaultHotkeys,
  HotkeySettings,
  normalizeHotkeySettings,
} from "../platform/hotkeys";
import { logger } from "../logging/logger";
import { DEFAULT_ENABLED_TOOLS, ToolKey } from "../../features/tools/model/toolRegistry";
import { normalizeEnabledTools } from "../../features/tools/model/toolLayout";

type EnumDef<V extends readonly string[], D extends V[number]> = {
  readonly type: "enum";
  readonly values: V;
  readonly default: D;
};

type NumberDef<D extends number> = {
  readonly type: "number";
  readonly default: D;
};

type BooleanDef<D extends boolean> = {
  readonly type: "boolean";
  readonly default: D;
};

type JsonDef<D> = {
  readonly type: "json";
  readonly default: D;
  readonly validate?: (v: unknown) => v is D;
};

const MODULES_ENUM_VALUES = new Set(Object.values(ModulesEnum) as string[]);

function isModulesEnumValue(v: unknown): v is ModulesEnum {
  return typeof v === "string" && MODULES_ENUM_VALUES.has(v);
}

function normalizeFavoriteModules(input: unknown): ModulesEnum[] | null {
  let arr: unknown[];

  if (Array.isArray(input)) {
    arr = input;
  } else if (typeof input === "string") {
    arr = input
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  } else if (input instanceof Set) {
    arr = Array.from(input as Set<unknown>);
  } else {
    return null;
  }

  const filtered = arr.filter(isModulesEnumValue) as ModulesEnum[];
  if (filtered.length === 0) return [];

  const deduped = Array.from(new Set(filtered));
  return deduped.every(isModulesEnumValue) ? deduped : null;
}

export const storeSchema = {
  DEVICE_ID: {
    type: "json",
    default: null as string | null,
    validate: (v: unknown): v is string | null =>
      v === null || (typeof v === "string" && v.length >= 16),
  },
  THEME_PREFERENCE: {
    type: "enum",
    values: ["light", "dark"] as const,
    default: "light",
  },
  GLASS_TRANSPARENCY: {
    type: "number",
    default: 50,
  },
  GLASS_TINT_STRENGTH: {
    type: "number",
    default: 100,
  },
  CLOSE_BEHAVIOR: {
    type: "enum",
    values: ["hide", "exit"] as const,
    default: "exit",
  },
  BLUR_ON_UNFOCUS: {
    type: "boolean",
    default: true,
  },
  HOTKEYS: {
    type: "json",
    default: getDefaultHotkeys() as HotkeySettings,
    validate: (v: unknown): v is HotkeySettings =>
      normalizeHotkeySettings(v) !== null,
  },
  START_BEHAVIOR: {
    type: "enum",
    values: ["shown", "hidden"] as const,
    default: "shown",
  },
  WINDOW_CONTROLS_STYLE: {
    type: "enum",
    values: ["system", "left", "right"] as const,
    default: "system",
  },
  WINDOW_CORNER_STYLE: {
    type: "enum",
    values: ["rounded", "soft", "square"] as const,
    default: "rounded",
  },
  FAST_ACCESS: {
    type: "enum",
    values: ["disabled", "auto"] as const,
    default: "disabled",
  },
  FAST_ACCESS_POSITION: {
    type: "enum",
    values: ["top-left", "top-right", "bottom-left", "bottom-right"] as const,
    default: "bottom-right",
  },
  SIDEBAR_WIDTH: {
    type: "number",
    default: 180,
  },
  SETTINGS_QUICK_SELECT_WIDTH: {
    type: "number",
    default: 180,
  },
  FAVORITE_FILTER: {
    type: "boolean",
    default: false,
  },
  TWOFA_FILTER: {
    type: "boolean",
    default: false,
  },
  CARD_FILTER: {
    type: "boolean",
    default: false,
  },
  FAVORITE_MODULES: {
    type: "json",
    default: [] as ModulesEnum[],
    validate: (v: unknown): v is ModulesEnum[] =>
      normalizeFavoriteModules(v) !== null,
  },
  TOOLS_ENABLED: {
    type: "json",
    default: [...DEFAULT_ENABLED_TOOLS] as ToolKey[],
    validate: (v: unknown): v is ToolKey[] => normalizeEnabledTools(v) !== null,
  },
  LANGUAGE: {
    type: "enum",
    values: ["en", "de"] as const,
    default: "en",
  },
  DATE_FORMAT: {
    type: "enum",
    values: ["en-US", "de-DE"] as const,
    default: "en-US",
  },
  TIME_FORMAT: {
    type: "enum",
    values: ["en-US", "de-DE"] as const,
    default: "en-US",
  },
  COPY_DURATION: {
    type: "number",
    default: 20,
  },
  AUTOSAVE_DELAY: {
    type: "number",
    default: 30,
  },
  SESSION_DURATION: {
    type: "number",
    default: 30 * 60,
  },
  EXPIRY_REMINDERS: {
    type: "boolean",
    default: false,
  },
  ONBOARDING_DONE: {
    type: "boolean",
    default: false,
  },
  SYSTEM_AUTH_PROMPT_DONE: {
    type: "boolean",
    default: false,
  },
} as const satisfies Record<
  string,
  | EnumDef<readonly string[], string>
  | NumberDef<number>
  | BooleanDef<boolean>
  | JsonDef<any>
>;

export type StoreSchema = typeof storeSchema;
export type DataKey = keyof StoreSchema;

export type StoreValueMap = {
  [K in DataKey]: StoreSchema[K] extends EnumDef<infer V, any>
    ? V[number]
    : StoreSchema[K] extends NumberDef<any>
      ? number
      : StoreSchema[K] extends BooleanDef<any>
        ? boolean
        : StoreSchema[K] extends JsonDef<infer D>
          ? D
          : never;
};

type StoreListener<K extends DataKey = DataKey> = (
  value: StoreValueMap[K],
) => void;

const listeners = new Map<DataKey, Set<StoreListener<any>>>();

function notifyListeners<K extends DataKey>(key: K, value: StoreValueMap[K]) {
  const keyListeners = listeners.get(key);
  if (!keyListeners) return;
  keyListeners.forEach((listener) => {
    try {
      listener(value);
    } catch (e) {
      logger.warn(`Failed to notify listener for ${String(key)}`, e);
    }
  });
}

export function subscribe<K extends DataKey>(
  key: K,
  listener: StoreListener<K>,
): () => void {
  const keyListeners = listeners.get(key) ?? new Set();
  keyListeners.add(listener as StoreListener<any>);
  listeners.set(key, keyListeners);

  return () => {
    const current = listeners.get(key);
    if (!current) return;
    current.delete(listener as StoreListener<any>);
    if (current.size === 0) {
      listeners.delete(key);
    }
  };
}

const SETTINGS_RESET_KEYS = [
  "THEME_PREFERENCE",
  "GLASS_TRANSPARENCY",
  "GLASS_TINT_STRENGTH",
  "CLOSE_BEHAVIOR",
  "BLUR_ON_UNFOCUS",
  "HOTKEYS",
  "START_BEHAVIOR",
  "WINDOW_CONTROLS_STYLE",
  "WINDOW_CORNER_STYLE",
  "FAST_ACCESS",
  "FAST_ACCESS_POSITION",
  "SIDEBAR_WIDTH",
  "SETTINGS_QUICK_SELECT_WIDTH",
  "FAVORITE_FILTER",
  "TWOFA_FILTER",
  "CARD_FILTER",
  "FAVORITE_MODULES",
  "TOOLS_ENABLED",
  "LANGUAGE",
  "DATE_FORMAT",
  "TIME_FORMAT",
  "COPY_DURATION",
  "AUTOSAVE_DELAY",
  "SESSION_DURATION",
  "EXPIRY_REMINDERS",
  "SYSTEM_AUTH_PROMPT_DONE",
] as const satisfies readonly DataKey[];

const DEVICE_RESET_KEYS = Object.keys(storeSchema) as DataKey[];

async function resetKeys(keys: readonly DataKey[]): Promise<void> {
  for (const key of keys) {
    await AsyncStorage.removeItem(key as string);
    notifyListeners(key, storeSchema[key].default as StoreValueMap[typeof key]);
  }
}

export async function resetAppSettings(): Promise<void> {
  await resetKeys(SETTINGS_RESET_KEYS);
}

export async function resetDeviceSettings(): Promise<void> {
  await resetKeys(DEVICE_RESET_KEYS);
}

export async function get<K extends DataKey>(
  key: K,
): Promise<StoreValueMap[K]> {
  const schema = storeSchema[key];
  try {
    const raw = await AsyncStorage.getItem(key as string);
    if (raw !== null) {
      switch (schema.type) {
        case "enum": {
          if ((schema.values as readonly string[]).includes(raw)) {
            return raw as StoreValueMap[K];
          }
          break;
        }
        case "number": {
          const n = Number(raw);
          if (!Number.isNaN(n)) {
            return n as StoreValueMap[K];
          }
          break;
        }
        case "boolean": {
          if (raw === "true") return true as StoreValueMap[K];
          if (raw === "false") return false as StoreValueMap[K];
          // optional: 1/0 ebenfalls akzeptieren
          if (raw === "1") return true as StoreValueMap[K];
          if (raw === "0") return false as StoreValueMap[K];
          break;
        }
        case "json": {
          try {
            const parsed: unknown = JSON.parse(raw);
            if (key === "FAVORITE_MODULES") {
              const norm = normalizeFavoriteModules(parsed);
              if (norm !== null) {
                return norm as StoreValueMap[K];
              }
              break; // fallback auf default
            }
            if (key === "HOTKEYS") {
              const norm = normalizeHotkeySettings(parsed);
              if (norm !== null) {
                return norm as StoreValueMap[K];
              }
              break;
            }
            if (!schema.validate || schema.validate(parsed)) {
              return parsed as StoreValueMap[K];
            }
          } catch {
            // ignore, fällt auf default zurück
          }
          break;
        }
      }
    }
  } catch (e) {
    logger.error(`Failed to get ${String(key)}`, e);
  }
  return schema.default as StoreValueMap[K];
}

export async function set<K extends DataKey>(
  key: K,
  value: StoreValueMap[K],
): Promise<void> {
  const schema = storeSchema[key];
  try {
    switch (schema.type) {
      case "enum": {
        const v = value as unknown as string;
        if (!(schema.values as readonly string[]).includes(v)) {
          logger.warn(`Invalid value '${v}' for key '${String(key)}'`);
          return;
        }
        await AsyncStorage.setItem(key as string, v);
        notifyListeners(key, value);
        break;
      }
      case "number": {
        await AsyncStorage.setItem(key as string, String(value));
        notifyListeners(key, value);
        break;
      }
      case "boolean": {
        await AsyncStorage.setItem(key as string, value ? "true" : "false");
        notifyListeners(key, value);
        break;
      }
      case "json": {
        let v: unknown = value;
        if (v instanceof Set) v = Array.from(v as Set<unknown>);

        if (key === "FAVORITE_MODULES") {
          const norm = normalizeFavoriteModules(v);
          if (norm === null) {
            logger.warn(`Invalid JSON value for key '${String(key)}'`, v);
            return;
          }
          await AsyncStorage.setItem(key as string, JSON.stringify(norm));
          notifyListeners(key, norm as StoreValueMap[K]);
          break;
        }

        if (key === "HOTKEYS") {
          const norm = normalizeHotkeySettings(v);
          if (norm === null) {
            logger.warn(`Invalid JSON value for key '${String(key)}'`, v);
            return;
          }
          await AsyncStorage.setItem(key as string, JSON.stringify(norm));
          notifyListeners(key, norm as StoreValueMap[K]);
          break;
        }

        if (schema.validate && !schema.validate(v)) {
          logger.warn(`Invalid JSON value for key '${String(key)}'`, v);
          return;
        }
        await AsyncStorage.setItem(key as string, JSON.stringify(v));
        notifyListeners(key, value);
        break;
      }
    }
  } catch (e) {
    logger.error(`Failed to set ${String(key)}`, e);
  }
}
