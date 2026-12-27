import { buildOtpauth } from "../../vault/utils/totp";
import { toBase32 } from "../../vault/utils/generateKey";
import { RandomFill, getRandomFill, randomBytes } from "../../vault/utils/secureRandom";

/** 160 bit, the recommended size of RFC 4226. */
export const TOTP_SECRET_BYTES = 20;

export function generateTotpSecret(fill: RandomFill = getRandomFill()): string {
  return toBase32(randomBytes(TOTP_SECRET_BYTES, fill)).replace(/=+$/, "");
}

/** "ABCDEFGH" blocks of 4 for easier manual entry. */
export function formatSecretInBlocks(secret: string): string {
  return secret.replace(/(.{4})/g, "$1 ").trim();
}

export function buildTotpUri(secret: string, issuer: string, account: string): string {
  return buildOtpauth({
    issuer: issuer.trim() || undefined,
    account: account.trim() || undefined,
    secret_b32: secret,
  });
}
