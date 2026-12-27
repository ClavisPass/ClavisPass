import type { CryptoProvider } from "../../../infrastructure/crypto/provider/CryptoProvider";

/**
 * Self-contained text encryption: Argon2id key from the password plus
 * XChaCha20-Poly1305. Token layout: `cp1.` + base64(salt | nonce | ciphertext).
 */
const PREFIX = "cp1.";
const OPSLIMIT = 3;
const MEMLIMIT = 64 * 1024 * 1024;
const AAD = new TextEncoder().encode("clavispass-text-v1");

export type DecryptTextResult =
  | { ok: true; text: string }
  | { ok: false; error: "invalidToken" | "wrongPassword" };

export async function encryptText(
  crypto: CryptoProvider,
  text: string,
  password: string,
): Promise<string> {
  await crypto.ready();
  const salt = crypto.randomBytes(crypto.PWHASH_SALTBYTES());
  const nonce = crypto.randomBytes(crypto.AEAD_NONCEBYTES());
  const key = crypto.pwhash(crypto.AEAD_KEYBYTES(), password, salt, OPSLIMIT, MEMLIMIT);
  const ciphertext = crypto.aeadEncrypt(crypto.toBytesUtf8(text), AAD, nonce, key);

  const packed = new Uint8Array(salt.length + nonce.length + ciphertext.length);
  packed.set(salt, 0);
  packed.set(nonce, salt.length);
  packed.set(ciphertext, salt.length + nonce.length);
  return PREFIX + crypto.toBase64(packed);
}

export async function decryptText(
  crypto: CryptoProvider,
  token: string,
  password: string,
): Promise<DecryptTextResult> {
  await crypto.ready();
  const raw = token.trim();
  if (!raw.startsWith(PREFIX)) return { ok: false, error: "invalidToken" };

  let packed: Uint8Array;
  try {
    packed = crypto.fromBase64(raw.slice(PREFIX.length).replace(/\s+/g, ""));
  } catch {
    return { ok: false, error: "invalidToken" };
  }

  const saltLength = crypto.PWHASH_SALTBYTES();
  const nonceLength = crypto.AEAD_NONCEBYTES();
  if (packed.length <= saltLength + nonceLength) return { ok: false, error: "invalidToken" };

  const salt = packed.slice(0, saltLength);
  const nonce = packed.slice(saltLength, saltLength + nonceLength);
  const ciphertext = packed.slice(saltLength + nonceLength);

  try {
    const key = crypto.pwhash(crypto.AEAD_KEYBYTES(), password, salt, OPSLIMIT, MEMLIMIT);
    const plain = crypto.aeadDecrypt(ciphertext, AAD, nonce, key);
    return { ok: true, text: crypto.fromBytesUtf8(plain) };
  } catch {
    return { ok: false, error: "wrongPassword" };
  }
}
