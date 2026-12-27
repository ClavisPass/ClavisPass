import { describe, expect, it } from "vitest";

import { clampPinLength, generatePin, isWeakPin } from "./pin";

const testFill = (array: Uint32Array) => {
  for (let i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 0x100000000);
};

describe("pin", () => {
  it("detects weak pins", () => {
    for (const weak of ["0000", "1234", "4321", "1212", "123123", "1990", "2005", "451999"]) {
      expect(isWeakPin(weak), weak).toBe(true);
    }
    expect(isWeakPin("7391")).toBe(false);
  });

  it("generates pins of the requested length without weak ones", () => {
    for (let i = 0; i < 200; i++) {
      const pin = generatePin(6, true, testFill);
      expect(pin).toMatch(/^\d{6}$/);
      expect(isWeakPin(pin)).toBe(false);
    }
  });

  it("clamps the length", () => {
    expect(clampPinLength(1)).toBe(4);
    expect(clampPinLength(99)).toBe(12);
    expect(clampPinLength(NaN)).toBe(6);
  });
});
