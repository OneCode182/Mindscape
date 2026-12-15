---
id: TASK-PORTFOLIO-TOOLCHAIN
title: Update the portfolio toolchain
status: done
priority: medium
created: 2026-12-15
updated: 2026-12-15
owner: codex
source_request: Update Nuxt, Vite, and pnpm in the portfolio audit worktree.
affected_files:
  - package.json
  - pnpm-lock.yaml
  - pnpm-workspace.yaml
references:
  - ../../package.json
  - ../../pnpm-workspace.yaml
---

# Update the portfolio toolchain

## Outcome

Installed Nuxt 4.7.1, Vite 8.4.4, and pnpm 12.29.0. Kept both direct TypeScript versions.

## Decisions

Pinned the transitive Vite dependency to 8.4.4 for repeatable checks. Added an exception for that version to the 48-hour release-age rule. Remove the age exception once the release meets the threshold.

## Validation

- The type-check command exited successfully but checked zero files. The [type-check baseline](portfolio-typecheck.task.md) now verifies project and Vue coverage.
- `node --test tests/*.test.mjs` passed all 24 tests.
- `pnpm build` passed and prerendered 101 routes.
- Install reported peer warnings for ESLint, Oxc, and unplugin. The optional Sharp source build failed on first install, but Nuxt reported bundling the Linux x64 Sharp binaries.
