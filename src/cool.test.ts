import { describe, expect, it } from "vitest";
import { compareCool, cooled, cooledSafe, demoTimeline, isCooling, isReady, secondsPastReady } from "./cool";

describe("cooled", () => {
  it("waits 10 at +10 and is ready at +20", () => {
    expect(cooled(100, 110, 20)).toEqual({
      ready: false,
      waitSec: 10,
      progress: 0.5,
      readyAt: 120,
    });
    expect(isReady(100, 110, 20)).toBe(false);
    expect(isCooling(100, 110, 20)).toBe(true);
    expect(cooled(100, 120, 20)).toEqual({
      ready: true,
      waitSec: 0,
      progress: 1,
      readyAt: 120,
    });
    expect(isReady(100, 120, 20)).toBe(true);
    expect(isCooling(100, 120, 20)).toBe(false);
  });

  it("exact boundary is ready", () => {
    expect(cooled(100, 120, 20).ready).toBe(true);
  });

  it("secondsPastReady is 0 while waiting and 5 at +25", () => {
    expect(secondsPastReady(100, 110, 20)).toBe(0);
    expect(secondsPastReady(100, 125, 20)).toBe(5);
  });

  it("cooledSafe returns reasons", () => {
    expect(cooledSafe(100, 90, 20).ok).toBe(false);
  });

  it("demo timeline includes the boundary", () => {
    const rows = demoTimeline(20);
    const boundary = rows.find((r) => r.label === "+20s");
    expect(boundary?.result.ready).toBe(true);
    expect(boundary?.result.progress).toBe(1);
  });

  it("compareCool: gap 10 is ready at +10 while gap 20 still waits", () => {
    const row = compareCool(100, 110, 10, 20);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.aReadyFirst).toBe(true);
    expect(row.a.waitSec).toBe(0);
    expect(row.b.waitSec).toBe(10);
    expect(row.waitDelta).toBe(-10);
  });
});
