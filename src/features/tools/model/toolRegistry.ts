/**
 * All tools of the toolbox. A tool is only shown on the overview when the user
 * has enabled it (see `TOOLS_ENABLED` in the store). The order of the enabled
 * list is the order on the overview.
 */
export const TOOL_KEYS = [
  "PasswordGenerator",
  "QrGenerator",
  "KeyGenerator",
  "HashCalculator",
  "Converter",
  "TotpTester",
  "PasswordStrength",
  "LeakCheck",
  "PolicyChecker",
  "TextEncrypt",
  "TotpSecretGenerator",
  "PinGenerator",
  "RandomGenerator",
  "UsernameGenerator",
  "EmailAlias",
  "JwtDecoder",
  "FileHash",
] as const;

export type ToolKey = (typeof TOOL_KEYS)[number];

export type ToolDefinition = {
  /** Extra search terms (normalized, lowercase, no umlauts) in German and English. */
  keywords: string[];
  /** Icon name of the overview entry. */
  icon: string;
  /** Translation key in the `tools` namespace; the description is `<key>Description`. */
  i18nKey: string;
};

export const TOOL_DEFINITIONS: Record<ToolKey, ToolDefinition> = {
  PasswordGenerator: { keywords: ["passwort", "password", "generator", "zufall", "random", "passphrase"], icon: "key-variant", i18nKey: "passwordGenerator" },
  QrGenerator: { keywords: ["qr", "code", "wlan", "wifi", "link"], icon: "qrcode", i18nKey: "qrGenerator" },
  KeyGenerator: { keywords: ["key", "schluessel", "api", "token", "secret", "hex", "base64", "uuid"], icon: "key-outline", i18nKey: "keyGenerator" },
  HashCalculator: { keywords: ["hash", "sha", "md5", "hmac", "pruefsumme", "checksum"], icon: "pound", i18nKey: "hashCalculator" },
  Converter: { keywords: ["base64", "hex", "url", "kodieren", "dekodieren", "encode", "decode"], icon: "swap-horizontal", i18nKey: "converter" },
  TotpTester: { keywords: ["totp", "otp", "2fa", "authenticator", "code", "zwei", "faktor"], icon: "timer-outline", i18nKey: "totpTester" },
  PasswordStrength: { keywords: ["staerke", "strength", "entropie", "knacken", "crack", "bewerten"], icon: "shield-search", i18nKey: "passwordStrength" },
  LeakCheck: { keywords: ["leak", "geleakt", "breach", "pwned", "hibp", "datenleck"], icon: "database-search-outline", i18nKey: "leakCheck" },
  PolicyChecker: { keywords: ["richtlinie", "policy", "regeln", "vorgabe", "laenge"], icon: "clipboard-check-outline", i18nKey: "policyChecker" },
  TextEncrypt: { keywords: ["verschluesseln", "entschluesseln", "encrypt", "decrypt", "notiz", "text"], icon: "lock-outline", i18nKey: "textEncrypt" },
  TotpSecretGenerator: { keywords: ["totp", "secret", "otp", "2fa", "authenticator", "qr"], icon: "cellphone-key", i18nKey: "totpSecretGenerator" },
  PinGenerator: { keywords: ["pin", "zahlencode", "code", "ziffern"], icon: "dialpad", i18nKey: "pinGenerator" },
  RandomGenerator: { keywords: ["zufall", "random", "uuid", "guid", "zahl", "wuerfel"], icon: "dice-multiple-outline", i18nKey: "randomGenerator" },
  UsernameGenerator: { keywords: ["benutzername", "username", "nutzername", "name"], icon: "account-outline", i18nKey: "usernameGenerator" },
  EmailAlias: { keywords: ["email", "mail", "alias", "adresse", "plus"], icon: "at", i18nKey: "emailAlias" },
  JwtDecoder: { keywords: ["jwt", "token", "json", "web", "decode"], icon: "code-json", i18nKey: "jwtDecoder" },
  FileHash: { keywords: ["datei", "file", "hash", "pruefsumme", "checksum", "sha"], icon: "file-check-outline", i18nKey: "fileHash" },
};

/** Tools shown until the user customizes the toolbox. */
export const DEFAULT_ENABLED_TOOLS: ToolKey[] = [
  "PasswordGenerator",
  "QrGenerator",
  "KeyGenerator",
  "HashCalculator",
  "Converter",
  "TotpTester",
];

const KEY_SET = new Set<string>(TOOL_KEYS);

export function isToolKey(value: unknown): value is ToolKey {
  return typeof value === "string" && KEY_SET.has(value);
}
