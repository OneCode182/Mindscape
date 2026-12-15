---
id: TASK-PORTFOLIO-VUE-TSGO
title: Check Vue components with the TypeScript 7 engine
status: done
priority: medium
created: 2026-12-15
updated: 2026-12-15
owner: codex
references:
  - ../../package.json
  - ../../pnpm-workspace.yaml
  - portfolio-typecheck.task.md
---

# Vue type checking with tsgo

pnpm supplies `typescript-native-bridge@6.0.3-bridge.23.tsgo.7.0.2` to `vue-tsc@3.4.1` and its TypeScript-dependent Volar packages. The bridge's classic CLI reports version 6.0.3. A full Vue check prints `TNB ACTIVE` when the tsgo-backed checker loads. The Vue cache uses `vue-app-tsgo.tsbuildinfo`.

The root `tsc` executable resolves to Microsoft TypeScript 7.0.2. Nuxt and ESLint resolve the root TypeScript 6 compatibility package.

## Validation

- Frozen install, TypeScript and Vue checks, all 24 repository tests, ESLint, and Biome for `package.json` passed.
- Vue covered 47 of 47 components. Temporary probes failed with TS2322 for an invalid script assignment and an incompatible template prop, and TS2339 for an unknown template property. Probes were removed.
- Production build prerendered 101 routes, including the Spanish and English home pages.
- Repository-wide Biome still reports the pre-existing formatting issue in `skills-lock.json`.

## Benchmark

Compared with the recorded TypeScript 6 Vue baseline on the same worktree and machine. Ran five cold and ten incremental checks sequentially per command, with Node 22.23.5 and pnpm 12.29.0. Cold runs cleared the relevant type caches. Time is median wall time. RSS is the highest peak reported by Linux `wait4` across the runs. All 30 runs completed with zero type errors.

| Check | Baseline time | Bridge time | Time delta | Baseline peak RSS | Bridge peak RSS | RSS delta |
|---|---:|---:|---:|---:|---:|---:|
| Vue cold | 6.45 s | 4.05 s | -37.2% | 803 MiB | 1046 MiB | +30.3% |
| Vue incremental | 3.29 s | 2.63 s | -20.1% | 682 MiB | 1042 MiB | +52.8% |
| Full check cold | 9.70 s | 8.35 s | -13.9% | 811 MiB | 1036 MiB | +27.7% |
| Full check incremental | 9.11 s | 5.03 s | -44.8% | 680 MiB | 1041 MiB | +53.1% |

## Rollback

Remove the scoped peer override and package extension for `vue-tsc`, restore the previous Vue cache filename, and regenerate the lockfile with `pnpm install`. Revisit the bridge when Vue Language Tools supports the official native compiler directly.
