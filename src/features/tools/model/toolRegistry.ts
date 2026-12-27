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
  /** Icon name of the overview entry. */
  icon: string;
  /** Translation key in the `tools` namespace; the description is `<key>Description`. */
  i18nKey: string;
};

export const TOOL_DEFINITIONS: Record<ToolKey, ToolDefinition> = {
  PasswordGenerator: { icon: "key-variant", i18nKey: "passwordGenerator" },
  QrGenerator: { icon: "qrcode", i18nKey: "qrGenerator" },
  KeyGenerator: { icon: "key-outline", i18nKey: "keyGenerator" },
  HashCalculator: { icon: "pound", i18nKey: "hashCalculator" },
  Converter: { icon: "swap-horizontal", i18nKey: "converter" },
  TotpTester: { icon: "timer-outline", i18nKey: "totpTester" },
  PasswordStrength: { icon: "shield-search", i18nKey: "passwordStrength" },
  LeakCheck: { icon: "database-search-outline", i18nKey: "leakCheck" },
  PolicyChecker: { icon: "clipboard-check-outline", i18nKey: "policyChecker" },
  TextEncrypt: { icon: "lock-outline", i18nKey: "textEncrypt" },
  TotpSecretGenerator: { icon: "cellphone-key", i18nKey: "totpSecretGenerator" },
  PinGenerator: { icon: "dialpad", i18nKey: "pinGenerator" },
  RandomGenerator: { icon: "dice-multiple-outline", i18nKey: "randomGenerator" },
  UsernameGenerator: { icon: "account-outline", i18nKey: "usernameGenerator" },
  EmailAlias: { icon: "at", i18nKey: "emailAlias" },
  JwtDecoder: { icon: "code-json", i18nKey: "jwtDecoder" },
  FileHash: { icon: "file-check-outline", i18nKey: "fileHash" },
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
