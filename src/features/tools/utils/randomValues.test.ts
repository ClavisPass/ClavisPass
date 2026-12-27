import { describe, expect, it } from "vitest";

import { generateUuids, randomIntInRange } from "./randomValues";

const testFill = (array: Uint32Array) => {
  for (let i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 0x100000000);
};

describe("randomValues", () => {
  it("generates the requested number of v4 uuids", () => {
    const ids = generateUuids(5, testFill);
    expect(ids).toHaveLength(5);
    for (const id of ids) {
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    }
    expect(generateUuids(500, testFill)).toHaveLength(20);
  });

  it("stays inside the range", () => {
    for (let i = 0; i < 200; i++) {
      const result = randomIntInRange(-3, 3, testFill);
      expect(result.ok && result.value >= -3 && result.value <= 3).toBe(true);
    }
    expect(randomIntInRange(5, 5, testFill)).toEqual({ ok: true, value: 5 });
  });

  it("rejects invalid ranges", () => {
    expect(randomIntInRange(3, 1, testFill)).toEqual({ ok: false, error: "invalidRange" });
    expect(randomIntInRange(1.5, 3, testFill).ok).toBe(false);
  });
});
