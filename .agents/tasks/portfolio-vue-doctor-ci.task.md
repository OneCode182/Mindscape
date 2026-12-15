---
id: TASK-PORTFOLIO-VUE-DOCTOR-CI
title: Run Vue Doctor on pull request changes
status: done
created: 2026-12-15
updated: 2026-12-15
owner: codex
references:
  - ../../.github/workflows/vue-doctor.yml
  - ../../scripts/lint-vue-doctor.mjs
  - ../../patches/@healerlab__vue-doctor@0.0.4.patch
---

# Vue Doctor pull request check

Run locally with `pnpm lint:vue-doctor --base origin/dev`. The runner selects committed source changes from the merge base through `HEAD` and reads those paths from the checkout. The workflow uses the PR head and base SHAs with Node 24.

The check fails on any diagnostic, including component names that violate `vue/multi-word-component-names`, or an analyzer failure. A diff with no source files passes. The score and counts appear in the job summary.

The pnpm patch enables Vue discovery through Nuxt, uses the ESLint flat config API with TypeScript support, and propagates analyzer failures. Reassess the patch when upgrading Vue Doctor.

## Validation

- Validated workflow syntax with `actionlint` and tested the local runner with diverged Git branches, adds, edits, renames, deletions, Nuxt route paths, warnings, errors, and analyzer failures.
- Scanned 52 files against `origin/dev` and found 27 errors and 131 warnings. Scanned 17 against `feat/profile-upgrade` and found 4 errors and 38 warnings. Both checks exited with status 1 as designed.
- GitHub Actions execution is pending a pull request containing the workflow.
