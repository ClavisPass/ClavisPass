export type JwtDecodeResult =
  | {
      ok: true;
      header: Record<string, unknown>;
      payload: Record<string, unknown>;
      algorithm: string | null;
      hasSignature: boolean;
      /** Expiry in ms since epoch; null when the token has no `exp`. */
      expiresAt: number | null;
      expired: boolean | null;
    }
  | { ok: false; error: "empty" | "invalid" };

function decodeSegment(segment: string): Record<string, unknown> | null {
  try {
    const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const parsed: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Decodes a JWT locally. The signature is neither verified nor sent anywhere. */
export function decodeJwt(token: string, now: number = Date.now()): JwtDecodeResult {
  const raw = token.trim().replace(/^bearer\s+/i, "");
  if (!raw) return { ok: false, error: "empty" };

  const parts = raw.split(".");
  if (parts.length !== 3) return { ok: false, error: "invalid" };

  const header = decodeSegment(parts[0]);
  const payload = decodeSegment(parts[1]);
  if (!header || !payload) return { ok: false, error: "invalid" };

  const exp = typeof payload.exp === "number" ? payload.exp * 1000 : null;
  return {
    ok: true,
    header,
    payload,
    algorithm: typeof header.alg === "string" ? header.alg : null,
    hasSignature: parts[2].length > 0,
    expiresAt: exp,
    expired: exp === null ? null : exp < now,
  };
}
