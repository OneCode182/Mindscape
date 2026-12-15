---
id: TASK-PORTFOLIO-SONARJS-CI
title: Check changed files with SonarJS on pull requests
status: done
created: 2026-12-15
updated: 2026-12-15
owner: codex
references:
  - ../../.github/workflows/sonarjs.yml
  - ../../scripts/lint-sonarjs.mjs
---

# SonarJS pull request check

The workflow installs locked dependencies, checks out the pull request head with full history, and runs the local ESLint SonarJS config on JS, TS, and Vue files changed since the merge base. SonarJS findings and fatal parsing errors fail the check. The runner uses the system Git at `/usr/bin/git`.

Run locally on Linux with `pnpm lint:sonarjs --base origin/dev --fail-on-findings`. The command compares committed changes through `HEAD`.

Validated the workflow with actionlint, the scan against the portfolio audit diff, and temporary Vue probes for a SonarJS finding and a parse error. GitHub Actions execution is pending a pull request containing the workflow.
