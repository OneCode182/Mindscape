---
id: TASK-PORTFOLIO-DEPENDENCY-UPGRADE
title: Upgrade Mindscape dependencies
status: in-progress
created: 2026-12-15
updated: 2026-12-15
owner: codex
references:
  - ../../package.json
  - ../../pnpm-lock.yaml
  - ../../pnpm-workspace.yaml
  - portfolio-node24.task.md
---

# Portfolio dependency upgrade

Upgraded all 19 outdated direct dependencies. At validation time, 24 of the original 26 direct dependencies matched the npm latest tag. The pnpm release-age policy kept two packages on the newest eligible version.

| Package | Installed | Next stable | Eligible in Colombia |
|---|---|---|---|
| motion-v | 2.14.0 | 2.14.1 | 15 Dec 2026, 14:28:08 |
| resend | 6.44.0 | 6.45.0 | 16 Dec 2026, 16:17:26 |

## Migration details

Nuxt SEO uses static Open Graph and Twitter metadata and prerenders both locale sitemaps. Nuxt Scripts loads the existing Plausible URL from the client. The environment returned HTTP 404 from that external URL. The build stage installs dev dependencies needed to generate the Heroicons bundle. The final Docker image copies the Nitro output.

Geist and Newsreader load from two pinned Fontsource packages. This restores font assets when provider metadata requests time out. Biome retains the previous Markdown and YAML formatting behavior.

## Validation

Node 24.19.0 passed frozen install, formatting, lint, all 24 tests, and both type checks. Verified 47 Vue files, SQLite, and a mocked Resend send. ESLint's optional native peer expects TypeScript 7.1 prerelease. ESLint uses the compatible TypeScript 6 API and the project retains the stable TypeScript 7.0.2 checker.

The production build emitted 100 prerendered routes, including all 32 baseline HTML pages. The locale sitemaps retained 34 Spanish and 36 English entries. Playwright checked Spanish and English navigation, project links, hover and touch, and hydration on desktop and mobile. Screenshots retained the layout. The final Alpine image ran Node 24.19.0 and returned HTTP 200 for both home pages, robots.txt, the sitemap index, and both locale sitemaps.

| Output | Before | After |
|---|---:|---:|
| Client JS and CSS, gzip | 0.83 MB | 1.34 MB |
| Home JS and CSS referenced by HTML, gzip | 0.61 MB | 0.87 MB |
| Nitro server directory | 38.80 MB | 56.58 MB |

SQLite 13 ships eight platform binaries totaling about 17.5 MB. They account for most of the server increase. Client output contains larger content, Studio, and highlighting chunks. Further reductions require profiling and could change preview behavior.

## Timing and peak memory

Benchmarked both versions with Node 24.19.0 and pnpm 12.29.0. Build and type-check timings are medians. RSS is the highest process peak measured via wait4. Clean install was measured once per version with a populated package store.

| Check | Before | After | Peak RSS before | Peak RSS after |
|---|---:|---:|---:|---:|
| Clean install | 5.87 s | 6.88 s | 420 MiB | 394 MiB |
| Build, 3 runs | 36.65 s | 37.90 s | 3367 MiB | 3396 MiB |
| Type-check, 5 cold runs | 7.22 s | 5.97 s | 1137 MiB | 1195 MiB |
| Type-check, 10 alternating warm runs per version | 4.85 s | 4.62 s | 1108 MiB | 1097 MiB |

The first sequential warm pass gave 3.85 s before and 8.32 s after. A follow-up alternating the order per pair did not reproduce that increase.

One local Chromium sample per viewport gave desktop LCP of 352 → 284 ms, CLS of 0.0007 → 0.0033, and a long-task blocking estimate of 66 → 78 ms. Mobile results were 144 → 140 ms, 0 → 0, and 16 → 52 ms. These are unthrottled local observations. The blocking estimate sums long-task time above 50 ms during the capture window.

The 48-hour policy holds back the final two patch releases. The size increases remain above the 10% investigation threshold. The site still uses the same content and Studio preview features.
