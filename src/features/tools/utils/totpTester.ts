import * as OTPAuth from "otpauth";

export type TotpAlgorithm = "SHA1" | "SHA256" | "SHA512";

export const TOTP_ALGORITHMS: TotpAlgorithm[] = ["SHA1", "SHA256", "SHA512"];
export const TOTP_DIGITS = [6, 7, 8] as const;
export const TOTP_PERIODS = [30, 60] as const;

export type TotpSettings = {
  /** Base32 secret or a full otpauth:// URI. */
  secret: string;
  digits: number;
  period: number;
  algorithm: TotpAlgorithm;
};

export type TotpResult =
  | { ok: true; code: string; remaining: number; period: number }
  | { ok: false; error: "empty" | "invalidSecret" };

/** Calculates the current TOTP code. Never throws. `timestamp` is in milliseconds. */
export function computeTotp(
  settings: TotpSettings,
  timestamp: number = Date.now(),
): TotpResult {
  const raw = settings.secret.trim();
  if (!raw) return { ok: false, error: "empty" };

  try {
    let totp: OTPAuth.TOTP;
    if (raw.toLowerCase().startsWith("otpauth://")) {
      const parsed = OTPAuth.URI.parse(raw);
      if (!(parsed instanceof OTPAuth.TOTP)) {
        return { ok: false, error: "invalidSecret" };
      }
      totp = parsed;
    } else {
      const base32 = raw.replace(/[\s-]+/g, "").replace(/=+$/, "").toUpperCase();
      if (!/^[A-Z2-7]+$/.test(base32)) {
        return { ok: false, error: "invalidSecret" };
      }
      totp = new OTPAuth.TOTP({
        secret: OTPAuth.Secret.fromBase32(base32),
        digits: settings.digits,
        period: settings.period,
        algorithm: settings.algorithm,
      });
    }

    const period = totp.period;
    const code = totp.generate({ timestamp });
    const remaining = period - (Math.floor(timestamp / 1000) % period);
    return { ok: true, code, remaining, period };
  } catch {
    return { ok: false, error: "invalidSecret" };
  }
}

/** "123456" -> "123 456", "12345678" -> "1234 5678" */
export function formatTotpCode(code: string) {
  const half = Math.ceil(code.length / 2);
  return `${code.slice(0, half)} ${code.slice(half)}`;
}
