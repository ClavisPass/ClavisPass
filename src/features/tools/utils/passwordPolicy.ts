export type PasswordPolicy = {
  minLength: number;
  requireLower: boolean;
  requireUpper: boolean;
  requireDigit: boolean;
  requireSymbol: boolean;
  /** Longest allowed run of the same character; 0 disables the rule. */
  maxRepeat: number;
};

export const DEFAULT_POLICY: PasswordPolicy = {
  minLength: 12,
  requireLower: true,
  requireUpper: true,
  requireDigit: true,
  requireSymbol: false,
  maxRepeat: 0,
};

export type PolicyRuleId =
  | "minLength"
  | "lower"
  | "upper"
  | "digit"
  | "symbol"
  | "maxRepeat";

export type PolicyRuleResult = { id: PolicyRuleId; passed: boolean; value?: number };

export function longestRun(password: string): number {
  let best = 0;
  let run = 0;
  let previous = "";
  for (const char of password) {
    run = char === previous ? run + 1 : 1;
    previous = char;
    if (run > best) best = run;
  }
  return best;
}

/** Returns one result per rule that is part of the policy. */
export function checkPolicy(password: string, policy: PasswordPolicy): PolicyRuleResult[] {
  const results: PolicyRuleResult[] = [
    {
      id: "minLength",
      passed: Array.from(password).length >= policy.minLength,
      value: policy.minLength,
    },
  ];
  if (policy.requireLower) results.push({ id: "lower", passed: /[a-z]/.test(password) });
  if (policy.requireUpper) results.push({ id: "upper", passed: /[A-Z]/.test(password) });
  if (policy.requireDigit) results.push({ id: "digit", passed: /\d/.test(password) });
  if (policy.requireSymbol) {
    results.push({ id: "symbol", passed: /[^A-Za-z0-9\s]/.test(password) });
  }
  if (policy.maxRepeat > 0) {
    results.push({
      id: "maxRepeat",
      passed: longestRun(password) <= policy.maxRepeat,
      value: policy.maxRepeat,
    });
  }
  return results;
}
