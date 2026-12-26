import type CachedAnalysisItem from "../model/CachedAnalysisItem";
import PasswordStrengthLevel from "../model/PasswordStrengthLevel";
import { riskScoreFromCached } from "./riskModel";

export type SecurityLevel = "excellent" | "good" | "fair" | "poor";

export type SecurityStats = {
  total: number;
  /** Entries without any finding. */
  clean: number;
  /** Entries with at least one finding. */
  toFix: number;
  strong: number;
  medium: number;
  weak: number;
  compromised: number;
  reused: number;
  similar: number;
  /** Weak, too short, sequential or repeated characters (same as Analysis "weak"). */
  weakPattern: number;
  /** True when at least one entry has a leak check result. */
  leakCheckKnown: boolean;
  /** Sum of per-entry risk (0-100 each). */
  riskSum: number;
};

export function computeSecurityStats(list: CachedAnalysisItem[]): SecurityStats {
  const stats: SecurityStats = {
    total: list.length,
    clean: 0,
    toFix: 0,
    strong: 0,
    medium: 0,
    weak: 0,
    compromised: 0,
    reused: 0,
    similar: 0,
    weakPattern: 0,
    leakCheckKnown: false,
    riskSum: 0,
  };

  for (const item of list) {
    const flags = item.flags;
    const risk = riskScoreFromCached(item.strength, flags);

    if (risk > 0) stats.toFix++;
    else stats.clean++;
    stats.riskSum += risk;

    if (item.strength === PasswordStrengthLevel.WEAK) stats.weak++;
    else if (item.strength === PasswordStrengthLevel.MEDIUM) stats.medium++;
    else stats.strong++;

    if (flags.isCompromised) stats.compromised++;
    if ((flags.reuseGroupSize ?? 0) >= 2) stats.reused++;
    if ((flags.variantGroupSize ?? 0) >= 2) stats.similar++;
    if (
      item.strength === PasswordStrengthLevel.WEAK ||
      flags.isShort ||
      flags.hasSequential ||
      flags.hasRepeatedChars
    ) {
      stats.weakPattern++;
    }
    if (flags.pwnedCount !== null && flags.pwnedCount !== undefined) {
      stats.leakCheckKnown = true;
    }
  }

  return stats;
}

/**
 * 0-100 score: half the average per-entry health, half the share of entries
 * without findings. A leaked password can never score "excellent".
 * Returns null for an empty vault.
 */
export function computeSecurityScore(stats: SecurityStats): number | null {
  if (stats.total === 0) return null;

  const averageHealth = 100 - stats.riskSum / stats.total;
  const cleanShare = (stats.clean / stats.total) * 100;
  let score = Math.round(averageHealth * 0.5 + cleanShare * 0.5);

  if (stats.compromised > 0) score = Math.min(score, 89);
  return Math.max(0, Math.min(100, score));
}

export function securityLevelForScore(score: number): SecurityLevel {
  if (score >= 90) return "excellent";
  if (score >= 75) return "good";
  if (score >= 50) return "fair";
  return "poor";
}
