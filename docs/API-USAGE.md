# API usage

`cooled` / `cooledSafe` are pure second arithmetic. They do not quote Alcor or broadcast swaps.

If a UI records `lastSec` from a successful attempt, store a local timestamp; do not poll a DEX every frame. Unsent builders in `src/api.ts` are not required for the cooldown itself.
