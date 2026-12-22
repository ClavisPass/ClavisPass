/**
 * Shared secure randomness for generators. Never falls back to Math.random.
 */

export type RandomFill = (array: Uint32Array) => void;

export function getRandomFill(): RandomFill {
  const webCrypto = (globalThis as any)?.crypto;
  if (webCrypto?.getRandomValues) {
    return (array) => webCrypto.getRandomValues(array);
  }
  // React Native without a global crypto polyfill.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const expoCrypto = require("expo-crypto");
  if (expoCrypto?.getRandomValues) {
    return (array) => expoCrypto.getRandomValues(array);
  }
  throw new Error("No secure random number generator available.");
}

/** Uniform integer in [0, max) using rejection sampling. */
export function createRandomInt(fill: RandomFill) {
  const buffer = new Uint32Array(1);
  return (max: number) => {
    if (max <= 1) return 0;
    const limit = Math.floor(0x100000000 / max) * max;
    do {
      fill(buffer);
    } while (buffer[0] >= limit);
    return buffer[0] % max;
  };
}

/** `count` uniformly random bytes. */
export function randomBytes(count: number, fill: RandomFill = getRandomFill()) {
  const words = new Uint32Array(Math.ceil(count / 4));
  fill(words);
  const bytes = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    bytes[i] = (words[i >> 2] >>> ((i & 3) * 8)) & 0xff;
  }
  return bytes;
}
