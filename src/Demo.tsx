"use client";

import { useMemo, useState } from "react";
import { cooledSafe, demoTimeline } from "./cool";

export function Demo() {
  const [gap, setGap] = useState(20);
  const [elapsed, setElapsed] = useState(10);
  const timeline = useMemo(() => demoTimeline(gap), [gap]);
  const live = cooledSafe(100, 100 + elapsed, gap);

  return (
    <main className="wrap">
      <p className="kicker">Educational reference</p>
      <h1>Seconds between attempts</h1>
      <p className="lede">
        Default gap is 20 seconds. Ready means the cooldown elapsed — not that a swap should be
        sent. Progress is elapsed / gap, clamped to [0, 1].
      </p>

      <label>
        Gap (seconds)
        <input
          type="number"
          min={1}
          max={3600}
          value={gap}
          onChange={(e) => setGap(Number(e.target.value) || 1)}
        />
      </label>
      <label>
        Seconds since last attempt
        <input
          type="number"
          min={0}
          max={3600}
          value={elapsed}
          onChange={(e) => setElapsed(Number(e.target.value) || 0)}
        />
      </label>

      {live.ok ? (
        <p>
          {live.ready ? "Ready" : `Wait ${live.waitSec}s`} · progress{" "}
          <strong>{(live.progress * 100).toFixed(0)}%</strong> · readyAt {live.readyAt}{" "}
          (last=100, now={100 + elapsed})
        </p>
      ) : (
        <p>{live.reason}</p>
      )}

      <section>
        <h2>Timeline (last=100)</h2>
        <ul>
          {timeline.map((row) => (
            <li key={row.at}>
              {row.label}: {row.result.ready ? "ready" : `wait ${row.result.waitSec}`}{" "}
              ({(row.result.progress * 100).toFixed(0)}%)
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
