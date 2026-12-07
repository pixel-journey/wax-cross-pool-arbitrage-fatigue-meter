import { describe, expect, it } from "vitest";
import { isCooling, isExactReady, isReady } from "./cool";

describe("isExactReady", () => {
  it("is true only at last+gap", () => {
    expect(isCooling(100, 119, 20)).toBe(true);
    expect(isExactReady(100, 120, 20)).toBe(true);
    expect(isReady(100, 120, 20)).toBe(true);
    expect(isExactReady(100, 121, 20)).toBe(false);
    expect(isReady(100, 121, 20)).toBe(true);
  });
});
