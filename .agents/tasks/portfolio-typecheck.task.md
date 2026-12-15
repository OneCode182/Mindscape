---
id: TASK-PORTFOLIO-TYPECHECK
title: Establish the portfolio type-check baseline
status: done
priority: medium
created: 2026-12-15
updated: 2026-12-15
owner: codex
source_request: Validate TypeScript projects and Vue components before benchmarking tsrs.
references:
  - ../../package.json
  - ../../nuxt.config.ts
  - portfolio-toolchain.task.md
---

# Portfolio type-check baseline

`pnpm type-check` runs Nuxt prepare, TypeScript 7.0.2 in build mode, and Vue Language Tools 3.4.1 with TypeScript 6.0.3. The TypeScript check traverses the App, Server, Shared, and Node configs. The Vue check covers all 47 components through the App config. Node also checks `content.config.ts`.

## Measurements

Measured sequentially on Linux x86-64, Intel Core Ultra 7 255H, Node 22.23.5, and pnpm 12.29.0. Cold runs cleared only the respective type caches under `.nuxt/cache/typecheck`. Incremental runs reused those caches with unchanged source. Time is median wall time. RSS is the largest process peak reported by Linux `wait4` across the runs, in MiB.

| Command | Cold time (5) | Cold peak RSS | Incremental time (10) | Incremental peak RSS |
|---|---:|---:|---:|---:|
| `pnpm type-check:ts` | 0.37 s | 551 MiB | 0.38 s | 559 MiB |
| `pnpm type-check:vue` | 6.45 s | 803 MiB | 3.29 s | 682 MiB |
| `pnpm type-check` | 9.70 s | 811 MiB | 9.11 s | 680 MiB |

The combined time includes Nuxt prepare. All 45 runs exited successfully with zero type diagnostics.

## Validation

- Frozen install and all three type-check commands passed.
- Temporary invalid TypeScript assignment failed with TS2322. A missing property in a Vue template failed with TS2339. Both probes were removed.
- All 24 repository tests passed. ESLint and Biome on changed files passed. Repository-wide Biome reports formatting in the unchanged `skills-lock.json`.
- Production build prerendered 101 routes. Verified the Spanish and English home pages in the generated output.
- The local Codex CLI rejected an autoreview configuration flag. Reviewed the diff directly.
