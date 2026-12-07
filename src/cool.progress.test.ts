import { describe, expect, it } from "vitest";
import { isReady, waitProgressBps } from "./cool";

describe("waitProgressBps", () => {
  it("is 5000 at half gap and 10000 when ready", () => {
    expect(waitProgressBps(100, 110, 20)).toBe(5000);
    expect(waitProgressBps(100, 120, 20)).toBe(10_000);
    expect(isReady(100, 120, 20)).toBe(true);
  });
});
