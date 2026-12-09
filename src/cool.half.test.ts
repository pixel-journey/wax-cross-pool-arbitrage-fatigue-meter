import { describe, expect, it } from "vitest";
import { isHalfGap, waitProgressBps } from "./cool";

describe("isHalfGap", () => {
  it("is true at +10s of a 20s gap", () => {
    expect(waitProgressBps(100, 110, 20)).toBe(5_000);
    expect(isHalfGap(100, 110, 20)).toBe(true);
    expect(isHalfGap(100, 109, 20)).toBe(false);
    expect(isHalfGap(100, 120, 20)).toBe(false);
  });
});
