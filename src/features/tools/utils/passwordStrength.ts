import { passwordEntropyBits } from "../../analysis/utils/Entropy";
import {
  findSequentialTriples,
  hasRepeatedChars,
  strengthFromEntropyBits,
} from "../../analysis/utils/analysisEngine";
import PasswordStrengthLevel from "../../analysis/model/PasswordStrengthLevel";

export type StrengthIssue =
  | "short"
  | "sequential"
  | "repeated"
  | "singleClass"
  | "common";

export type CrackTimeUnit =
  | "instant"
  | "seconds"
  | "minutes"
  | "hours"
  | "days"
  | "years"
  | "centuries";

export type CrackTime = { unit: CrackTimeUnit; value: number };

export type StrengthResult = {
  length: number;
  entropyBits: number;
  level: PasswordStrengthLevel;
  issues: StrengthIssue[];
  crackTime: CrackTime;
};

/** Offline attack against a fast hash on a GPU cluster, a deliberately pessimistic assumption. */
const GUESSES_PER_SECOND = 1e10;
const MIN_LENGTH = 12;

const COMMON_PASSWORDS = new Set(
  (
    "password passwort 123456 12345678 123456789 1234567890 qwerty qwertz qwerty123 abc123 111111 " +
    "123123 admin letmein welcome monkey dragon iloveyou football baseball master login sunshine " +
    "princess trustno1 passw0rd password1 password123 hallo hallo123 geheim secret changeme test1234"
  ).split(" "),
);

export function estimateCrackTime(entropyBits: number): CrackTime {
  // On average half of the search space has to be tried.
  const seconds = Math.pow(2, Math.min(entropyBits, 200) - 1) / GUESSES_PER_SECOND;
  if (seconds < 1) return { unit: "instant", value: 0 };
  if (seconds < 60) return { unit: "seconds", value: Math.round(seconds) };
  if (seconds < 3600) return { unit: "minutes", value: Math.round(seconds / 60) };
  if (seconds < 86400) return { unit: "hours", value: Math.round(seconds / 3600) };
  if (seconds < 86400 * 365) return { unit: "days", value: Math.round(seconds / 86400) };
  const years = seconds / (86400 * 365);
  if (years < 100) return { unit: "years", value: Math.round(years) };
  return { unit: "centuries", value: Math.min(Math.round(years / 100), 1e12) };
}

export function analyzePassword(password: string): StrengthResult {
  const length = Array.from(password).length;
  const issues: StrengthIssue[] = [];
  const common = COMMON_PASSWORDS.has(password.toLowerCase());

  if (length > 0 && length < MIN_LENGTH) issues.push("short");
  if (findSequentialTriples(password).length > 0) issues.push("sequential");
  if (hasRepeatedChars(password)) issues.push("repeated");
  if (length > 0 && /^([a-zA-Z]+|\d+)$/.test(password)) issues.push("singleClass");
  if (common) issues.push("common");

  // A known password is never strong, whatever its theoretical entropy is.
  const entropyBits = common ? Math.min(passwordEntropyBits(password), 10) : passwordEntropyBits(password);
  return {
    length,
    entropyBits,
    level: password ? strengthFromEntropyBits(entropyBits) : PasswordStrengthLevel.WEAK,
    issues,
    crackTime: estimateCrackTime(entropyBits),
  };
}
