import { describe, expect, it } from "vitest";
import { cooled, cooledSafe, demoTimeline } from "./cool";

describe("cooled", () => {
  it("waits 10 at +10 and is ready at +20", () => {
    expect(cooled(100, 110, 20)).toEqual({
      ready: false,
      waitSec: 10,
      progress: 0.5,
      readyAt: 120,
    });
    expect(cooled(100, 120, 20)).toEqual({
      ready: true,
      waitSec: 0,
      progress: 1,
      readyAt: 120,
    });
  });

  it("exact boundary is ready", () => {
    expect(cooled(100, 120, 20).ready).toBe(true);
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
});
