---
id: TASK-PORTFOLIO-NODE24
title: Align CI and development on Node.js 24
status: done
created: 2026-12-15
updated: 2026-12-15
owner: codex
references:
  - ../../.nvmrc
  - ../../package.json
  - ../../Dockerfile
  - ../../.github/workflows/build.yml
  - ../../.github/workflows/sonarjs.yml
---

# Node.js 24 for CI and development

Build and SonarJS jobs use `.nvmrc` with Node.js 24.19.0. The Docker build and runtime stages already pin 24.19.0-alpine. The package engine range `24.x` selects the Node.js 24 major on Vercel.

Validated the workflows with actionlint. On Linux with Node.js 24.19.0 and pnpm 12.29.0, frozen install, SQLite, Sharp, lint, SonarJS, and all 24 tests passed. On the validation host, `SHARP_IGNORE_GLOBAL_LIBVIPS=1` let Sharp use its prebuilt package despite system libvips.

The production build prerendered 101 routes. The Spanish and English home pages were present in the output. GitHub Actions, Docker image rebuild, and deployment were outside the local validation.
