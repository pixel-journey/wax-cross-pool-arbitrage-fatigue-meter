/**
 * Seconds left before another attempt. Not an arbitrage decision.
 */

export type CoolResult = {
  ready: boolean;
  waitSec: number;
  /** 0 at the attempt, 1 when ready (clamped). */
  progress: number;
  /** Absolute second when ready (lastSec + gapSec). */
  readyAt: number;
};

export function cooled(
  lastSec: number,
  nowSec: number,
  gapSec = 20
): CoolResult {
  if (!Number.isInteger(lastSec) || lastSec < 0) {
    throw new Error("lastSec must be a non-negative integer");
  }
  if (!Number.isInteger(nowSec) || nowSec < 0) {
    throw new Error("nowSec must be a non-negative integer");
  }
  if (!Number.isInteger(gapSec) || gapSec < 1 || gapSec > 3600) {
    throw new Error("gapSec must be an integer from 1 to 3600");
  }
  if (nowSec < lastSec) throw new Error("nowSec is before lastSec");
  const readyAt = lastSec + gapSec;
  const waitSec = Math.max(0, readyAt - nowSec);
  const elapsed = nowSec - lastSec;
  const progress = Math.max(0, Math.min(1, elapsed / gapSec));
  return { ready: waitSec === 0, waitSec, progress, readyAt };
}

/** True when the gap has elapsed (exact boundary is ready). */
export function isReady(lastSec: number, nowSec: number, gapSec = 20): boolean {
  return cooled(lastSec, nowSec, gapSec).ready;
}

/** True while still waiting for the gap to elapse. */
export function isCooling(lastSec: number, nowSec: number, gapSec = 20): boolean {
  return !cooled(lastSec, nowSec, gapSec).ready;
}

/** True only on the inclusive boundary: nowSec === readyAt. */
export function isExactReady(lastSec: number, nowSec: number, gapSec = 20): boolean {
  const row = cooled(lastSec, nowSec, gapSec);
  return row.ready && nowSec === row.readyAt;
}

/** True when nowSec is strictly after readyAt. */
export function isPastReady(lastSec: number, nowSec: number, gapSec = 20): boolean {
  return secondsPastReady(lastSec, nowSec, gapSec) > 0;
}

/** True when nowSec equals lastSec (progress is zero). */
export function isAtStart(lastSec: number, nowSec: number, gapSec = 20): boolean {
  cooled(lastSec, nowSec, gapSec);
  return nowSec === lastSec;
}

/**
 * Safe form that returns a reason instead of throwing (UI-friendly).
 */
export function cooledSafe(
  lastSec: number,
  nowSec: number,
  gapSec = 20
): { ok: false; reason: string } | ({ ok: true } & CoolResult) {
  try {
    const row = cooled(lastSec, nowSec, gapSec);
    return { ok: true, ...row };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "invalid times" };
  }
}

/**
 * Same last and now, two gaps. waitDelta is a.waitSec - b.waitSec.
 * A shorter gap can be ready while the longer one still waits.
 */
export function compareCool(
  lastSec: number,
  nowSec: number,
  gapA: number,
  gapB: number
):
  | { ok: false; reason: string }
  | { ok: true; a: CoolResult; b: CoolResult; waitDelta: number; aReadyFirst: boolean } {
  try {
    const a = cooled(lastSec, nowSec, gapA);
    const b = cooled(lastSec, nowSec, gapB);
    return {
      ok: true,
      a,
      b,
      waitDelta: a.waitSec - b.waitSec,
      aReadyFirst: a.ready && !b.ready,
    };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "invalid times" };
  }
}

/** Seconds already past readyAt (0 while still waiting). */
export function secondsPastReady(
  lastSec: number,
  nowSec: number,
  gapSec = 20
): number {
  const row = cooled(lastSec, nowSec, gapSec);
  if (!row.ready) return 0;
  return nowSec - row.readyAt;
}

/** Floor basis points of gap elapsed (0–10000). */
export function waitProgressBps(
  lastSec: number,
  nowSec: number,
  gapSec = 20
): number {
  const row = cooled(lastSec, nowSec, gapSec);
  return Math.floor(row.progress * 10_000);
}

/** True when wait progress is exactly half the gap (5000 bps). Not an arbitrage decision. */
export function isHalfGap(lastSec: number, nowSec: number, gapSec = 20): boolean {
  return waitProgressBps(lastSec, nowSec, gapSec) === 5_000;
}

/** Sample timeline for demos: last at 100, configurable gap. */
export function demoTimeline(
  gapSec = 20
): { at: number; label: string; result: CoolResult }[] {
  const last = 100;
  const offsets = [0, 10, 19, 20, 25];
  return offsets.map((d) => {
    const at = last + d;
    return {
      at,
      label: d === 0 ? "same second" : `+${d}s`,
      result: cooled(last, at, gapSec),
    };
  });
}
