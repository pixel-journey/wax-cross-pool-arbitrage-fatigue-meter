# Twenty seconds between attempts

**Trust label:** `educational-reference`  
**Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

Ten seconds in, ten remain, progress **0.5**, readyAt **120**. Exact +20s boundary is ready with progress **1**. Ready does not mean a swap is sent.

The earlier README described a live product. This tree does not ship that.

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/cool.ts` | `cooled` (waitSec, **progress**, **readyAt**), `cooledSafe`, `demoTimeline` |
| `src/cool.test.ts` | +10 wait, +20 ready, progress 0.5 / 1 |
| `src/usecases.ts` | HTTP requests, built and not sent |
| `src/Demo.tsx` | Gap / elapsed controls + timeline |
| [docs/API-USAGE.md](docs/API-USAGE.md) | Not a DEX quote |

The course is [EDUCATION.md](EDUCATION.md). `npm test` runs the rules. `npm run dev` opens the page.

## Queries

`executed` is false. This repo did not call any host. No transaction is invented.
