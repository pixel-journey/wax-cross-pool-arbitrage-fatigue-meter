import { describe, expect, it } from "vitest";
import { isExactReady, isPastReady, isReady, secondsPastReady } from "./cool";

describe("isPastReady", () => {
  it("is false on the boundary and true one second later", () => {
    expect(isExactReady(100, 120, 20)).toBe(true);
    expect(isPastReady(100, 120, 20)).toBe(false);
    expect(isReady(100, 121, 20)).toBe(true);
    expect(isPastReady(100, 121, 20)).toBe(true);
    expect(secondsPastReady(100, 121, 20)).toBe(1);
  });
});
