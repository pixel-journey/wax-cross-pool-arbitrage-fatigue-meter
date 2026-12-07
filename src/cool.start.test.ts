import { describe, expect, it } from "vitest";
import { isAtStart, isCooling, isReady, waitProgressBps } from "./cool";

describe("isAtStart", () => {
  it("is true when nowSec equals lastSec", () => {
    expect(isAtStart(100, 100, 20)).toBe(true);
    expect(isCooling(100, 100, 20)).toBe(true);
    expect(isReady(100, 100, 20)).toBe(false);
    expect(waitProgressBps(100, 100, 20)).toBe(0);
  });
});
